/* Загадки-кроссворд: урок 15, задание 2. Ключевое слово по вертикали — ЧИСТОТА */
(() => {
  const CSS = `
.g-riddles .rd-root{display:flex;flex-wrap:wrap;gap:16px 22px;align-items:flex-start;justify-content:center;max-width:1100px;margin:0 auto;user-select:none;-webkit-user-select:none}
.g-riddles .rd-left{flex:1 1 340px;min-width:0;display:flex;flex-direction:column;gap:12px}
.g-riddles .rd-right{flex:1 1 340px;min-width:0;display:flex;flex-direction:column;gap:12px;align-items:center}
.g-riddles .rd-card{position:relative;background:var(--paper);color:var(--ink);border-radius:26px;box-shadow:var(--sh);padding:18px 18px 18px 74px;border:4px solid #8a63ff;min-height:150px;display:flex;align-items:center}
.g-riddles .rd-card.in{animation:rd-in .45s cubic-bezier(.2,1.4,.4,1)}
.g-riddles .rd-badge{position:absolute;left:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:#8a63ff;color:#fff;font-weight:900;font-size:26px;display:grid;place-items:center;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.g-riddles .rd-text{font-size:clamp(19px,3.4vw,26px);line-height:1.35;font-weight:800}
.g-riddles .rd-text i{font-style:normal;color:#8a63ff;font-weight:900}
.g-riddles .rd-hint{min-height:44px;border-radius:16px;padding:8px 14px;font-weight:800;font-size:clamp(15px,2.4vw,18px);background:rgba(255,201,40,.25);color:var(--ink);display:flex;align-items:center;gap:8px}
.g-riddles .rd-hint.off{visibility:hidden}
.g-riddles .rd-opts{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.g-riddles .rd-opt{min-height:140px;border:0;border-radius:22px;background:var(--paper);color:var(--ink);box-shadow:var(--sh);border-bottom:5px solid rgba(138,99,255,.35);font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px;transition:transform .12s,background .2s;touch-action:manipulation}
.g-riddles .rd-opt:hover{transform:translateY(-3px)}
.g-riddles .rd-opt:active{transform:scale(.96)}
.g-riddles .rd-pic{font-size:64px;line-height:1;height:88px;display:flex;align-items:center;justify-content:center}
.g-riddles .rd-pic img{width:88px;height:88px;object-fit:contain;display:block;pointer-events:none}
.g-riddles .rd-lab{font-weight:900;font-size:clamp(17px,2.6vw,20px)}
.g-riddles .rd-opt.word{min-height:84px}
.g-riddles .rd-opt.word .rd-lab{font-size:clamp(22px,4vw,30px);letter-spacing:1px}
.g-riddles .rd-opt.no{opacity:.4;pointer-events:none;filter:grayscale(.7)}
.g-riddles .rd-opt.yes{background:var(--good);color:#fff;animation:rd-jump .6s ease-out}
.g-riddles .rd-opt.lock{pointer-events:none}
.g-riddles .rd-board{width:100%;max-width:560px;container-type:inline-size;background:var(--paper);color:var(--ink);border-radius:26px;box-shadow:var(--sh);padding:14px 10px 12px}
.g-riddles .rd-bt{text-align:center;font-weight:900;font-size:clamp(14px,2.4vw,17px);margin:0 0 8px;opacity:.75}
.g-riddles .rd-grid{--cs:min(46px,calc((100cqw - 56px) / 10 - 3px));--g:3px;display:flex;flex-direction:column;gap:var(--g);align-items:center}
.g-riddles .rd-row{display:flex;gap:var(--g);align-items:center;width:calc(var(--cs) * 10 + var(--g) * 9 + 28px + var(--g))}
.g-riddles .rd-num{flex:0 0 28px;width:28px;height:28px;border-radius:50%;background:rgba(138,99,255,.18);color:var(--ink);font-weight:900;font-size:15px;display:grid;place-items:center}
.g-riddles .rd-row.cur .rd-num{background:#8a63ff;color:#fff;animation:rd-pulse 1s ease-in-out infinite alternate}
.g-riddles .rd-row.done .rd-num{background:var(--good);color:#fff}
.g-riddles .rd-c{flex:0 0 var(--cs);width:var(--cs);height:var(--cs);border-radius:calc(var(--cs) * .2);display:grid;place-items:center;font-weight:900;font-size:calc(var(--cs) * .6);line-height:1;color:var(--ink)}
.g-riddles .rd-c.w{background:rgba(138,99,255,.12);box-shadow:inset 0 0 0 2px rgba(138,99,255,.35)}
.g-riddles .rd-c.w.k{background:rgba(255,201,40,.4);box-shadow:inset 0 0 0 2px var(--sun)}
.g-riddles .rd-row.cur .rd-c.w{box-shadow:inset 0 0 0 2px #8a63ff}
.g-riddles .rd-row.cur .rd-c.w.k{box-shadow:inset 0 0 0 3px #8a63ff}
.g-riddles .rd-c.on{background:#fff;color:#3b2a8a;animation:rd-letter .55s cubic-bezier(.2,1.5,.4,1) both;animation-delay:var(--d,0s)}
.g-riddles .rd-c.on.k{background:var(--sun);color:#3a2a00}
.g-riddles .rd-c.hint{color:rgba(138,99,255,.55);animation:rd-hint .5s ease-out}
.g-riddles .rd-row.focus .rd-c.w{animation:rd-pulse 1s ease-in-out infinite alternate}
.g-riddles .rd-row.focus .rd-c.w{background:var(--sun);color:#3a2a00}
.g-riddles .rd-key{display:flex;gap:4px;justify-content:center;align-items:center;margin-top:10px;flex-wrap:nowrap}
.g-riddles .rd-key b{width:min(40px,calc((100cqw - 20px) / 7 - 4px));height:min(40px,calc((100cqw - 20px) / 7 - 4px));border-radius:10px;background:rgba(255,201,40,.3);box-shadow:inset 0 0 0 2px var(--sun);display:grid;place-items:center;font-size:min(24px,calc((100cqw - 20px) / 7 * .6));font-weight:900;color:var(--ink)}
.g-riddles .rd-key b.on{background:var(--sun);color:#3a2a00;animation:rd-letter .55s cubic-bezier(.2,1.5,.4,1) both}
.g-riddles .rd-key.win b{animation:rd-bounce .7s ease-in-out infinite alternate;animation-delay:calc(var(--i) * .08s)}
.g-riddles .rd-banner{text-align:center;font-weight:900;font-size:clamp(20px,4vw,30px);color:#8a63ff;margin-top:8px;animation:rd-in .5s cubic-bezier(.2,1.4,.4,1)}
.g-riddles .rd-row.pick .rd-c.on{background:var(--good);color:#fff}
@keyframes rd-in{from{transform:scale(.85) translateY(10px);opacity:0}to{transform:none;opacity:1}}
@keyframes rd-jump{0%{transform:translateY(0)}35%{transform:translateY(-14px) scale(1.06)}70%{transform:translateY(0) scale(.97)}100%{transform:none}}
@keyframes rd-letter{0%{transform:translateY(-60px) scale(2.2) rotate(-20deg);opacity:0}60%{transform:translateY(0) scale(.85);opacity:1}100%{transform:none;opacity:1}}
@keyframes rd-hint{from{transform:scale(1.5);opacity:0}to{transform:none;opacity:1}}
@keyframes rd-pulse{from{transform:scale(1)}to{transform:scale(1.07)}}
@keyframes rd-bounce{from{transform:translateY(0)}to{transform:translateY(-8px)}}
@media (prefers-reduced-motion:reduce){.g-riddles *{animation:none!important}}
`;

  // key = индекс буквы ключевого слова ЧИСТОТА в слове
  const ITEMS = [
    { word: 'РАСЧЁСКА', key: 3, lines: ['Как ты выглядишь красиво,', 'Симпатично, очень мило,', 'Аккуратная причёска –', 'Помогла тебе …'],
      pic: { img: 'comb', t: 'расчёска' }, bad: [{ img: 'mirror', t: 'зеркало' }, { e: '✂️', t: 'ножницы' }, { e: '🧢', t: 'кепка' }] },
    { word: 'ГИГИЕНА', key: 3, lines: ['Наука эта непроста –', 'Мыть уши дочиста.', 'Её соблюдают Мунира и Гена', 'И называем её …'],
      pic: { e: '🧼✨', t: 'гигиена' }, bad: [{ e: '🔢', t: 'математика' }, { e: '🎵', t: 'музыка' }, { e: '🌍', t: 'география' }] },
    { word: 'ВОЛОСЫ', key: 4, lines: ['Не сеют, не сажают,', 'А сами вырастают.'],
      pic: { e: '💇‍♀️', t: 'волосы' }, bad: [{ e: '💅', t: 'ногти' }, { e: '🦷', t: 'зубы' }, { e: '👂', t: 'уши' }] },
    { word: 'ПОЛОТЕНЦЕ', key: 4, lines: ['Лицо и руки очень быстро', 'Вытрет насухо и чисто.', 'После душа наше тело', 'Высушит легко, умело.', 'Для взрослого и для младенца', 'Очень нужно …'],
      pic: { img: 'towel', t: 'полотенце' }, bad: [{ e: '🥄', t: 'ложка' }, { e: '☂️', t: 'зонт' }, { img: 'slippers', t: 'тапочки' }] },
    { word: 'МЫЛО', key: 3, lines: ['С улицы, придя домой,', 'Тщательно ты руки мой.', 'Чтоб на коже чисто было,', 'Не забудь взять в руки …'],
      pic: { img: 'soap', t: 'мыло' }, bad: [{ e: '🧸', t: 'игрушка' }, { img: 'paste', t: 'зубная паста' }, { e: '🍬', t: 'конфета' }] },
    { word: 'ЩЁТКА', key: 2, lines: ['Костяная спинка,', 'Жёсткая щетинка.', 'С мятной пастой дружит,', 'Нам усердно служит.'],
      pic: { img: 'toothbrush', t: 'щётка' }, bad: [{ e: '🔨', t: 'молоток' }, { e: '🎈', t: 'шарик' }, { e: '🍪', t: 'печенье' }] },
    { word: 'ШАМПУНЬ', key: 1, lines: ['Чтобы волосы блестели', 'И красивый вид имели,', 'Чтоб сверкали чистотой,', 'Голову ты им помой.'],
      pic: { img: 'shampoo', t: 'шампунь' }, bad: [{ e: '🥛', t: 'молоко' }, { img: 'deodorant', t: 'дезодорант' }, { e: '🍫', t: 'шоколад' }] }
  ];
  const KEYWORD = 'ЧИСТОТА';
  const KEYCOL = Math.max(...ITEMS.map(i => i.key));
  const COLS = Math.max(...ITEMS.map(i => KEYCOL - i.key + i.word.length));

  HG.register({
    id: 'riddles', title: 'Загадки-кроссворд', emoji: '🧩', color: '#8a63ff', lesson: 15,
    desc: 'Отгадай загадки о чистоте и заполни кроссворд',
    start(stage, api) {
      api.css('riddles', CSS);
      let dead = false, mistakes = 0, idx = 0, busy = false, hints = 0, solved = 0;
      const timers = [];
      const later = (fn, ms) => { const t = setTimeout(() => { if (!dead) fn(); }, ms); timers.push(t); };

      const root = api.el('div', 'rd-root');
      const left = api.el('div', 'rd-left'), right = api.el('div', 'rd-right');
      const card = api.el('div', 'rd-card'), hint = api.el('div', 'rd-hint off'), opts = api.el('div', 'rd-opts');
      left.append(card, hint, opts);
      const board = api.el('div', 'rd-board');
      board.innerHTML = '<p class="rd-bt">Кроссворд: ключевое слово – в жёлтом столбике</p>';
      const grid = api.el('div', 'rd-grid');
      const rows = ITEMS.map((it, i) => {
        const row = api.el('div', 'rd-row'), cells = [];
        row.appendChild(api.el('span', 'rd-num', String(i + 1)));
        const off = KEYCOL - it.key;
        for (let c = 0; c < COLS; c++) {
          const li = c - off, isWord = li >= 0 && li < it.word.length;
          const cell = api.el('span', 'rd-c' + (isWord ? ' w' : '') + (c === KEYCOL ? ' k' : ''));
          if (isWord) cells[li] = cell;
          row.appendChild(cell);
        }
        grid.appendChild(row);
        return { row, cells };
      });
      const keyRow = api.el('div', 'rd-key');
      const keyBoxes = [...KEYWORD].map(() => { const b = api.el('b', '', '?'); keyRow.appendChild(b); return b; });
      board.append(grid, keyRow);
      right.appendChild(board);
      root.append(left, right);
      stage.appendChild(root);

      const total = ITEMS.length + 1;
      api.setTask('Прочитай загадку и выбери отгадку');
      api.setProgress(0, total);

      function fillWord(i, delayStep = .07) {
        const it = ITEMS[i], r = rows[i];
        [...it.word].forEach((ch, k) => {
          const c = r.cells[k];
          c.textContent = ch; c.classList.remove('hint');
          c.classList.add('on'); c.style.setProperty('--d', (k * delayStep) + 's');
          later(() => api.sound('pop'), k * delayStep * 1000);
        });
        r.row.classList.remove('cur'); r.row.classList.add('done');
        const kb = keyBoxes[i]; later(() => { kb.textContent = KEYWORD[i]; kb.classList.add('on'); }, it.word.length * delayStep * 1000 + 100);
      }

      function picHtml(p) { return p.img ? `<img src="img/it_${p.img}.webp" alt="" draggable="false">` : p.e; }

      function showRiddle() {
        busy = false; hints = 0;
        const it = ITEMS[idx];
        rows.forEach((r, i) => r.row.classList.toggle('cur', i === idx));
        card.className = 'rd-card'; void card.offsetWidth; card.classList.add('in');
        card.innerHTML = `<span class="rd-badge">${idx + 1}</span><div class="rd-text">${it.lines.map(l => l.replace(/…/, '<i>…</i>')).join('<br>')}</div>`;
        hint.className = 'rd-hint'; hint.innerHTML = `💡 Отгадка – слово из ${it.word.length} букв`;
        api.setTask(`Загадка ${idx + 1} из ${ITEMS.length}: выбери отгадку`);
        const list = api.shuffle([{ ...it.pic, ok: true }, ...it.bad.map(b => ({ ...b }))]);
        opts.innerHTML = '';
        list.forEach(o => {
          const b = api.el('button', 'rd-opt');
          b.type = 'button';
          b.innerHTML = `<span class="rd-pic">${picHtml(o)}</span><span class="rd-lab">${o.t}</span>`;
          b.onclick = () => choose(b, o.ok);
          opts.appendChild(b);
        });
      }

      function choose(btn, ok) {
        if (busy) return;
        api.sound('click');
        if (ok) {
          busy = true;
          btn.classList.add('yes'); opts.querySelectorAll('.rd-opt').forEach(b => b.classList.add('lock'));
          api.good(); solved++;
          const it = ITEMS[idx];
          hint.className = 'rd-hint'; hint.innerHTML = `🎉 Это «${it.word}»! Буквы встали в кроссворд`;
          fillWord(idx);
          api.setProgress(solved, total);
          const delay = it.word.length * 70 + 900;
          later(() => { idx++; idx < ITEMS.length ? showRiddle() : finale(); }, delay);
        } else {
          mistakes++;
          btn.classList.add('no', 'hg-shake'); api.bad();
          const it = ITEMS[idx], r = rows[idx];
          hints = Math.min(hints + 1, it.word.length - 1);
          for (let k = 0; k < hints; k++) { const c = r.cells[k]; if (!c.classList.contains('hint')) { c.textContent = it.word[k]; c.classList.add('hint'); } }
          const shown = it.word.slice(0, hints);
          hint.className = 'rd-hint';
          hint.innerHTML = `🤔 Подсказка: слово начинается на «${shown}» – ${it.word.length} букв`;
        }
      }

      function finale() {
        busy = false;
        rows.forEach(r => r.row.classList.remove('cur'));
        keyRow.classList.add('win');
        api.sound('sparkle');
        grid.querySelectorAll('.rd-c.k.on').forEach(c => c.style.animationDelay = '0s');
        const ban = api.el('div', 'rd-banner', '🌟 Ключевое слово: ЧИСТОТА! 🌟');
        board.appendChild(ban);
        card.className = 'rd-card'; void card.offsetWidth; card.classList.add('in');
        card.innerHTML = '<span class="rd-badge">?</span><div class="rd-text">Подбери близкое по значению слово к слову <i>ЧИСТОТА</i></div>';
        hint.className = 'rd-hint'; hint.innerHTML = '💡 Подсказка: посмотри на слова в кроссворде';
        api.setTask('Подбери близкое по значению слово к слову ЧИСТОТА');
        const list = api.shuffle([{ w: 'ГИГИЕНА', ok: true }, { w: 'ГРЯЗЬ' }, { w: 'ПЫЛЬ' }]);
        opts.innerHTML = '';
        list.forEach(o => {
          const b = api.el('button', 'rd-opt word'); b.type = 'button';
          b.innerHTML = `<span class="rd-lab">${o.w}</span>`;
          b.onclick = () => {
            if (busy) return;
            api.sound('click');
            if (o.ok) {
              busy = true; b.classList.add('yes'); opts.querySelectorAll('.rd-opt').forEach(x => x.classList.add('lock'));
              api.good('Гигиена – это чистота!'); api.setProgress(total, total);
              rows[1].row.classList.add('pick');
              rows[1].cells.forEach((c, k) => { c.style.setProperty('--d', k * .05 + 's'); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; });
              hint.className = 'rd-hint'; hint.innerHTML = '🎉 ГИГИЕНА – номер 2 в кроссворде!';
              later(() => api.win(mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1, 'Чистота – это гигиена: мойся, чисти зубы и расчёсывайся!'), 1500);
            } else {
              mistakes++; b.classList.add('no', 'hg-shake'); api.bad();
              hint.className = 'rd-hint'; hint.innerHTML = o.w === 'ГРЯЗЬ' ? '🤔 Грязь – наоборот, это не чистота!' : '🤔 Пыль – это не чистота. Ищи слово из кроссворда!';
            }
          };
          opts.appendChild(b);
        });
      }

      showRiddle();
      return () => { dead = true; timers.forEach(clearTimeout); };
    }
  });
})();
