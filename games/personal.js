HG.register({
  id: 'personal', title: 'Моё или общее?', emoji: '🪥', color: '#14b8c4', lesson: 15,
  desc: 'Какие вещи у каждого свои, а какими пользуется вся семья?',
  start(stage, api) {
    api.css('personal', `
.g-personal{display:flex;flex-direction:column;gap:14px;padding:8px 0;user-select:none;position:relative}
.g-personal .p-mid{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:230px;gap:8px}
.g-personal .p-item{width:min(260px,70vw);padding:14px 10px 16px;text-align:center;cursor:grab;border:4px solid transparent;animation:pIn .4s cubic-bezier(.2,1.6,.4,1)}
.g-personal .p-item .em{display:flex;align-items:center;justify-content:center;height:clamp(130px,26vw,180px)}
.g-personal .p-item .em img{max-width:100%;max-height:100%;width:auto;height:100%;object-fit:contain;filter:drop-shadow(0 8px 8px rgba(0,0,0,.28));pointer-events:none}
.g-personal .p-item b{font-size:clamp(22px,4vw,30px);font-weight:900;display:block}
.g-personal .p-item.sel{border-color:var(--sun)}
.g-personal .p-hint{color:#fff;font-weight:800;font-size:18px;text-align:center;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.g-personal .p-why{min-height:30px;font-size:clamp(18px,2.8vw,24px);font-weight:900;text-align:center;color:#fff;background:var(--bad);border-radius:20px;padding:8px 18px;opacity:0;transition:opacity .2s;max-width:96%;align-self:center}
.g-personal .p-why.on{opacity:1}
.g-personal .p-why.ok{background:var(--good)}
.g-personal .p-zones{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.g-personal .p-zone{min-height:160px;border-radius:var(--r);box-shadow:var(--sh);padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;cursor:pointer;border:5px dashed rgba(255,255,255,.7);color:#fff;transition:transform .15s}
.g-personal .p-mine{background:linear-gradient(180deg,#a67bff,#7447d9)}
.g-personal .p-all{background:linear-gradient(180deg,#ffb23f,#f07a12)}
.g-personal .p-zone.hg-over{transform:scale(1.04);border-style:solid;filter:brightness(1.12)}
.g-personal .p-zone h3{margin:0;font-size:clamp(20px,3.6vw,30px);font-weight:900;text-align:center}
.g-personal .p-zone .big{font-size:clamp(40px,8vw,58px);line-height:1}
.g-personal .p-pile{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;font-size:clamp(26px,4.4vw,34px);line-height:1}
.g-personal .p-pile span{width:clamp(34px,5vw,44px);height:clamp(34px,5vw,44px);display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.85);border-radius:12px;animation:pIn .35s cubic-bezier(.2,1.6,.4,1)}
.g-personal .p-pile img{width:90%;height:90%;object-fit:contain;pointer-events:none}
@keyframes pIn{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}

.g-personal .m-banner{text-align:center;font-weight:900;font-size:clamp(20px,3.4vw,28px);color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.g-personal .m-board{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:clamp(36px,12vw,150px);padding:6px 4px}
.g-personal .m-col{display:flex;flex-direction:column;gap:12px;position:relative;z-index:1}
.g-personal .m-line{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;overflow:visible}
.g-personal .m-card{display:flex;align-items:center;gap:10px;padding:10px 12px;min-height:76px;border:4px solid transparent;font-size:clamp(20px,2.7vw,24px);font-weight:900;line-height:1.15;cursor:pointer;touch-action:none}
.g-personal .m-card .me{font-size:clamp(34px,6vw,46px);line-height:1;flex:none}
.g-personal .m-cause{background:linear-gradient(180deg,#fff3c4,#ffd966);color:#4a3200}
.g-personal .m-cons{background:linear-gradient(180deg,#d9f1ff,#9fd8ff);color:#06344f}
.g-personal .m-card.sel{border-color:var(--grape);transform:scale(1.04)}
.g-personal .m-card.done{cursor:default;opacity:.95}
.g-personal .m-card.hg-over{transform:scale(1.05);border-color:var(--sun)}
@media(max-width:480px){.g-personal .p-zones{gap:8px}.g-personal .p-zone{padding:8px;min-height:140px}.g-personal .m-card{padding:8px;gap:6px}}
`);

    // ---------- предметы ----------
    const ITEMS = [
      { f: 'toothbrush', n: 'Зубная щётка', own: true, why: 'Зубная щётка только твоя — на ней остаются микробы изо рта' },
      { f: 'comb', n: 'Расчёска', own: true, why: 'Расчёска своя — чтобы не передать вшей и грибок другим' },
      { f: 'sponge', n: 'Мочалка', own: true, why: 'Мочалка своя — на ней остаются микробы с кожи' },
      { f: 'towel', n: 'Полотенце', own: true, why: 'Полотенце у каждого своё — так не передаются микробы' },
      { f: 'slippers', n: 'Тапочки', own: true, why: 'Тапочки свои — чтобы не подхватить грибок на ногах' },
      { f: 'deodorant', n: 'Дезодорант', own: true, why: 'Дезодорантом пользуется каждый сам — он для своей кожи' },
      { f: 'soap', n: 'Мыло', own: false, why: 'Мылом моются все: оно смывает микробы с рук' },
      { f: 'soapdish', n: 'Мыльница', own: false, why: 'Мыльница одна на всех — в ней лежит общее мыло' },
      { f: 'mirror', n: 'Зеркало', own: false, why: 'Зеркалом можно пользоваться всем' },
      { f: 'dryer', n: 'Фен', own: false, why: 'Феном может сушить волосы вся семья' },
      { f: 'paste', n: 'Зубная паста', own: false, why: 'Тюбик пасты можно на всю семью — главное, у каждого своя щётка' },
      { f: 'shampoo', n: 'Шампунь', own: false, why: 'Шампунь можно взять один на всех — волосы моют, а не делятся микробами' }
    ];
    const icon = (it) => `<img src="img/it_${it.f}.webp" alt="${it.n}" draggable="false">`;

    const PAIRS = [
      { c: 'Не принимать душ', ce: '🚿', q: 'Появится неприятный запах', qe: '🤢', col: '#ff6b6f', hint: 'Грязное тело начинает плохо пахнуть' },
      { c: 'Не чистить зубы', ce: '🪥', q: 'Зубы заболят', qe: '🦷😖', col: '#7447d9', hint: 'На грязных зубах поселяются микробы' },
      { c: 'Не стричь ногти', ce: '✂️', q: 'Под ногтями грязь и микробы', qe: '🦠', col: '#2a9f55', hint: 'Под длинными ногтями прячется грязь' },
      { c: 'Не мыть руки перед едой', ce: '🍽️', q: 'Заболит живот', qe: '🤒', col: '#f07a12', hint: 'С грязных рук микробы попадают в рот' },
      { c: 'Не мыть голову', ce: '💇', q: 'Волосы станут грязными и будут чесаться', qe: '😫', col: '#1a86bd', hint: 'Грязные волосы чешутся' }
    ];

    const N1 = ITEMS.length, N2 = PAIRS.length, TOTAL = N1 + N2;
    const alive = { v: true };
    const timers = [];
    const later = (fn, ms) => { const t = setTimeout(() => { if (alive.v) fn(); }, ms); timers.push(t); return t; };
    let mistakes = 0, progress = 0, whyT = null;

    function onResize() { if (drawLines) drawLines(); }
    window.addEventListener('resize', onResize);
    let drawLines = null;

    // ---------- Раунд 1 ----------
    function round1() {
      stage.innerHTML = '';
      const queue = api.shuffle(ITEMS.slice());
      let idx = 0, busy = false, selected = false;
      const mid = api.el('div', 'p-mid');
      const why = api.el('div', 'p-why');
      const hint = api.el('div', 'p-hint', 'Перетащи или нажми на вещь, потом на «Моё» или «Общее»');
      const zones = api.el('div', 'p-zones');
      const zm = api.el('div', 'p-zone p-mine', '<div class="big">🙋</div><h3>Только моё</h3><div class="p-pile"></div>');
      const za = api.el('div', 'p-zone p-all', '<div class="big">👨‍👩‍👧</div><h3>Общее для семьи</h3><div class="p-pile"></div>');
      zm.dataset.own = '1'; za.dataset.own = '0';
      [zm, za].forEach(z => { z.setAttribute('role', 'button'); z.tabIndex = 0; });
      zones.append(zm, za);
      stage.append(mid, why, hint, zones);

      function showWhy(t, ok) {
        why.textContent = t; why.classList.toggle('ok', !!ok); why.classList.add('on');
        clearTimeout(whyT); whyT = setTimeout(() => why.classList.remove('on'), 4200);
      }
      function renderItem() {
        mid.innerHTML = ''; selected = false;
        if (idx >= queue.length) return;
        const it = queue[idx];
        const card = api.el('div', 'p-item hg-tile', `<span class="em">${icon(it)}</span><b>${it.n}</b>`);
        mid.appendChild(card);
        api.drag(card, {
          targets: () => [zm, za],
          onDrop: (z) => attempt(z, card),
          onTap: () => { selected = !selected; card.classList.toggle('sel', selected); api.sound('click'); if (selected) hint.textContent = 'Теперь нажми «Только моё» или «Общее»'; }
        });
      }
      function attempt(zone, card) {
        if (busy || idx >= queue.length) return false;
        const it = queue[idx];
        const saidOwn = zone.dataset.own === '1';
        if (saidOwn === it.own) {
          busy = true; progress++;
          api.good(it.own ? 'Верно, это только твоё!' : 'Верно, это общее!');
          showWhy(it.why, true);
          const p = zone.querySelector('.p-pile'); p.appendChild(api.el('span', '', icon(it)));
          zone.classList.add('hg-pop'); setTimeout(() => zone.classList.remove('hg-pop'), 400);
          api.setProgress(progress, TOTAL);
          card.style.transition = 'transform .25s,opacity .25s'; card.style.transform = 'scale(.2)'; setTimeout(() => { card.style.opacity = '0'; }, 0);
          idx++;
          later(() => {
            busy = false;
            if (idx >= queue.length) round2();
            else { hint.textContent = 'Перетащи или нажми на вещь, потом на «Моё» или «Общее»'; renderItem(); }
          }, 1500);
          return true;
        }
        mistakes++;
        api.bad(it.own ? 'Эта вещь только твоя!' : 'Этой вещью пользуется вся семья!');
        showWhy(it.why, false);
        card.classList.remove('hg-shake'); void card.offsetWidth; card.classList.add('hg-shake');
        return false;
      }
      [zm, za].forEach(z => {
        const go = () => {
          if (busy || idx >= queue.length) return;
          const card = mid.firstElementChild; if (!card) return;
          if (!selected) { selected = true; card.classList.add('sel'); }
          attempt(z, card);
        };
        z.addEventListener('click', go);
        z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      api.setTask('Чьи это вещи? Разложи: только моё или общее для семьи');
      api.setProgress(progress, TOTAL);
      renderItem();
    }

    // ---------- Раунд 2 ----------
    function round2() {
      stage.innerHTML = ''; drawLines = null;
      api.sound('sparkle');
      api.setTask('Что будет, если…? Соедини причину и последствие');
      const banner = api.el('div', 'm-banner', 'Что будет, если не следить за чистотой? 🤔');
      const why = api.el('div', 'p-why');
      const hint = api.el('div', 'p-hint', 'Нажми на жёлтую карточку, потом на голубую. Или перетащи!');
      const board = api.el('div', 'm-board');
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'm-line');
      const colL = api.el('div', 'm-col'), colR = api.el('div', 'm-col');
      board.append(svg, colL, colR);
      stage.append(banner, board, why, hint);

      const matches = []; // {a,b,col}
      let sel = null, matched = 0, finished = false;
      const causeCards = {}, consCards = {};

      function showWhy(t, ok) {
        why.textContent = t; why.classList.toggle('ok', !!ok); why.classList.add('on');
        clearTimeout(whyT); whyT = setTimeout(() => why.classList.remove('on'), 4200);
      }
      function draw() {
        const br = board.getBoundingClientRect();
        svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
        svg.innerHTML = '';
        matches.forEach(m => {
          const a = m.a.getBoundingClientRect(), b = m.b.getBoundingClientRect();
          const x1 = a.right - br.left, y1 = a.top + a.height / 2 - br.top;
          const x2 = b.left - br.left, y2 = b.top + b.height / 2 - br.top;
          const dx = Math.max(20, (x2 - x1) / 2);
          const path = document.createElementNS(svgNS, 'path');
          path.setAttribute('d', `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`);
          path.setAttribute('fill', 'none'); path.setAttribute('stroke', m.col);
          path.setAttribute('stroke-width', '7'); path.setAttribute('stroke-linecap', 'round');
          svg.appendChild(path);
          [[x1, y1], [x2, y2]].forEach(([x, y]) => {
            const c = document.createElementNS(svgNS, 'circle');
            c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', '8'); c.setAttribute('fill', m.col);
            svg.appendChild(c);
          });
        });
      }
      drawLines = draw;

      function clearSel() { if (sel) { sel.el.classList.remove('sel'); sel = null; } }
      function shake(el) { el.classList.remove('hg-shake'); void el.offsetWidth; el.classList.add('hg-shake'); }

      function attempt(ci, qi) {
        if (finished) return false;
        const P = PAIRS[ci], a = causeCards[ci], b = consCards[qi];
        if (a.classList.contains('done') || b.classList.contains('done')) return false;
        if (ci === qi) {
          matches.push({ a, b, col: P.col });
          [a, b].forEach(el => { el.classList.add('done'); el.classList.remove('sel'); el.style.borderColor = P.col; el.classList.add('hg-pop'); });
          clearSel(); matched++; progress++;
          api.setProgress(progress, TOTAL);
          api.good(P.c + ' → ' + P.q.toLowerCase());
          showWhy(P.hint, true);
          draw();
          if (matched === N2) {
            finished = true;
            later(() => {
              const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
              api.win(stars, mistakes === 0 ? 'Ни одной ошибки! Чистота — залог здоровья!' : 'Ты справился! Ошибок: ' + mistakes + '. Чистота — залог здоровья!');
            }, 1400);
          }
          return true;
        }
        mistakes++;
        api.bad('Не подходит, подумай ещё!');
        showWhy('Подсказка: ' + PAIRS[ci].hint, false);
        shake(a); shake(b); clearSel();
        return false;
      }

      function pickCard(side, id, el) {
        if (finished || el.classList.contains('done')) return;
        api.sound('click');
        if (sel && sel.side !== side) {
          const ci = side === 'c' ? id : sel.id, qi = side === 'q' ? id : sel.id;
          attempt(ci, qi);
        } else if (sel && sel.el === el) {
          clearSel();
        } else {
          clearSel(); sel = { side, id, el }; el.classList.add('sel');
        }
      }

      api.shuffle(PAIRS.map((p, i) => i)).forEach(i => {
        const p = PAIRS[i];
        const card = api.el('div', 'm-card m-cause hg-tile', `<span class="me">${p.ce}</span><span>${p.c}</span>`);
        card.dataset.id = i; causeCards[i] = card; colL.appendChild(card);
        api.drag(card, {
          targets: () => Object.keys(consCards).map(k => consCards[k]).filter(c => !c.classList.contains('done')),
          onDrop: (t) => { if (card.classList.contains('done')) return false; clearSel(); return attempt(i, +t.dataset.id); },
          onTap: () => pickCard('c', i, card)
        });
      });
      api.shuffle(PAIRS.map((p, i) => i)).forEach(i => {
        const p = PAIRS[i];
        const card = api.el('div', 'm-card m-cons hg-tile', `<span class="me">${p.qe}</span><span>${p.q}</span>`);
        card.dataset.id = i; consCards[i] = card; colR.appendChild(card);
        card.addEventListener('click', () => pickCard('q', i, card));
      });
      api.setProgress(progress, TOTAL);
      later(draw, 50);
    }

    round1();
    return () => {
      alive.v = false; clearTimeout(whyT); timers.forEach(clearTimeout);
      window.removeEventListener('resize', onResize);
    };
  }
});
