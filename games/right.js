HG.register({
  id: 'right', title: 'Кто поступает правильно?', emoji: '✅', color: '#22b35e', lesson: 14,
  desc: 'Выбери, кто из детей заботится о здоровье',
  start(stage, api) {
    api.css('right', `
.g-right{display:flex;flex-direction:column;gap:14px;padding:8px 0;align-items:center;user-select:none}
.g-right .r-round{font-weight:900;font-size:18px;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25);text-align:center}
.g-right .r-wrap{width:min(420px,100%);display:flex;flex-direction:column;align-items:center;gap:8px}
.g-right .r-scene{position:relative;width:100%;aspect-ratio:1/1;border-radius:var(--r);box-shadow:var(--sh);overflow:hidden;border:5px solid #fff;background:var(--paper);animation:rIn .45s cubic-bezier(.2,1.5,.4,1)}
.g-right .r-img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.g-right .r-stamp{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(110px,30vw,190px);opacity:0;transform:scale(2.2) rotate(-12deg);pointer-events:none;text-shadow:0 6px 18px rgba(0,0,0,.35)}
.g-right .r-stamp.on{opacity:.92;transform:scale(1) rotate(-8deg);transition:transform .3s cubic-bezier(.2,1.6,.4,1),opacity .2s}
.g-right .r-cap{text-align:center;font-weight:900;font-size:clamp(20px,3.6vw,28px);color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.3)}
.g-right .r-btns{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(560px,94vw)}
.g-right .r-btn{min-height:76px;border:0;border-radius:var(--r);box-shadow:var(--sh);font:inherit;font-weight:900;font-size:clamp(20px,4vw,30px);color:#fff;cursor:pointer;transition:transform .12s}
.g-right .r-btn:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.14)}
.g-right .r-yes{background:linear-gradient(180deg,#43d17a,#2a9f55)}
.g-right .r-no{background:linear-gradient(180deg,#ff6b6f,#d93a40)}
.g-right .r-btn[disabled]{cursor:default;opacity:.55}
.g-right .r-btn.pick{opacity:1;outline:6px solid var(--sun)}
.g-right .r-why{min-height:34px;font-size:clamp(18px,2.8vw,24px);font-weight:900;text-align:center;color:#fff;border-radius:99px;padding:6px 18px;opacity:0;transition:opacity .2s;max-width:94%}
.g-right .r-why.on{opacity:1}
.g-right .r-why.bad{background:var(--bad)}
.g-right .r-why.ok{background:var(--good)}
.g-right .r-next{min-height:64px;padding:0 30px;border:0;border-radius:99px;background:var(--sun);color:#3b2a00;font:inherit;font-weight:900;font-size:24px;box-shadow:var(--sh);cursor:pointer}
.g-right .r-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:min(900px,96vw)}
.g-right .r-tile{position:relative;min-height:150px;padding:10px 6px;text-align:center;cursor:pointer;border:5px solid transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font:inherit;color:var(--ink);transition:transform .12s}
.g-right .r-tile .em{font-size:clamp(46px,8vw,66px);line-height:1}
.g-right .r-tile b{font-size:clamp(15px,2.2vw,20px);font-weight:900}
.g-right .r-tile.sel{border-color:var(--sun);transform:scale(1.05);background:#fff3c4;color:#3b2a00}
.g-right .r-tile .mark{position:absolute;top:4px;right:6px;font-size:26px}
.g-right .r-tile.right{border-color:var(--good)}
.g-right .r-tile.wrong{border-color:var(--bad);background:#ffe0e0;color:#5a1010}
.g-right .r-tile .note{font-size:13px;font-weight:800;line-height:1.15}
.g-right .r-go{min-height:68px;padding:0 36px;border:0;border-radius:99px;background:linear-gradient(180deg,#43d17a,#2a9f55);color:#fff;font:inherit;font-weight:900;font-size:26px;box-shadow:var(--sh);cursor:pointer}
@keyframes rIn{from{transform:scale(.7) rotate(-3deg);opacity:0}to{transform:none;opacity:1}}
@media(max-width:700px){.g-right .r-grid{grid-template-columns:repeat(2,1fr)}}
`);
    const SCENES = [
      { img: 'sweets', cap: 'Девочка ест очень много сладкого', ok: false, why: 'От сладкого болят зубы, и можно поправиться. Сладкого надо совсем чуть-чуть.' },
      { img: 'dentist', cap: 'Мальчик у зубного врача', ok: true, why: 'Зубы нужно показывать врачу, чтобы они были здоровыми.' },
      { img: 'tv', cap: 'Девочка сидит близко к телевизору', ok: false, why: 'Сидеть близко к экрану вредно для глаз. Садись подальше.' },
      { img: 'school', cap: 'Мальчик аккуратно одет и идёт в школу', ok: true, why: 'Аккуратная одежда и чистота помогают быть здоровым.' },
      { img: 'exercise', cap: 'Дети делают зарядку', ok: true, why: 'Зарядка делает тело сильным и бодрым.' },
      { img: 'reading', cap: 'Девочка читает при хорошем свете', ok: true, why: 'При хорошем свете глаза не устают.' },
      { img: 'handwash', cap: 'Мальчик моет руки перед едой', ok: true, why: 'Чистые руки не пускают микробов в живот.' },
      { img: 'nohat', cap: 'Девочка гуляет без шапки в мороз', ok: false, why: 'В мороз нужна шапка, шарф и варежки, чтобы не заболеть.' },
      { img: 'phone', cap: 'Мальчик поздно ночью играет в телефон', ok: false, why: 'Ночью надо спать. Без сна нет сил, а глаза устают от экрана.' },
      { img: 'rain', cap: 'Девочка одета по погоде', ok: true, why: 'Если одеться по погоде, не замёрзнешь и не промокнешь.' },
      { img: 'brush', cap: 'Мальчик чистит зубы', ok: true, why: 'Чистить зубы нужно утром и вечером, чтобы они не болели.' },
      { img: 'nails', cap: 'Девочка грызёт ногти', ok: false, why: 'На ногтях микробы, и грызть их вредно. Ногти надо стричь.' }
    ];
    const TILES = [
      ['🚬', 'Вредные привычки', true, 'Курение вредит лёгким и всему телу.'],
      ['🥤', 'Газированные напитки', true, 'В газировке очень много сахара.'],
      ['🍔', 'Фастфуд', true, 'Фастфуд жирный и тяжёлый для живота.'],
      ['🎮', 'Много компьютерных игр', true, 'От экрана устают глаза, а тело хочет двигаться.'],
      ['🛁', 'Купание в душе или ванной', false, 'Чистое тело — здоровое тело.'],
      ['😊', 'Хорошее настроение', false, 'Радость помогает быть здоровым.'],
      ['🥗', 'Разнообразное питание', false, 'Разная еда даёт телу все витамины.'],
      ['😴', 'Сон 9–11 часов', false, 'Во сне тело отдыхает и растёт.']
    ];
    const scenes = api.shuffle(SCENES);
    const N = scenes.length + 1;
    let idx = 0, mistakes = 0, busy = false, whyT = null, tries = 0;
    const alive = { v: true };
    const timers = [];
    const later = (fn, ms) => { const t = setTimeout(() => { if (alive.v) fn(); }, ms); timers.push(t); };

    const round = api.el('div', 'r-round', '');
    const body = api.el('div', '', '');
    body.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%';
    stage.append(round, body);

    function renderScene() {
      body.innerHTML = ''; busy = false;
      const s = scenes[idx];
      round.textContent = 'Картинка ' + (idx + 1) + ' из ' + scenes.length;
      const wrap = api.el('div', 'r-wrap');
      const sc = api.el('div', 'r-scene');
      const im = api.el('img', 'r-img'); im.src = 'img/sc_' + s.img + '.webp'; im.alt = s.cap; im.draggable = false;
      sc.appendChild(im);
      const stamp = api.el('div', 'r-stamp', '');
      sc.appendChild(stamp);
      wrap.append(sc, api.el('div', 'r-cap', s.cap));
      const btns = api.el('div', 'r-btns');
      const yes = api.el('button', 'r-btn r-yes', '✅ Правильно');
      const no = api.el('button', 'r-btn r-no', '❌ Неправильно');
      yes.type = no.type = 'button';
      btns.append(yes, no);
      const why = api.el('div', 'r-why');
      body.append(wrap, btns, why);
      const answer = (said, btn) => {
        if (busy) return; busy = true;
        yes.disabled = no.disabled = true; btn.classList.add('pick');
        if (said === s.ok) {
          api.good(s.ok ? 'Правильно!' : 'Верно, так делать нельзя!');
          why.className = 'r-why ok on'; why.textContent = s.why;
          stamp.textContent = '✅'; stamp.classList.add('on'); sc.classList.remove('hg-pop'); void sc.offsetWidth; sc.classList.add('hg-pop');
          api.setProgress(idx + 1, N);
          later(next, 1900);
        } else {
          mistakes++;
          api.bad(s.ok ? 'Так делать полезно!' : 'Так делать вредно!');
          why.className = 'r-why bad on'; why.textContent = s.why;
          stamp.textContent = '❌'; stamp.classList.add('on'); sc.classList.remove('hg-shake'); void sc.offsetWidth; sc.classList.add('hg-shake');
          api.setProgress(idx + 1, N);
          const nb = api.el('button', 'r-next', 'Дальше ➡️'); nb.type = 'button';
          nb.onclick = () => { if (alive.v) next(); };
          body.appendChild(nb);
        }
      };
      yes.onclick = () => answer(true, yes);
      no.onclick = () => answer(false, no);
    }

    function next() {
      idx++;
      if (idx >= scenes.length) renderTiles(); else renderScene();
    }

    function renderTiles() {
      body.innerHTML = ''; tries = 0;
      round.textContent = 'Задание 2';
      api.setTask('Выбери всё, что вредит здоровью, и нажми «Проверить»');
      const sel = new Set();
      const grid = api.el('div', 'r-grid');
      const why = api.el('div', 'r-why');
      const tiles = TILES.map((t, i) => {
        const b = api.el('button', 'r-tile hg-tile', `<span class="em">${t[0]}</span><b>${t[1]}</b>`);
        b.type = 'button';
        b.onclick = () => {
          if (busy) return;
          if (sel.has(i)) sel.delete(i); else sel.add(i);
          b.classList.toggle('sel', sel.has(i)); api.sound('click');
        };
        grid.appendChild(b); return b;
      });
      const go = api.el('button', 'r-go', 'Проверить ✔️'); go.type = 'button';
      body.append(grid, why, go);
      busy = false;
      go.onclick = () => {
        if (busy) return;
        if (!sel.size) { api.bad('Сначала выбери вредное'); return; }
        busy = true; tries++;
        let errs = 0;
        tiles.forEach((b, i) => {
          const harmful = TILES[i][2], picked = sel.has(i);
          b.classList.remove('sel', 'right', 'wrong');
          b.querySelectorAll('.mark,.note').forEach(n => n.remove());
          if (picked === harmful) {
            if (harmful || picked) { b.classList.add('right'); b.appendChild(api.el('span', 'mark', '✅')); }
          } else {
            errs++; b.classList.add('wrong');
            b.appendChild(api.el('span', 'mark', '❌'));
            b.appendChild(api.el('span', 'note', picked ? 'Это полезно: ' + TILES[i][3] : 'Это вредно: ' + TILES[i][3]));
          }
        });
        const finish = () => {
          const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
          api.setProgress(N, N);
          api.win(stars, mistakes === 0 ? 'Ни одной ошибки! Ты заботишься о здоровье!' : 'Молодец! Ошибок: ' + mistakes);
        };
        if (!errs) {
          api.good('Всё верно!'); why.className = 'r-why ok on'; why.textContent = 'Ты нашёл всё, что вредит здоровью!';
          go.style.display = 'none'; later(finish, 1800);
        } else {
          mistakes += errs; api.bad('Есть ошибки');
          why.className = 'r-why bad on'; why.textContent = 'Ошибок: ' + errs + '. Посмотри объяснения на плитках.';
          if (tries < 2) {
            go.textContent = 'Ещё раз 🔄'; go.onclick = () => renderTilesRetry();
            busy = false;
          } else { go.style.display = 'none'; later(finish, 3200); }
        }
      };
      function renderTilesRetry() {
        const t = tries; renderTiles(); tries = t;
        const g = body.querySelector('.r-go'); const old = g.onclick;
        g.onclick = () => { old(); };
      }
    }

    api.setTask('Правильно или неправильно поступает ребёнок?');
    api.setProgress(0, N);
    renderScene();
    return () => { alive.v = false; timers.forEach(clearTimeout); clearTimeout(whyT); };
  }
});
