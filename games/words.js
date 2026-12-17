HG.register({
  id: 'words', title: 'Вставь слово', emoji: '✏️', color: '#ff8a1f', lesson: 14,
  desc: 'Собери правильные предложения о теле человека',
  start(stage, api) {
    api.css('words', `
.g-words{display:flex;flex-direction:column;gap:14px;padding:8px 0;align-items:center;user-select:none}
.g-words .w-page{position:relative;width:min(900px,96vw);padding:14px 18px 14px 58px;border-radius:var(--r);box-shadow:var(--sh);background-color:#fffef3;color:#1d3a9e;
 background-image:repeating-linear-gradient(180deg,transparent 0,transparent 87px,#b9d6f2 87px,#b9d6f2 89px);border:3px solid #fff}
.g-words .w-page:before{content:"";position:absolute;left:40px;top:0;bottom:0;width:3px;background:#f08a8a}
.g-words .w-row{display:flex;align-items:center;gap:12px;min-height:88px;padding:4px 0}
.g-words .w-pic{flex:0 0 auto;width:clamp(48px,8vw,70px);text-align:center;font-size:clamp(34px,6vw,52px);line-height:1}
.g-words .w-txt{font-size:clamp(20px,3.3vw,30px);font-weight:800;line-height:1.5;word-spacing:2px}
.g-words .w-blank{display:inline-block;vertical-align:middle;min-width:clamp(110px,18vw,170px);min-height:64px;line-height:64px;margin:2px 4px;padding:0 10px;border:4px dashed #e08a2e;border-radius:16px;background:#fff6dc;text-align:center;cursor:pointer;transition:transform .15s,background .15s;color:#1d3a9e}
.g-words .w-blank.hg-over,.g-words .w-blank.arm{transform:scale(1.06);background:#ffe29a;border-style:solid}
.g-words .w-blank.done{border:4px solid var(--good);background:#d9f8e3;color:#146b36;cursor:default}
.g-words .w-bank{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;width:min(900px,96vw);padding:14px;border-radius:var(--r);background:rgba(255,255,255,.35);border:4px dashed rgba(255,255,255,.8);min-height:90px}
.g-words .w-chip.sel{outline:5px solid var(--sun);transform:scale(1.07)}
.g-words .w-hint{min-height:34px;font-size:clamp(18px,2.8vw,24px);font-weight:900;text-align:center;color:#fff;background:var(--bad);border-radius:99px;padding:6px 18px;opacity:0;transition:opacity .2s;max-width:94%}
.g-words .w-hint.on{opacity:1}
@media(max-width:480px){.g-words .w-page{padding-left:46px}.g-words .w-page:before{left:32px}.g-words .w-row{flex-direction:column;align-items:flex-start;gap:0}}
`);
    const CHIP_CSS = 'display:inline-block;min-height:64px;line-height:64px;padding:0 22px;border-radius:18px;background:#fff;color:#1d3a9e;font-weight:900;font-size:clamp(22px,3.6vw,30px);cursor:grab;border:3px solid #ffd27a;box-sizing:border-box;touch-action:none;transition:transform .12s';
    // [{pic, parts:[text | {a:[answers], hint}]}]
    const ROWS = [
      { pic: '🧠', parts: ['Внутри головы находится ', { a: ['мозг'], hint: 'Он внутри головы и помогает думать и запоминать.' }, ', он помогает думать и запоминать.'] },
      { pic: '🦒', parts: [{ a: ['шея'], hint: 'Это часть тела между головой и туловищем.' }, ' соединяет голову и туловище.'] },
      { pic: '💪🦵', parts: ['К туловищу прикреплены ', { a: ['руки', 'ноги'], hint: 'К туловищу прикреплены руки и ноги.' }, ' и ', { a: ['руки', 'ноги'], hint: 'К туловищу прикреплены руки и ноги.' }, '.'] },
      { pic: '🤸🌳', parts: ['Чтобы сохранить ', { a: ['здоровье'], hint: 'Что мы хотим сохранить? Это когда ты не болеешь.' }, ', нужно делать ', { a: ['зарядку'], hint: 'По утрам мы делаем физические упражнения.' }, ' и гулять на свежем ', { a: ['воздухе'], hint: 'Гулять надо на свежем...' }, '.'] },
      { pic: '👩‍⚕️', parts: ['Если вы заболели, нужно обратиться к ', { a: ['врачу'], hint: 'Кто лечит больных?' }, '.'] }
    ];
    const WORDS = ['мозг', 'шея', 'руки', 'ноги', 'здоровье', 'зарядку', 'воздухе', 'врачу', 'сердце', 'колено', 'конфеты'];
    const DIST = {
      'сердце': 'Сердце есть в теле, но оно в груди, а не здесь.',
      'колено': 'Колено — это часть ноги, а здесь нужно другое слово.',
      'конфеты': 'Конфеты не помогают здоровью.'
    };
    const blanks = [];
    const alive = { v: true };
    let mistakes = 0, filled = 0, sel = null, hintT = null;
    const TOTAL = 8;

    const page = api.el('div', 'w-page');
    ROWS.forEach(r => {
      const row = api.el('div', 'w-row');
      row.appendChild(api.el('div', 'w-pic', r.pic));
      const txt = api.el('div', 'w-txt');
      r.parts.forEach(p => {
        if (typeof p === 'string') { txt.appendChild(document.createTextNode(p)); return; }
        const b = api.el('span', 'w-blank', '');
        b.setAttribute('role', 'button'); b.tabIndex = 0;
        b.dataAns = p.a; b.dataHint = p.hint; b.done = false;
        b.addEventListener('click', () => place(b));
        b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); place(b); } });
        blanks.push(b); txt.appendChild(b);
      });
      row.appendChild(txt); page.appendChild(row);
    });
    const hint = api.el('div', 'w-hint');
    const bank = api.el('div', 'w-bank');
    stage.append(page, hint, bank);

    function showHint(t) { hint.textContent = t; hint.classList.add('on'); clearTimeout(hintT); hintT = setTimeout(() => hint.classList.remove('on'), 3200); }
    const open = () => blanks.filter(b => !b.done);
    const chipOf = w => bank.querySelector('[data-w="' + w + '"]');

    function setSel(chip) {
      if (sel) sel.classList.remove('sel');
      sel = chip; if (sel) sel.classList.add('sel');
      blanks.forEach(b => b.classList.toggle('arm', !!sel && !b.done));
    }

    function tryPut(blank, chip) {
      if (blank.done || chip.used) return false;
      const w = chip.dataset.w;
      const taken = blanks.filter(b => b.done && b.dataAns === blank.dataAns).map(b => b.textContent);
      if (blank.dataAns.includes(w) && !taken.includes(w)) {
        blank.done = true; blank.textContent = w; blank.classList.add('done'); blank.classList.remove('arm', 'hg-over');
        blank.classList.remove('hg-pop'); void blank.offsetWidth; blank.classList.add('hg-pop');
        chip.used = true; chip.dataset.locked = '1';
        setTimeout(() => { chip.style.visibility = 'hidden'; chip.style.display = 'none'; }, 0);
        setSel(null); filled++; api.setProgress(filled, TOTAL); api.good('Верно!');
        hint.classList.remove('on');
        if (filled === TOTAL) setTimeout(() => {
          if (!alive.v) return;
          const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
          api.win(stars, mistakes === 0 ? 'Все слова на местах! Ни одной ошибки!' : 'Все предложения собраны! Ошибок: ' + mistakes);
        }, 800);
        return true;
      }
      mistakes++;
      api.bad('Это слово сюда не подходит');
      showHint(DIST[w] && !blank.dataAns.includes(w) ? (DIST[w] + ' Подсказка: ' + blank.dataHint) : blank.dataHint);
      chip.classList.remove('hg-shake'); void chip.offsetWidth; chip.classList.add('hg-shake');
      blank.classList.remove('hg-shake'); void blank.offsetWidth; blank.classList.add('hg-shake');
      setSel(null);
      return false;
    }

    function place(blank) {
      if (blank.done) return;
      if (!sel) { api.sound('click'); showHint('Сначала нажми на слово внизу'); return; }
      tryPut(blank, sel);
    }

    api.shuffle(WORDS).forEach(w => {
      const chip = api.el('div', 'w-chip hg-tile', w);
      chip.style.cssText = CHIP_CSS; chip.dataset.w = w;
      bank.appendChild(chip);
      api.drag(chip, {
        targets: () => open(),
        onDrop: (b) => tryPut(b, chip),
        onTap: () => { if (chip.used) return; api.sound('click'); setSel(sel === chip ? null : chip); }
      });
    });

    api.setTask('Перетащи слово в пропуск (или нажми слово, потом пропуск)');
    api.setProgress(0, TOTAL);
    return () => { alive.v = false; clearTimeout(hintT); };
  }
});
