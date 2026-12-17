/* Игра «Органы чувств»: соедини орган с тем, что им воспринимаем. */
HG.register({
  id: 'senses', title: 'Органы чувств', emoji: '👀', color: '#8a63ff',
  desc: 'Чем мы видим, слышим, нюхаем и пробуем?',
  start(stage, api) {
    api.css('senses', `
.g-senses .sn-wrap{position:relative;max-width:900px;margin:0 auto}
.g-senses .sn-cols{display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(44px,13vw,170px)}
.g-senses .sn-col{display:flex;flex-direction:column;gap:12px}
.g-senses .sn-card{display:flex;align-items:center;gap:10px;width:100%;min-height:86px;padding:8px 12px;border-radius:var(--r);background:var(--paper);color:var(--ink);box-shadow:var(--sh);border:4px solid transparent;text-align:left;font-size:21px;font-weight:900;line-height:1.1;transition:transform .15s,background .2s}
.g-senses .sn-card .em{font-size:clamp(40px,7vw,60px);line-height:1;flex:none}
.g-senses .sn-card small{display:block;font-size:16px;font-weight:700;color:var(--soft);margin-top:3px}
.g-senses .sn-o{border-left:10px solid var(--c)}
.g-senses .sn-card.sel{border-color:var(--sun);transform:scale(1.05);background:color-mix(in srgb,var(--sun) 25%,var(--paper))}
.g-senses .sn-card.hg-over{border-color:var(--leaf);transform:scale(1.07)}
.g-senses .sn-card.done{background:var(--c);color:#fff;border-color:transparent;cursor:default;animation:pop .4s cubic-bezier(.2,1.6,.4,1)}
.g-senses .sn-card.done small{color:rgba(255,255,255,.9)}
.g-senses .sn-lines{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}
.g-senses .sn-new{stroke-dasharray:1;stroke-dashoffset:1;animation:sndraw .5s forwards}
@keyframes sndraw{to{stroke-dashoffset:0}}
.g-senses .sn-tip{max-width:900px;margin:16px auto 0;padding:14px 18px;min-height:78px;font-size:clamp(18px,2.4vw,22px);font-weight:800;display:flex;align-items:center;gap:12px}
.g-senses .sn-tip .em{font-size:44px;flex:none}
.g-senses .sn-rd{max-width:900px;margin:0 auto 10px;text-align:center;font-weight:900;font-size:20px;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.2)}
`);

    const ORGANS = [
      { id: 'eyes', name: 'Глаза', em: '👀', sense: 'зрение', c: '#8a63ff', tip: 'Не читай в темноте и не три глаза грязными руками.' },
      { id: 'ears', name: 'Уши', em: '👂', sense: 'слух', c: '#ff8a1f', tip: 'Не кричи в ухо и не включай музыку слишком громко.' },
      { id: 'nose', name: 'Нос', em: '👃', sense: 'обоняние', c: '#e0457b', tip: 'Не суй в нос мелкие вещи. Дыши носом!' },
      { id: 'tongue', name: 'Язык', em: '👅', sense: 'вкус', c: '#e8433f', tip: 'Мой фрукты и овощи. Незнакомое не пробуй.' },
      { id: 'skin', name: 'Кожа и руки', em: '✋', sense: 'осязание', c: '#14a3ae', tip: 'Мой руки с мылом. Не трогай горячее и острое.' }
    ];
    const ROUNDS = [
      [
        { o: 'eyes', em: '🌈', name: 'радуга', act: 'видим', say: 'Радугу мы видим глазами.' },
        { o: 'ears', em: '🔔', name: 'колокольчик', act: 'слышим', say: 'Колокольчик мы слышим ушами.' },
        { o: 'nose', em: '🌸', name: 'цветок', act: 'нюхаем', say: 'Цветок мы нюхаем носом.' },
        { o: 'tongue', em: '🍋', name: 'лимон', act: 'пробуем', say: 'Лимон мы пробуем языком. Он кислый!' },
        { o: 'skin', em: '🧸', name: 'мягкий мишка', act: 'трогаем', say: 'Мишку мы трогаем руками. Он мягкий!' }
      ],
      [
        { o: 'ears', em: '🎵', name: 'музыка', act: 'слушаем', say: 'Музыку мы слушаем ушами.' },
        { o: 'eyes', em: '📖', name: 'книжка', act: 'смотрим', say: 'Книжку мы читаем глазами.' },
        { o: 'tongue', em: '🍓', name: 'сладкая клубника', act: 'пробуем', say: 'Клубнику мы пробуем на вкус языком.' },
        { o: 'skin', em: '🧊', name: 'холодный лёд', act: 'трогаем', say: 'Холод льда мы чувствуем кожей.' },
        { o: 'nose', em: '🍞', name: 'запах хлеба', act: 'нюхаем', say: 'Запах хлеба мы чувствуем носом.' }
      ]
    ];
    const TOTAL = 10;

    let round = 0, mistakes = 0, matched = 0, busy = false, sel = null, items = [], pairs = [];
    let oEls = [], tEls = [], ro = null;
    const timers = [];
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

    stage.innerHTML = '';
    const rd = api.el('div', 'sn-rd');
    const wrap = api.el('div', 'sn-wrap');
    const lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    lines.setAttribute('class', 'sn-lines');
    const cols = api.el('div', 'sn-cols');
    const colO = api.el('div', 'sn-col'), colT = api.el('div', 'sn-col');
    cols.append(colO, colT); wrap.append(cols, lines);
    const tip = api.el('div', 'sn-tip hg-tile', '<span class="em">👆</span><span>Нажми на орган. Потом нажми на картинку, которая ему подходит.</span>');
    stage.append(rd, wrap, tip);

    function draw() {
      const wr = wrap.getBoundingClientRect();
      let h = '';
      pairs.forEach(p => {
        const a = p.oEl.getBoundingClientRect(), b = p.tEl.getBoundingClientRect();
        const x1 = a.right - wr.left, y1 = a.top + a.height / 2 - wr.top;
        const x2 = b.left - wr.left, y2 = b.top + b.height / 2 - wr.top, mx = (x1 + x2) / 2;
        h += `<path d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" fill="none" stroke="${p.c}" stroke-width="8" stroke-linecap="round"${p.fresh ? ' class="sn-new" pathLength="1"' : ''}/>` +
          `<circle cx="${x1}" cy="${y1}" r="8" fill="${p.c}"/><circle cx="${x2}" cy="${y2}" r="8" fill="${p.c}"/>`;
        p.fresh = false;
      });
      lines.innerHTML = h;
    }

    function clearSel() {
      sel = null;
      oEls.concat(tEls).forEach(b => b.classList.remove('sel'));
    }
    function setSel(k, i) {
      clearSel(); sel = { k, i };
      (k === 'o' ? oEls : tEls)[i].classList.add('sel');
      api.sound('click');
    }
    function shake(b) { b.classList.remove('hg-shake'); void b.offsetWidth; b.classList.add('hg-shake'); later(() => b.classList.remove('hg-shake'), 450); }

    function attempt(oi, ti) {
      if (busy) return false;
      const o = ORGANS[oi], t = items[ti];
      clearSel();
      if (t.o === o.id) {
        const oEl = oEls[oi], tEl = tEls[ti];
        [oEl, tEl].forEach(b => { b.classList.add('done'); b.dataset.locked = '1'; b.style.setProperty('--c', o.c); });
        pairs.push({ oEl, tEl, c: o.c, fresh: true });
        draw();
        matched++; api.setProgress(matched, TOTAL);
        api.good();
        tip.innerHTML = `<span class="em">${o.em}</span><span>${t.say} <b>Береги ${o.name.toLowerCase()}:</b> ${o.tip}</span>`;
        tip.classList.remove('hg-pop'); void tip.offsetWidth; tip.classList.add('hg-pop');
        api.speak(t.say + ' ' + o.tip);
        if (pairs.length === items.length) {
          busy = true;
          later(() => {
            if (round < ROUNDS.length - 1) { round++; busy = false; build(); }
            else {
              const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
              api.win(stars, 'Ты знаешь, чем мы видим, слышим, нюхаем, пробуем и трогаем!');
            }
          }, 3200);
        }
        return true;
      }
      mistakes++;
      shake(oEls[oi]); shake(tEls[ti]);
      api.bad('Не подходит. Попробуй ещё!');
      return false;
    }

    function pickO(i) {
      if (busy || oEls[i].dataset.locked) return;
      if (sel && sel.k === 't') return void attempt(i, sel.i);
      if (sel && sel.k === 'o' && sel.i === i) return clearSel();
      setSel('o', i);
    }
    function pickT(i) {
      if (busy || tEls[i].dataset.locked) return;
      if (sel && sel.k === 'o') return void attempt(sel.i, i);
      if (sel && sel.k === 't' && sel.i === i) return clearSel();
      setSel('t', i);
    }

    function build() {
      pairs = []; sel = null; lines.innerHTML = '';
      items = api.shuffle(ROUNDS[round]);
      colO.innerHTML = ''; colT.innerHTML = '';
      oEls = ORGANS.map((o, i) => {
        const b = api.el('button', 'sn-card sn-o', `<span class="em">${o.em}</span><span>${o.name}<small>${o.sense}</small></span>`);
        b.type = 'button'; b.style.setProperty('--c', o.c);
        colO.appendChild(b);
        api.drag(b, {
          targets: () => tEls.filter(t => !t.dataset.locked),
          onDrop: t => attempt(i, tEls.indexOf(t)),
          onTap: () => pickO(i)
        });
        return b;
      });
      tEls = items.map((t, i) => {
        const b = api.el('button', 'sn-card sn-t', `<span class="em">${t.em}</span><span>${t.name[0].toUpperCase() + t.name.slice(1)}<small>${t.act}</small></span>`);
        b.type = 'button';
        b.addEventListener('click', () => pickT(i));
        colT.appendChild(b);
        return b;
      });
      rd.textContent = `Раунд ${round + 1} из ${ROUNDS.length}`;
      api.setTask(round === 0 ? 'Соедини орган с тем, что им воспринимаем. Нажми на орган, потом на картинку.' : 'Новые картинки! Соедини орган с подходящей картинкой.');
      later(draw, 50);
    }

    const onResize = () => draw();
    window.addEventListener('resize', onResize);
    if (window.ResizeObserver) { ro = new ResizeObserver(onResize); ro.observe(wrap); }
    api.setProgress(0, TOTAL);
    build();

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', onResize);
      ro && ro.disconnect();
    };
  }
});
