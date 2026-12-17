HG.register({
  id: 'day', title: 'Режим дня', emoji: '⏰', color: '#ff8a1f', lesson: 14,
  desc: 'Расставь дела по порядку: от утра до вечера',
  start(stage, api) {
    api.css('day', `
.g-day{display:flex;flex-direction:column;gap:14px;padding:8px 0;user-select:none}
.g-day .d-sky{border-radius:var(--r);box-shadow:var(--sh);padding:12px 12px 14px;position:relative;overflow:hidden;background:linear-gradient(90deg,#ffe38a 0%,#8fd3ff 35%,#ff9e6b 70%,#25305f 100%)}
.g-day .d-sky .sun,.g-day .d-sky .moon{position:absolute;top:6px;font-size:34px;pointer-events:none}
.g-day .d-sky .sun{left:10px}.g-day .d-sky .moon{right:10px}
.g-day .d-slots{display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:10px;margin-top:34px;position:relative}
.g-day .d-slot{min-height:118px;border-radius:18px;border:4px dashed rgba(255,255,255,.85);background:rgba(255,255,255,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px;position:relative;cursor:pointer;transition:transform .15s,background .15s}
.g-day .d-slot .n{position:absolute;top:-4px;left:-4px;width:34px;height:34px;border-radius:50%;background:var(--sun);color:#3a2a00;font-weight:900;font-size:20px;display:grid;place-items:center;box-shadow:0 3px 0 rgba(0,0,0,.2)}
.g-day .d-slot.hg-over{transform:scale(1.06);background:rgba(255,255,255,.7)}
.g-day .d-slot.full{border-style:solid;border-color:var(--good);background:var(--paper);cursor:default}
.g-day .d-card{width:100%;min-height:104px;padding:8px 6px;text-align:center;border:4px solid transparent;cursor:grab;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.g-day .d-card .em{font-size:clamp(44px,9vw,60px);line-height:1.1}
.g-day .d-card b{font-size:clamp(17px,2.6vw,20px);font-weight:900;line-height:1.15}
.g-day .d-card.sel{border-color:var(--sun);transform:scale(1.05)}
.g-day .d-slot .d-card{cursor:default;min-height:100px;animation:dLock .4s cubic-bezier(.2,1.6,.4,1)}
.g-day .d-slot .t{font-size:16px;font-weight:900;color:#3a2a00;display:flex;align-items:center;gap:6px;margin-bottom:4px}
.g-day .d-slots.l3 .d-slot{min-height:150px}
@media(max-width:520px){.g-day .d-slots.l3{grid-template-columns:1fr;gap:12px;padding-left:14px;border-left:6px solid rgba(255,255,255,.8)}.g-day .d-slots.l3 .d-slot{min-height:100px;flex-direction:row;flex-wrap:wrap;gap:6px;justify-content:flex-start}.g-day .d-slots.l3 .d-slot .t{width:100%;margin:0 0 0 30px}.g-day .d-slots.l3 .d-slot .d-card{min-height:70px;flex-direction:row;gap:8px}}
@keyframes dLock{from{transform:scale(.5)}to{transform:scale(1)}}
.g-day .d-pool{display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:10px;min-height:120px;padding:10px;border-radius:var(--r);background:rgba(255,255,255,.25)}
.g-day .d-pool .d-cell{min-height:110px;display:flex}
.g-day .d-pool .d-cell .d-card{background:var(--paper)}
.g-day .d-hint{min-height:30px;text-align:center;font-weight:900;font-size:clamp(18px,2.8vw,24px);color:#fff;background:var(--bad);border-radius:99px;padding:6px 18px;align-self:center;opacity:0;transition:opacity .2s;max-width:94%}
.g-day .d-hint.on{opacity:1}
.g-day .d-lvl{text-align:center;color:#fff;font-weight:900;font-size:20px;text-shadow:0 2px 0 rgba(0,0,0,.25)}
`);
    const L1 = [
      ['⏰', 'Проснуться', 'Сначала мы просыпаемся'],
      ['🤸', 'Зарядка', 'Зарядка — сразу после сна, чтобы взбодриться'],
      ['🪥', 'Умыться и почистить зубы', 'Умываемся и чистим зубы до завтрака'],
      ['🥣', 'Завтрак', 'Завтракаем перед тем, как идти в школу'],
      ['🏫', 'В школу', 'После завтрака идём в школу']
    ];
    const L2 = [
      ['⏰', 'Проснуться', 'День начинается с пробуждения'],
      ['🥣', 'Завтрак', 'Завтрак — утром, до школы'],
      ['🏫', 'В школу', 'В школе учимся днём'],
      ['⚽', 'Прогулка', 'После школы гуляем и играем'],
      ['🍲', 'Ужин', 'Ужинаем вечером'],
      ['🦷', 'Почистить зубы', 'Зубы чистим вечером, перед сном'],
      ['😴', 'Сон', 'Ночью надо спать — это в самом конце']
    ];
    const L3 = [
      ['🌅', 'Подъём, зарядка, завтрак', 'День начинается с подъёма, зарядки и завтрака', '7:00–8:00', 7],
      ['🏫', 'Уроки в школе', 'Утром и днём мы учимся в школе', '8:00–12:00', 8],
      ['🍲', 'Обед', 'Обедаем в середине дня', '12:00–13:00', 12],
      ['⚽', 'Отдых и прогулка', 'После обеда отдыхаем и гуляем', '13:00–16:00', 13],
      ['📚', 'Домашнее задание', 'Домашнее задание делаем после отдыха', '16:00–18:00', 16],
      ['🍽️', 'Ужин', 'Ужинаем вечером', '18:00–19:00', 18],
      ['🧩', 'Игры, чтение, помощь дома', 'После ужина играем, читаем и помогаем дома', '19:00–21:00', 19],
      ['😴', 'Умыться, почистить зубы и спать', 'Умываемся, чистим зубы и ложимся спать', '21:00–22:00', 21]
    ];
    const LEVELS = [L1, L2, L3];
    const total = L1.length + L2.length + L3.length;
    const clock = h => { const a = (h % 12) * 30 * Math.PI / 180, x = 20 + 10 * Math.sin(a), y = 20 - 10 * Math.cos(a);
      return `<svg class="clk" viewBox="0 0 40 40" width="38" height="38"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#3a2a00" stroke-width="3"/><line x1="20" y1="20" x2="20" y2="7" stroke="#3a2a00" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="20" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#ff5a5f" stroke-width="3.5" stroke-linecap="round"/><circle cx="20" cy="20" r="2.5" fill="#3a2a00"/></svg>`; };
    const alive = { v: true }; let mistakes = 0, doneAll = 0, lvl = 0, hintT = null, sel = null, busy = false;

    const lbl = api.el('div', 'd-lvl');
    const sky = api.el('div', 'd-sky', '<span class="sun">☀️</span><span class="moon">🌙</span>');
    const slotsBox = api.el('div', 'd-slots'); sky.appendChild(slotsBox);
    const hint = api.el('div', 'd-hint');
    const pool = api.el('div', 'd-pool');
    stage.append(lbl, sky, hint, pool);

    function showHint(t) { hint.textContent = t; hint.classList.add('on'); clearTimeout(hintT); hintT = setTimeout(() => hint.classList.remove('on'), 3500); }
    function mkCard(c) { return api.el('div', 'd-card hg-tile', `<span class="em">${c[0]}</span><b>${c[1]}</b>`); }

    function startLevel(n) {
      lvl = n; sel = null; busy = false; const data = LEVELS[n];
      lbl.textContent = 'Уровень ' + (n + 1) + ' из 3' + (n === 2 ? ' — Режим дня по часам' : '');
      slotsBox.className = 'd-slots' + (n === 2 ? ' l3' : '');
      slotsBox.innerHTML = ''; pool.innerHTML = ''; hint.classList.remove('on');
      api.setTask(n === 0 ? 'Расставь утро по порядку: что за чем?' : n === 1 ? 'Теперь весь день: от утра до ночи!' : 'Поставь дела по часам. Детям нужно спать 9–11 часов!');
      const slots = data.map((_, i) => {
        const s = api.el('div', 'd-slot', `<span class="n">${i + 1}</span>` + (n === 2 ? `<div class="t">${clock(data[i][4])}${data[i][3]}</div>` : ''));
        s.dataset.i = i; s.tabIndex = 0; s.setAttribute('role', 'button'); slotsBox.appendChild(s); return s;
      });
      let left = data.length;
      const order = (() => { let o; do { o = api.shuffle(data.map((_, i) => i)); } while (o.every((v, i) => v === i)); return o; })();
      const place = (card, cell, slot) => {
        const i = +slot.dataset.i;
        slot.classList.add('full'); slot.appendChild(card);
        card.dataset.locked = '1'; card.classList.remove('sel');
        if (cell.parentNode) cell.remove();
        sel = null; left--; doneAll++; api.setProgress(doneAll, total);
        api.good(data[i][2]);
      };
      const tryPlace = (card, cell, c, slot) => {
        if (busy || slot.classList.contains('full')) return false;
        const i = +slot.dataset.i;
        if (data[i] === c) { place(card, cell, slot);
          if (left === 0) { busy = true; setTimeout(() => { if (!alive.v) return;
            if (lvl < 2) { api.sound('win'); startLevel(lvl + 1); }
            else { const st = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1; api.win(st, mistakes === 0 ? 'Ты знаешь весь свой режим дня!' : 'Режим дня собран! Ошибок: ' + mistakes); }
          }, 900); }
          return true; }
        mistakes++; api.bad('Не сюда!'); showHint(c[2] + '. Попробуй другое место.');
        card.classList.remove('hg-shake'); void card.offsetWidth; card.classList.add('hg-shake');
        sel && sel.card.classList.remove('sel'); sel = null;
        return false;
      };
      order.forEach(k => {
        const c = data[k], cell = api.el('div', 'd-cell'), card = mkCard(c);
        cell.appendChild(card); pool.appendChild(cell);
        api.drag(card, {
          targets: () => slots.filter(s => !s.classList.contains('full')),
          onDrop: s => tryPlace(card, cell, c, s),
          onTap: () => {
            if (busy) return; api.sound('click');
            if (sel && sel.card === card) { card.classList.remove('sel'); sel = null; return; }
            sel && sel.card.classList.remove('sel');
            sel = { card, cell, c }; card.classList.add('sel');
            showHint2('Теперь нажми на пустой квадратик с номером');
          }
        });
      });
      slots.forEach(s => {
        const go = () => { if (sel && !busy) { const x = sel; tryPlace(x.card, x.cell, x.c, s); } };
        s.addEventListener('click', go);
        s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
    }
    function showHint2(t) { hint.style.background = 'var(--sea)'; hint.textContent = t; hint.classList.add('on'); clearTimeout(hintT); hintT = setTimeout(() => { hint.classList.remove('on'); hint.style.background = ''; }, 2500); }
    const _sh = showHint; showHint = t => { hint.style.background = ''; _sh(t); };

    api.setProgress(0, total);
    startLevel(0);
    return () => { alive.v = false; clearTimeout(hintT); };
  }
});
