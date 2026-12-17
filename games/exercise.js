/* Весёлая зарядка: мальчик (иллюстрации-кадры, два кадра на упражнение) показывает 6 упражнений. */
HG.register({
  id: 'exercise', title: 'Весёлая зарядка', emoji: '🤸', color: '#ffc928',
  desc: 'Повторяй движения вместе с классом!',
  start(stage, api) {
    api.css('exercise', `
.g-exercise .ex-wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:18px;width:100%;align-items:stretch}
@media (max-width:820px){.g-exercise .ex-wrap{grid-template-columns:1fr}}
.g-exercise .ex-kidcard{background:linear-gradient(#bfe6ff,#f0faff);border-radius:var(--r);box-shadow:var(--sh);padding:6px;display:grid;place-items:center;overflow:hidden;min-height:320px}
.g-exercise .ex-svg{width:100%}
.g-exercise .ex-panel{padding:clamp(14px,3vw,26px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}
.g-exercise .ex-dots{display:flex;gap:8px}
.g-exercise .ex-dots i{width:20px;height:20px;border-radius:50%;background:var(--soft);opacity:.35}
.g-exercise .ex-dots i.done{background:var(--good);opacity:1}
.g-exercise .ex-dots i.now{background:var(--sun);opacity:1;transform:scale(1.35);box-shadow:0 0 0 3px var(--ink)}
.g-exercise .ex-name{margin:0;font-size:clamp(28px,5vw,50px);font-weight:900;line-height:1.05}
.g-exercise .ex-hint{margin:0;font-size:clamp(18px,2.6vw,26px);color:var(--soft);font-weight:800}
.g-exercise .ex-big{margin:0;font-size:clamp(26px,4.4vw,44px);font-weight:900;line-height:1.15}
.g-exercise .ex-ring{position:relative;width:clamp(150px,22vw,210px);aspect-ratio:1}
.g-exercise .ex-ring svg{width:100%;height:100%;display:block}
.g-exercise .ex-ring circle{fill:none;stroke-width:14;stroke-linecap:round}
.g-exercise .ex-ring .bg{stroke:var(--soft);opacity:.25}
.g-exercise .ex-ring .fg{stroke:var(--orange);transform:rotate(-90deg);transform-box:view-box;transform-origin:70px 70px;stroke-dasharray:377;stroke-dashoffset:0}
.g-exercise .ex-ring.rest .fg{stroke:var(--good)}
.g-exercise .ex-num{position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(56px,10vw,86px);font-weight:900;line-height:1}
.g-exercise .ex-state{font-size:clamp(20px,2.8vw,28px);font-weight:900;min-height:1.3em}
.g-exercise .ex-btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.g-exercise .ex-btns .btn{min-height:64px;font-size:clamp(18px,2.4vw,24px)}
.g-exercise .ex-start{font-size:clamp(26px,4vw,38px)!important;min-height:84px!important;padding:16px 40px!important}
.g-exercise .ex-fact{background:var(--sun);color:#3a2a00;border-radius:var(--r);padding:14px 18px;font-size:clamp(19px,2.6vw,26px);font-weight:900}

/* ---------- мальчик (кадры-иллюстрации) ---------- */
.g-exercise .sp{position:relative;width:100%;height:clamp(300px,58vh,520px);--d:.8s}
.g-exercise .sp .shd{position:absolute;left:50%;bottom:0;width:46%;height:5%;margin-left:-23%;border-radius:50%;background:rgba(0,0,0,.18);animation:shd var(--d) ease-in-out infinite}
.g-exercise .sp .hop{position:absolute;inset:0;bottom:1.5%}
.g-exercise .sp.hopping .hop{animation:hop var(--d) cubic-bezier(.3,0,.4,1) infinite}
.g-exercise .sp .beat{position:absolute;inset:0;transform-origin:50% 100%;animation:beat calc(var(--d) / 2) ease-out infinite}
.g-exercise .sp.bob .beat{animation:bob2 1.6s ease-in-out infinite}
.g-exercise .sp img{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:auto;max-width:96%;object-fit:contain;object-position:bottom;user-select:none;-webkit-user-drag:none;pointer-events:none}
.g-exercise .sp img.fa{animation:fa var(--d) steps(1,end) infinite}
.g-exercise .sp img.fb{animation:fb var(--d) steps(1,end) infinite}
.g-exercise .sp.paused *{animation-play-state:paused!important}
@keyframes fa{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
@keyframes fb{0%{opacity:0}50%{opacity:1}100%{opacity:0}}
@keyframes beat{0%{transform:scale(1.05,.95)}60%{transform:scale(.99,1.02)}100%{transform:scale(1)}}
@keyframes bob2{50%{transform:translateY(-8px) scale(1.01,1.015)}}
@keyframes hop{0%{transform:translateY(-12%)}48%{transform:translateY(-12%)}50%{transform:translateY(0)}100%{transform:translateY(0)}}
@keyframes shd{0%,48%{transform:scale(.65);opacity:.6}50%,100%{transform:scale(1);opacity:1}}
`);

    const WORK = 10000, LEAD = 3000, REST = 2500, C = 377;
    const EX = [
      { key: 'stretch', emoji: '🙆', name: 'Потянись вверх', hint: 'Встань на носочки и достань до потолка', say: 'Потянись вверх! Встань на носочки.' },
      { key: 'bend', emoji: '🤸', name: 'Наклоны в стороны', hint: 'Руки вверх, наклоняйся влево и вправо', say: 'Наклоны в стороны! Руки вверх.' },
      { key: 'squat', emoji: '🏋️', name: 'Приседания', hint: 'Спинка прямая, руки в стороны', say: 'Приседай! Спинка прямая.' },
      { key: 'jump', emoji: '🦘', name: 'Прыжки на месте', hint: 'Руки вверх, ноги врозь', say: 'Прыгай на месте!' },
      { key: 'mill', emoji: '🌬️', name: 'Махи руками', hint: 'Крути руками, как мельница', say: 'Крути руками, как мельница!' },
      { key: 'steps', emoji: '🚶', name: 'Шаги на месте', hint: 'Поднимай колени выше', say: 'Шагай на месте!' }
    ];

    /* кадры: [A, B, период, прыжок]; h — высота файла в пикселях, чтобы масштаб был общим */
    const H = { up: 421, stand: 424, bendR: 406, bendL: 409, squat: 325, rise: 421, star: 430, land: 418, millA: 443, millB: 420, marchL: 419, marchR: 418 };
    const MAXH = 450;
    const FR = {
      idle: ['stand', 'up', 1.6, 0, 1], cheer: ['up', 'star', .6, 1, 0],
      stretch: ['stand', 'up', 1.4, 0, 0], bend: ['bendR', 'bendL', 1.4, 0, 0], squat: ['rise', 'squat', 1.6, 0, 0],
      jump: ['star', 'land', .8, 1, 0], mill: ['millA', 'millB', .7, 0, 0], steps: ['marchL', 'marchR', .7, 0, 0]
    };
    Object.keys(H).forEach(k => { const im = new Image(); im.src = 'img/ex_' + k + '.webp'; });
    function kidHTML(key) {
      const f = FR[key], img = (n, c) => `<img class="${c}" alt="" draggable="false" src="img/ex_${n}.webp" style="height:${(H[n] / MAXH * 100).toFixed(1)}%">`;
      return `<div class="sp ${f[3] ? 'hopping' : ''} ${f[4] ? 'bob' : ''}" style="--d:${f[2]}s" role="img" aria-label="Мальчик делает зарядку"><div class="shd"></div><div class="hop"><div class="beat">${img(f[0], 'fa')}${img(f[1], 'fb')}</div></div></div>`;
    }

    stage.innerHTML = '';
    const wrap = api.el('div', 'ex-wrap');
    const kidBox = api.el('div', 'ex-svg');
    const kidCard = api.el('div', 'ex-kidcard');
    kidCard.appendChild(kidBox);
    const panel = api.el('div', 'ex-panel hg-tile');
    wrap.append(kidCard, panel);
    stage.appendChild(wrap);

    let idx = -1, phase = 'intro', left = 0, total = 0, running = false, last = performance.now(), lastSec = -1, dead = false, finished = false;
    let numEl, ringEl, ringFg, stateEl, pauseBtn;

    function setKid(cls) {
      kidBox.innerHTML = kidHTML(cls);
    }

    function intro() {
      phase = 'intro'; running = false; idx = -1;
      api.setProgress(0, EX.length);
      api.setTask('Встаньте рядом с партой! Готовы?', false);
      setKid('idle');
      panel.innerHTML = '';
      const t = api.el('h2', 'ex-big', '🧍 Встаньте рядом с партой!<br>Готовы?');
      const p = api.el('p', 'ex-hint', 'Будет 6 упражнений по 10 секунд. Повторяй за мальчиком!');
      const b = api.el('button', 'btn ex-start', 'Начать 🚀');
      b.onclick = () => { api.sound('pop'); begin(0); };
      panel.append(t, p, b);
    }

    function dotsHTML() {
      return EX.map((_, k) => '<i class="' + (k < idx ? 'done' : k === idx ? 'now' : '') + '"></i>').join('');
    }

    function begin(i) {
      idx = i; phase = 'lead'; total = left = LEAD; running = true; lastSec = -1; last = performance.now();
      const ex = EX[i];
      setKid(ex.key);
      panel.innerHTML = `<div class="ex-dots">${dotsHTML()}</div>
        <h2 class="ex-name">${ex.emoji} ${ex.name}</h2>
        <p class="ex-hint">${ex.hint}</p>
        <div class="ex-ring"><svg viewBox="0 0 140 140"><circle class="bg" cx="70" cy="70" r="60"/><circle class="fg" cx="70" cy="70" r="60"/></svg><div class="ex-num"></div></div>
        <div class="ex-state"></div>
        <div class="ex-btns"><button class="btn pause">⏸ Пауза</button><button class="btn alt skip">⏭ Пропустить</button></div>`;
      numEl = panel.querySelector('.ex-num'); ringEl = panel.querySelector('.ex-ring'); ringFg = panel.querySelector('.fg');
      stateEl = panel.querySelector('.ex-state'); pauseBtn = panel.querySelector('.pause');
      pauseBtn.onclick = togglePause;
      panel.querySelector('.skip').onclick = skip;
      api.setTask(ex.say, false);
      paint();
    }

    function startRest() {
      phase = 'rest'; total = left = REST; lastSec = -1;
      setKid('cheer');
      api.sound('ok');
      api.setTask(idx === EX.length - 1 ? 'Отлично! Ты справился!' : 'Отлично! Следующее упражнение: ' + EX[idx + 1].name, false);
      paint();
    }

    function finish() {
      if (finished) return;
      finished = true; running = false; phase = 'done';
      api.setProgress(EX.length, EX.length);
      api.setTask('Зарядка окончена!', false);
      setKid('cheer');
      panel.innerHTML = '';
      panel.append(
        api.el('h2', 'ex-big', '🎉 Зарядка окончена!'),
        api.el('div', 'ex-fact', '💡 Зарядка помогает проснуться и быть здоровым'),
        api.el('p', 'ex-hint', 'Ты бодрый и сильный!')
      );
      api.win(3, 'Зарядка окончена! Ты бодрый и сильный!');
    }

    function nextEx() { idx === EX.length - 1 ? finish() : begin(idx + 1); }

    function skip() {
      if (phase === 'intro' || phase === 'done') return;
      api.sound('click');
      nextEx();
    }

    function togglePause() {
      if (phase === 'intro' || phase === 'done') return;
      running = !running; last = performance.now();
      api.sound('click');
      kidBox.firstElementChild.classList.toggle('paused', !running);
      pauseBtn.innerHTML = running ? '⏸ Пауза' : '▶️ Продолжить';
      paint();
    }

    function paint() {
      if (!numEl) return;
      ringEl.classList.toggle('rest', phase === 'rest');
      let off = 0, num = '', st = '';
      if (phase === 'lead') { num = '👀'; st = 'Смотри и запоминай!'; }
      else if (phase === 'work') { off = C * (1 - left / total); num = Math.max(1, Math.ceil(left / 1000)); st = 'Делай вместе со мной!'; }
      else if (phase === 'rest') { num = '👏'; st = idx === EX.length - 1 ? 'Отлично! Всё готово!' : 'Отлично! Дальше: ' + EX[idx + 1].name; }
      if (!running) st = '⏸ Пауза';
      ringFg.style.strokeDashoffset = off;
      if (numEl.textContent !== String(num)) numEl.textContent = num;
      stateEl.textContent = st;
      const frac = phase === 'work' ? (total - left) / total : phase === 'rest' ? 1 : 0;
      api.setProgress(idx + frac, EX.length);
    }

    const iv = setInterval(() => {
      const now = performance.now(), dt = now - last; last = now;
      if (!running || dead) return;
      left -= dt;
      if (phase === 'work') {
        const sec = Math.ceil(left / 1000);
        if (sec !== lastSec && sec > 0) { lastSec = sec; api.sound('tick'); }
      }
      if (left <= 0) {
        if (phase === 'lead') { phase = 'work'; total = left = WORK; lastSec = -1; api.sound('pop'); api.setTask('Делаем! ' + EX[idx].name, false); }
        else if (phase === 'work') startRest();
        else if (phase === 'rest') { nextEx(); return; }
      }
      paint();
    }, 100);

    intro();
    return () => { dead = true; running = false; clearInterval(iv); };
  }
});
