/* Викторина Доктора Витаминки: 10 вопросов из 20, три ответа с картинками и озвучкой. */
HG.register({
  id: 'quiz', title: 'Викторина Доктора Витаминки', emoji: '❓', color: '#2f9bf0',
  desc: 'Отвечай на вопросы о здоровье и собирай звёзды',
  start(stage, api) {
    api.css('quiz', `
.g-quiz{display:flex;flex-direction:column;gap:14px;align-items:stretch}
.g-quiz .qz-dots{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.g-quiz .qz-dots i{width:clamp(20px,4vw,30px);height:clamp(20px,4vw,30px);border-radius:50%;background:rgba(255,255,255,.55);border:3px solid rgba(255,255,255,.9);transition:background .3s,transform .3s}
.g-quiz .qz-dots i.now{background:var(--sun);transform:scale(1.25)}
.g-quiz .qz-dots i.ok{background:var(--good);border-color:#fff}
.g-quiz .qz-dots i.no{background:var(--bad);border-color:#fff}
.g-quiz .qz-card{padding:clamp(14px,3vw,28px);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}
.g-quiz .qz-pic{font-size:clamp(80px,16vw,140px);line-height:1}
.g-quiz .qz-q{margin:0;font-size:clamp(24px,4.2vw,42px);font-weight:900;line-height:1.15}
.g-quiz .qz-ans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;width:100%;margin-top:6px}
@media (max-width:760px){.g-quiz .qz-ans{grid-template-columns:1fr}}
.g-quiz .qz-a{position:relative}
.g-quiz .qz-a>.main{width:100%;min-height:110px;display:flex;flex-direction:row;align-items:center;gap:14px;padding:14px 16px;border-radius:var(--r);background:var(--paper);color:var(--ink);border:4px solid var(--sea);box-shadow:var(--sh);text-align:left;font-size:clamp(20px,2.8vw,28px);font-weight:900;line-height:1.15;transition:transform .12s,background .2s,border-color .2s}
.g-quiz .qz-a>.main .e{font-size:clamp(44px,7vw,64px);line-height:1;flex:none}
.g-quiz .qz-a>.main:hover{transform:translateY(-3px)}
.g-quiz .qz-a.right>.main{background:var(--good);border-color:#14803f;color:#fff;animation:qzbounce .6s}
.g-quiz .qz-a.wrong>.main{background:var(--bad);border-color:#b52a2c;color:#fff;animation:shake .4s}
.g-quiz .qz-a.dim>.main{opacity:.55}
.g-quiz .qz-a.right::after{content:"✅";position:absolute;left:-6px;top:-12px;font-size:34px}
.g-quiz .qz-a.wrong::after{content:"❌";position:absolute;left:-6px;top:-12px;font-size:34px}
.g-quiz .qz-fb{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;padding:14px 18px;background:var(--paper);color:var(--ink);border-radius:var(--r);box-shadow:var(--sh);animation:pop .35s cubic-bezier(.2,1.6,.4,1)}
.g-quiz .qz-fb p{margin:0;flex:1 1 260px;font-size:clamp(19px,2.6vw,26px);font-weight:800;line-height:1.25}
@keyframes qzbounce{0%{transform:scale(1)}35%{transform:scale(1.1)}60%{transform:scale(.97)}100%{transform:scale(1)}}
`);

    // Первый ответ в каждой паре — правильный (порядок перемешивается при показе).
    const Q = [
      { e: '🧼', q: 'Когда нужно мыть руки?', a: [['🍽️', 'Перед едой'], ['🌙', 'Только ночью'], ['🙅', 'Никогда']], x: 'Руки надо мыть перед едой, после улицы и после туалета.' },
      { e: '🦷', q: 'Сколько раз в день надо чистить зубы?', a: [['2️⃣', 'Два раза в день'], ['📅', 'Раз в неделю'], ['🎂', 'Только в день рождения']], x: 'Зубы чистят два раза в день: утром и вечером.' },
      { e: '🪥', q: 'Чьей зубной щёткой надо чистить зубы?', a: [['🪥', 'Своей'], ['👨', 'Папиной'], ['👭', 'Сестрёнкиной']], x: 'У каждого должна быть своя щётка. Так микробы не передаются.' },
      { e: '🌙', q: 'Когда лучше ложиться спать?', a: [['🌆', 'Рано вечером'], ['🦉', 'Далеко за полночь'], ['🌅', 'Утром']], x: 'Ложись спать рано. Ночью тело отдыхает и растёт.' },
      { e: '😴', q: 'Сколько часов школьнику надо спать ночью?', a: [['🛏️', 'Около десяти'], ['⏰', 'Три часа'], ['🐻', 'Двадцать часов']], x: 'Детям нужно спать около десяти часов. Тогда ты бодрый и весёлый.' },
      { e: '🥗', q: 'Что полезно есть каждый день?', a: [['🥕', 'Овощи и фрукты'], ['🍬', 'Конфеты'], ['🍟', 'Чипсы']], x: 'Овощи и фрукты дают силы и витамины.' },
      { e: '🥵', q: 'Тебе хочется пить. Что лучше выпить?', a: [['💧', 'Воду'], ['🥤', 'Газировку'], ['🍭', 'Сладкий лимонад']], x: 'Лучше всего пить чистую воду. В газировке очень много сахара.' },
      { e: '🍳', q: 'Зачем нужно завтракать?', a: [['💪', 'Чтобы были силы'], ['🤷', 'Это не нужно'], ['🏫', 'Чтобы не идти в школу']], x: 'Завтрак даёт силы на всё утро.' },
      { e: '🏃', q: 'Что полезно для здоровья?', a: [['⚽', 'Спорт и прогулки'], ['🛋️', 'Весь день лежать'], ['📺', 'Мультики весь день']], x: 'Движение делает тело сильным и ловким.' },
      { e: '🌳', q: 'Где полезно гулять и играть?', a: [['🏞️', 'На свежем воздухе'], ['🚗', 'На проезжей дороге'], ['🕳️', 'В тёмном подвале']], x: 'Свежий воздух полезен. Играй во дворе или в парке, а не на дороге.' },
      { e: '🪑', q: 'Как надо сидеть за партой?', a: [['🧍', 'Спина прямая'], ['🐢', 'Сильно сгорбившись'], ['😪', 'Лёжа на парте']], x: 'Сиди прямо. Так спина растёт ровной и ты меньше устаёшь.' },
      { e: '🎒', q: 'Как лучше носить рюкзак?', a: [['🎒', 'На двух плечах'], ['🙋', 'На одном плече'], ['🧳', 'Тащить по полу']], x: 'Рюкзак носят на двух лямках. Тогда спина не кривится.' },
      { e: '📺', q: 'Как смотреть на экран, чтобы глаза не устали?', a: [['📏', 'Подальше и с отдыхом'], ['🔍', 'Совсем близко'], ['🌑', 'В полной темноте']], x: 'Не садись близко к экрану и делай перерывы. Глазам нужен отдых.' },
      { e: '📖', q: 'При каком свете надо читать книгу?', a: [['💡', 'При хорошем свете'], ['🌑', 'В темноте'], ['🛏️', 'Под одеялом']], x: 'Читай при хорошем свете. В темноте глаза быстро устают.' },
      { e: '🌧️', q: 'На улице холодно и дождь. Как одеться?', a: [['🧥', 'Тёплая куртка и сапоги'], ['🩳', 'Шорты и майка'], ['🩴', 'Шлёпанцы']], x: 'Одевайся по погоде. Так ты не замёрзнешь и не заболеешь.' },
      { e: '🤧', q: 'Тебе нужно кашлянуть. Что делать?', a: [['💪', 'Прикрыть рот локтем'], ['😮', 'Кашлять в открытую'], ['🗣️', 'Кашлять на друга']], x: 'Кашляй в локоть. Так микробы не разлетаются.' },
      { e: '🩹', q: 'Ты порезал палец. Что делать?', a: [['🧑‍🏫', 'Сказать взрослому'], ['🤫', 'Никому не говорить'], ['🙈', 'Спрятаться']], x: 'Скажи взрослому. Он поможет обработать ранку и наклеит пластырь.' },
      { e: '🍊', q: 'Где много витаминов?', a: [['🥝', 'В овощах и фруктах'], ['🍭', 'В леденцах'], ['🍫', 'В шоколадках']], x: 'Витамины живут в овощах и фруктах. Они помогают расти и не болеть.' },
      { e: '🍎', q: 'Что надо сделать с яблоком перед едой?', a: [['🚿', 'Вымыть'], ['🕳️', 'Уронить на пол'], ['🙅', 'Ничего не делать']], x: 'Фрукты и овощи моют перед едой. На них могут быть микробы.' },
      { e: '☀️', q: 'На улице жарко и солнце. Что надеть на голову?', a: [['🧢', 'Панаму или кепку'], ['🧣', 'Шарф'], ['🎿', 'Лыжную шапку']], x: 'Панама защищает голову от солнца и жары.' },
      { e: '🍭', q: 'Что вредно для зубов?', a: [['🍬', 'Много сладкого'], ['🥛', 'Молоко'], ['🥕', 'Морковка']], x: 'От сладкого появляются дырочки в зубах. Сладости ешь редко.' }
    ];

    const TOTAL = 10;
    const round = api.shuffle(Q).slice(0, TOTAL);
    let n = 0, score = 0, locked = false, dead = false;
    const marks = [];

    stage.innerHTML = '';
    const dots = api.el('div', 'qz-dots');
    for (let k = 0; k < TOTAL; k++) dots.appendChild(api.el('i'));
    const card = api.el('div', 'qz-card hg-tile');
    const fb = api.el('div', 'qz-fbwrap');
    stage.append(dots, card, fb);

    function paintDots() {
      [...dots.children].forEach((d, k) => { d.className = marks[k] === true ? 'ok' : marks[k] === false ? 'no' : k === n ? 'now' : ''; });
    }

    function show() {
      const q = round[n];
      locked = false; fb.innerHTML = '';
      api.setProgress(n, TOTAL);
      api.setTask('Вопрос ' + (n + 1) + ' из ' + TOTAL, false);
      paintDots();
      const opts = api.shuffle(q.a.map((a, k) => ({ e: a[0], t: a[1], ok: k === 0 })));
      card.innerHTML = '';
      card.classList.remove('hg-pop'); void card.offsetWidth; card.classList.add('hg-pop');
      card.append(
        api.el('div', 'qz-pic', q.e),
        api.el('h2', 'qz-q', q.q)
      );
      const grid = api.el('div', 'qz-ans');
      opts.forEach(o => {
        const wrap = api.el('div', 'qz-a');
        const main = api.el('button', 'main', '<span class="e">' + o.e + '</span><span>' + o.t + '</span>');
        main.onclick = () => answer(o, wrap, grid, opts);
        o.node = wrap;
        wrap.append(main);
        grid.appendChild(wrap);
      });
      card.appendChild(grid);
    }

    function answer(o, wrap, grid, opts) {
      if (locked || dead) return;
      locked = true;
      const q = round[n];
      marks[n] = o.ok;
      if (o.ok) { score++; wrap.classList.add('right'); api.good(); }
      else {
        wrap.classList.add('wrong'); api.bad('Не совсем…');
        opts.find(x => x.ok).node.classList.add('right');
      }
      opts.forEach(x => { if (x !== o && !x.ok) x.node.classList.add('dim'); });
      paintDots();
      const last = n === TOTAL - 1;
      fb.innerHTML = '';
      const box = api.el('div', 'qz-fb');
      box.append(api.el('p', '', (o.ok ? '🌟 ' : '💡 ') + q.x));
      const next = api.el('button', 'btn', last ? 'Результат 🏆' : 'Дальше ➜');
      next.onclick = () => {
        if (dead) return;
        api.sound('click');
        if (last) finish(); else { n++; show(); }
      };
      box.appendChild(next);
      fb.appendChild(box);
      box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    function finish() {
      api.setProgress(TOTAL, TOTAL);
      paintDots();
      const stars = score >= 9 ? 3 : score >= 6 ? 2 : 1;
      api.win(stars, 'Правильных ответов: ' + score + ' из ' + TOTAL + '.');
    }

    show();
    return () => { dead = true; };
  }
});
