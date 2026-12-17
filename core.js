/* Общий движок мини-игр «Человек и его здоровье».
   Каждая игра в games/*.js вызывает HG.register({...}). Контракт — см. README.md. */
window.HG = (() => {
  const games = [];
  const $ = id => document.getElementById(id);
  let current = null, cleanup = null, muted = false, ac = null, total = 0;

  const store = {
    get(k, d) { try { const v = localStorage.getItem('hg_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('hg_' + k, JSON.stringify(v)); } catch {} }
  };
  muted = store.get('muted', false);

  /* ---------- звук: файлы sfx/*.mp3 (ElevenLabs), запасной синтез WebAudio ---------- */
  let master = null, wet = null, lastScrub = 0;
  function audio() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
      comp.connect(ac.destination);
      master = ac.createGain(); master.gain.value = .8; master.connect(comp);
      // короткий «комнатный» хвост: сгенерированный импульс из затухающего шума
      const len = ac.sampleRate * 1.1, ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.5); }
      const rev = ac.createConvolver(); rev.buffer = ir;
      wet = ac.createGain(); wet.gain.value = .22; wet.connect(rev).connect(comp);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  const T = () => ac.currentTime;
  // нота: огибающая с быстрой атакой и экспоненциальным спадом; bell добавляет обертоны (колокольчик/маримба)
  function note(f, t = 0, dur = .3, o = {}) {
    const { type = 'sine', vol = .2, to = 0, bell = 0, rev = true, lp = 0 } = o, t0 = T() + t;
    const g = ac.createGain();
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .006);
    g.gain.exponentialRampToValueAtTime(.0005, t0 + dur);
    let out = g;
    if (lp) { const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; g.connect(fl); out = fl; }
    out.connect(master); if (rev) out.connect(wet);
    const parts = [[1, 1]].concat(bell ? [[2.01, .35 * bell], [3.98, .18 * bell], [6.1, .06 * bell]] : []);
    parts.forEach(([m, a]) => {
      const os = ac.createOscillator(), ga = ac.createGain();
      os.type = m === 1 ? type : 'sine';
      os.frequency.setValueAtTime(f * m, t0); if (to) os.frequency.exponentialRampToValueAtTime(to * m, t0 + dur * .6);
      ga.gain.setValueAtTime(a, t0); if (m > 1) ga.gain.exponentialRampToValueAtTime(.001, t0 + dur * .45);
      os.connect(ga).connect(g); os.start(t0); os.stop(t0 + dur + .05);
    });
  }
  // шум через полосовой фильтр (щётка, шелест, хлопок)
  function noise(t = 0, dur = .1, o = {}) {
    const { vol = .1, f = 3000, q = 1.2, to = 0, rev = false } = o, t0 = T() + t;
    const n = Math.ceil(ac.sampleRate * dur), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(); src.buffer = b;
    const fl = ac.createBiquadFilter(); fl.type = 'bandpass'; fl.Q.value = q; fl.frequency.setValueAtTime(f, t0); if (to) fl.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    const g = ac.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + dur * .2); g.gain.exponentialRampToValueAtTime(.0005, t0 + dur);
    src.connect(fl).connect(g).connect(master); if (rev) g.connect(wet); src.start(t0);
  }
  const NOTE = n => 440 * Math.pow(2, (n - 69) / 12);
  const SFX = {
    // мягкий деревянный «тук»
    click: () => { note(1050, 0, .07, { vol: .14, to: 620, rev: false }); noise(0, .025, { vol: .05, f: 4500 }); },
    // пузырёк «плоп» при взятии карточки
    pop: () => note(320, 0, .13, { vol: .2, to: 980 }),
    // правильный ответ: два колокольчика вверх «дзинь-дзинь»
    ok: () => { note(NOTE(84), 0, .45, { vol: .16, bell: 1 }); note(NOTE(88), .09, .5, { vol: .15, bell: 1 }); note(NOTE(91), .18, .7, { vol: .13, bell: 1 }); },
    // ошибка: мягкое мультяшное «у-у» вниз, без резкого писка
    bad: () => { note(NOTE(64), 0, .22, { type: 'triangle', vol: .16, to: NOTE(62), lp: 1400 }); note(NOTE(59), .2, .38, { type: 'triangle', vol: .16, to: NOTE(55), lp: 1200 }); },
    // победа: фанфара-арпеджио + аккорд + искорки
    win: () => {
      [60, 64, 67, 72, 76].forEach((m, i) => note(NOTE(m + 12), i * .11, .5, { type: 'triangle', vol: .13, bell: .8 }));
      [72, 76, 79, 84].forEach(m => note(NOTE(m), .6, 1.4, { type: 'triangle', vol: .08, bell: .5 }));
      for (let i = 0; i < 8; i++) note(NOTE(96 + [0, 4, 7, 12][i % 4]), .7 + i * .07, .25, { vol: .05, bell: 1 });
    },
    // искорка (микроб лопнул, звёздочка)
    sparkle: () => [0, 4, 7, 12].forEach((s, i) => note(NOTE(91 + s), i * .045, .25, { vol: .06, bell: 1 })),
    // щётка/мыло: короткий шорох, не чаще ~12 раз в секунду
    scrub: () => { noise(0, .09, { vol: .09, f: 2600 + Math.random() * 1600, q: 2.5, to: 5000 }); },
    // таймер: мягкий woodblock
    tick: () => { note(1500, 0, .05, { vol: .1, rev: false }); noise(0, .02, { vol: .04, f: 6000 }); },
    // вжух (переход)
    whoosh: () => noise(0, .35, { vol: .12, f: 400, to: 3000, q: .8, rev: true })
  };
  /* записанные казуальные звуки (sfx/*.mp3); синтез выше — запасной вариант, пока файлы грузятся */
  const FILES = { click: [.55, .08], pop: [.7, .08], ok: [.75, 0], bad: [.7, 0], win: [.8, 0], sparkle: [.6, .05], whoosh: [.5, .05], tick: [.6, .04], scrub: [.45, .1] };
  const BUF = {};
  let loading = false;
  function loadSfx() {
    if (loading) return; loading = true;
    Object.keys(FILES).forEach(n => fetch('sfx/' + n + '.mp3').then(r => r.arrayBuffer())
      .then(d => new Promise((ok, no) => ac.decodeAudioData(d, ok, no))).then(b => { BUF[n] = b; }).catch(() => {}));
  }
  function play(name) {
    const b = BUF[name]; if (!b) return false;
    const [vol, jitter] = FILES[name];
    const src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = b; src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter;
    g.gain.value = vol; src.connect(g).connect(master); src.start();
    return true;
  }
  function sound(name) {
    if (muted) return;
    try {
      audio(); loadSfx();
      if (name === 'scrub') { const n = performance.now(); if (n - lastScrub < 140) return; lastScrub = n; }
      if (!play(name)) (SFX[name] || SFX.click)();
    } catch {}
  }

  /* озвучка голосом отключена по просьбе — оставлена заглушка, чтобы игры не ломались */
  function speak() {}

  /* ---------- подсказки и победа ---------- */
  const praise = ['Молодец!', 'Отлично!', 'Супер!', 'Умница!', 'Так держать!', 'Верно!', 'Здорово!'];
  const oops = ['Подумай ещё!', 'Попробуй снова!', 'Почти!', 'Не совсем…'];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let toastT;
  function toast(text, kind = 'good') {
    const t = $('toast'); $('toast-t').textContent = text; $('toast-doc').src = 'img/' + (kind === 'bad' ? 'doc_think' : 'doc_thumb') + '.webp'; t.className = 'on ' + kind;
    clearTimeout(toastT); toastT = setTimeout(() => t.className = '', 1100);
  }
  function good(text) { const p = text || pick(praise); sound('ok'); toast(p, 'good'); }
  function bad(text) { const p = text || pick(oops); sound('bad'); toast(p, 'bad'); }

  function win(stars = 3, message = '') {
    stars = Math.max(1, Math.min(3, Math.round(stars)));
    const best = store.get('stars', {});
    if (!best[current.id] || best[current.id] < stars) { best[current.id] = stars; store.set('stars', best); }
    calcTotal();
    $('win-stars').innerHTML = [1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}" style="animation-delay:${i * .15}s">⭐</span>`).join('');
    $('win-t').textContent = stars === 3 ? 'Ты супер!' : stars === 2 ? 'Хорошо!' : 'Неплохо!';
    $('win-doc').src = 'img/' + (stars === 3 ? 'doc_thumb' : stars === 2 ? 'doc_wave' : 'doc_apple') + '.webp';
    $('win-m').textContent = message;
    $('win').hidden = false;
    sound('win'); confetti();
  }

  /* ---------- конфетти ---------- */
  function confetti() {
    const c = $('confetti'), x = c.getContext('2d');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    c.width = innerWidth; c.height = innerHeight;
    const cols = ['#ffc928', '#ff5a5f', '#3cc46a', '#2f9bf0', '#8a63ff', '#ff8a1f'];
    const ps = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, r: Math.random() * 6, s: 6 + Math.random() * 8, c: pick(cols) }));
    let f = 0;
    (function loop() {
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .05; p.r += .1; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (++f < 200) requestAnimationFrame(loop); else x.clearRect(0, 0, c.width, c.height);
    })();
  }

  /* ---------- утилиты ---------- */
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const styled = new Set();
  function css(id, text) { if (styled.has(id)) return; styled.add(id); const s = document.createElement('style'); s.textContent = text; document.head.appendChild(s); }
  function setTask(text) { $('task-t').textContent = text; }
  function setProgress(n, totalN) { $('prog').firstElementChild.style.width = (totalN ? Math.min(100, n / totalN * 100) : 0) + '%'; }
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* Перетаскивание с поддержкой мыши и пальца.
     drag(elem, {onDrop(targetEl, x, y) -> true если принято, targets: () => [elements], onStart, onMove(x,y)})
     Если onDrop вернул false — карточка возвращается на место. */
  function drag(node, opt) {
    node.style.touchAction = 'none';
    node.addEventListener('pointerdown', e => {
      if (node.dataset.locked) return;
      e.preventDefault(); node.setPointerCapture(e.pointerId);
      const r = node.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const ghost = node.cloneNode(true);
      Object.assign(ghost.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, zIndex: 30, pointerEvents: 'none', transform: 'scale(1.08) rotate(-3deg)', transition: 'transform .1s', boxShadow: '0 14px 30px rgba(0,0,0,.3)' });
      (node.parentElement || document.body).appendChild(ghost); ghost.classList.add('hg-ghost'); node.style.opacity = '.3'; sound('pop'); opt.onStart && opt.onStart();
      let over = null;
      const hit = (x, y) => (opt.targets ? opt.targets() : []).find(t => { const b = t.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; }) || null;
      const move = ev => {
        ghost.style.left = ev.clientX - dx + 'px'; ghost.style.top = ev.clientY - dy + 'px';
        const h = hit(ev.clientX, ev.clientY);
        if (h !== over) { over && over.classList.remove('hg-over'); over = h; over && over.classList.add('hg-over'); }
        opt.onMove && opt.onMove(ev.clientX, ev.clientY);
      };
      const up = ev => {
        node.removeEventListener('pointermove', move); node.removeEventListener('pointerup', up); node.removeEventListener('pointercancel', up);
        over && over.classList.remove('hg-over');
        const ok = over ? opt.onDrop(over, ev.clientX, ev.clientY) : false;
        ghost.remove(); node.style.opacity = '';
        if (!ok && over == null && opt.onTap) {
          const moved = Math.hypot(ev.clientX - (r.left + dx), ev.clientY - (r.top + dy)) < 8;
          if (moved) opt.onTap();
        }
      };
      node.addEventListener('pointermove', move); node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
    });
  }

  const api = { sound, speak, toast, good, bad, win, shuffle, css, setTask, setProgress, el, wait, drag, pick, store };

  /* ---------- навигация ---------- */
  function calcTotal() { const b = store.get('stars', {}); total = Object.values(b).reduce((a, n) => a + n, 0); $('st-n').textContent = total; }
  const ICON = { body: 'ic_heart', words: 'ic_words', right: 'doc_thumb', day: 'ic_clock', personal: 'it_toothbrush', riddles: 'it_comb',
    germs: 'it_soap', food: 'ic_food', senses: 'ic_senses', quiz: 'ic_quiz', exercise: 'ex_star' };
  const LESSONS = { 14: 'Строение тела человека', 15: 'Чистота — залог здоровья' };
  function renderMenu() {
    const best = store.get('stars', {});
    const card = g => `<li><button data-id="${g.id}" style="--c:${g.color}">
      <span class="em">${ICON[g.id] ? `<img src="img/${ICON[g.id]}.webp" alt="">` : g.emoji}</span><b>${g.title}</b><small>${g.desc}</small>
      <span class="st">${[1, 2, 3].map(i => `<span class="${i <= (best[g.id] || 0) ? '' : 'off'}">⭐</span>`).join('')}</span></button></li>`;
    const groups = [...Object.keys(LESSONS).map(n => ({ head: `<span class="ln">Урок ${n}</span> ${LESSONS[n]}`, list: games.filter(g => String(g.lesson) === n) })),
      { head: 'Ещё игры о здоровье', list: games.filter(g => !LESSONS[g.lesson]) }];
    $('cards').innerHTML = groups.filter(x => x.list.length).map(x => `<section class="grp"><h2>${x.head}</h2><ul>${x.list.map(card).join('')}</ul></section>`).join('');
  }
  function open(id) {
    const g = games.find(x => x.id === id); if (!g) return showMenu();
    stop(); current = g;
    $('menu').hidden = true; $('game').hidden = false; $('home').hidden = false; $('win').hidden = true;
    $('ttl').textContent = g.title; setProgress(0, 1); $('task-t').textContent = '';
    const stage = $('stage'); stage.innerHTML = ''; stage.className = 'g-' + g.id;
    if (location.hash !== '#' + g.id) history.replaceState(null, '', '#' + g.id);
    scrollTo(0, 0);
    try { cleanup = g.start(stage, api) || null; } catch (e) { console.error(e); stage.textContent = 'Ой! Игра сломалась: ' + e.message; }
  }
  function stop() { try { cleanup && cleanup(); } catch {} cleanup = null; }
  function showMenu() {
    stop(); current = null;
    $('menu').hidden = false; $('game').hidden = true; $('home').hidden = true; $('win').hidden = true;
    $('ttl').textContent = 'Человек и его здоровье'; $('stage').innerHTML = '';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    renderMenu();
  }

  function boot() {
    // звуки грузим при первом касании (браузер разрешает звук только после жеста)
    document.addEventListener('pointerdown', () => { try { audio(); loadSfx(); } catch {} }, { once: true, capture: true });
    ['doc_thumb', 'doc_think', 'doc_wave', 'doc_apple'].forEach(n => { const i = new Image(); i.src = 'img/' + n + '.webp'; });
    $('mute').textContent = muted ? '🔇' : '🔊';
    $('mute').onclick = () => { muted = !muted; store.set('muted', muted); $('mute').textContent = muted ? '🔇' : '🔊'; if (!muted) sound('ok'); };
    $('home').onclick = () => { sound('click'); showMenu(); };
    $('tomenu').onclick = () => { sound('click'); showMenu(); };
    $('again').onclick = () => { sound('click'); open(current.id); };
    $('cards').onclick = e => { const b = e.target.closest('button[data-id]'); if (b) { sound('click'); open(b.dataset.id); } };
    addEventListener('hashchange', () => { const id = location.hash.slice(1); id ? (current?.id !== id && open(id)) : showMenu(); });
    calcTotal();
    const id = location.hash.slice(1);
    id && games.some(g => g.id === id) ? open(id) : showMenu();
  }

  return { register: g => games.push(g), boot, api };
})();
