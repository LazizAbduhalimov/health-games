/* Игра «Как устроен человек»: уровень 1 — найди часть тела (урок 14), уровень 2 — найди орган. */
HG.register({
  id: 'body', title: 'Как устроен человек', emoji: '🫀', color: '#ff5a5f', lesson: 14,
  desc: 'Найди на человечке части тела, сердце, мозг, лёгкие и желудок',
  start(stage, api) {
    api.css('body', `
.g-body .bd-wrap{display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:"q" "fig" "panel";gap:14px;justify-items:center}
@media (min-width:760px){.g-body .bd-wrap{grid-template-columns:minmax(280px,480px) minmax(0,1fr);grid-template-areas:"fig q" "fig panel";grid-template-rows:auto 1fr;gap:18px 28px;align-items:start}}
.g-body .bd-qbig{grid-area:q;width:100%;max-width:560px;padding:14px 22px;font-size:clamp(30px,6vw,52px);font-weight:900;line-height:1.05;text-align:center}
.g-body .bd-fig{grid-area:fig;display:flex;justify-content:center;width:100%}
.g-body .bd-panel{grid-area:panel}
.g-body .bd-svg{display:block;height:auto;max-width:100%;overflow:visible;user-select:none;-webkit-user-select:none}
.g-body .bd-svg1{aspect-ratio:398/900;width:min(100%,calc(86vh*398/900))}
.g-body .bd-svg2{aspect-ratio:395/900;width:min(100%,calc(86vh*395/900))}
@media (max-width:759px){.g-body .bd-svg1{width:min(100%,calc(74vh*398/900))}.g-body .bd-svg2{width:min(100%,calc(74vh*395/900))}}
.g-body .bd-hot{fill:#fff;fill-opacity:.01;stroke:none;cursor:pointer}
.g-body .bd-hot.on{fill:#ffc928;fill-opacity:.28;stroke:#ffd84d;stroke-width:7;filter:drop-shadow(0 0 8px #ffc928) drop-shadow(0 0 16px #ffb300);animation:bdglow .6s ease 4}
.g-body .bd-hot.bad{fill:#ff4d4f;fill-opacity:.3;stroke:#ff4d4f;stroke-width:6}
@keyframes bdglow{50%{fill-opacity:.55;stroke-opacity:.9}}
.g-body .bd-panel{width:100%;max-width:560px;padding:20px 22px;display:flex;flex-direction:column;gap:14px;min-height:200px}
.g-body .bd-lvl{font-size:17px;font-weight:900;color:var(--soft)}
.g-body .bd-fact{font-size:clamp(20px,2.7vw,26px);font-weight:800;line-height:1.3;min-height:3.9em;display:flex;gap:12px;align-items:flex-start}
.g-body .bd-fact .em{font-size:54px;line-height:1;flex:none}
.g-body .bd-row{display:flex;gap:12px;flex-wrap:wrap}
`);

    /* Части тела (уровень 1). orig — шесть «классических». acc — какие зоны тоже засчитываются. */
    const PARTS = [
      { id: 'head', name: 'голова', em: '🙂', orig: 1, fact: 'В голове живёт мозг. Он думает и командует всем телом.' },
      { id: 'neck', name: 'шея', em: '🦒', orig: 1, fact: 'Шея держит голову и помогает её поворачивать.' },
      { id: 'shoulder', name: 'плечо', em: '💪', orig: 1, fact: 'Плечо — это верх руки, где она крепится к телу.' },
      { id: 'arm', name: 'рука', em: '🖐️', orig: 1, acc: ['shoulder', 'elbow', 'forearm', 'hand'], fact: 'Рука — это плечо, предплечье и кисть вместе. Руками мы берём и обнимаем!' },
      { id: 'leg', name: 'нога', em: '🦵', orig: 1, acc: ['thigh', 'knee', 'shin', 'foot'], fact: 'Нога — это бедро, голень и стопа вместе. Ногами мы ходим и прыгаем!' },
      { id: 'belly', name: 'живот', em: '🍽️', orig: 1, fact: 'В животе спрятаны желудок и кишечник. Они переваривают еду.' },
      { id: 'elbow', name: 'локоть', em: '🦾', fact: 'Локоть — это сгиб руки посередине.' },
      { id: 'knee', name: 'колено', em: '🦿', fact: 'Колено — это сгиб ноги. Оно помогает нам бегать и приседать.' },
      { id: 'hand', name: 'кисть', em: '✋', fact: 'Кисть — это ладонь с пятью пальцами.' },
      { id: 'foot', name: 'стопа', em: '🦶', fact: 'Стопа — это ступня. На ней мы стоим и ходим.' },
      { id: 'torso', name: 'туловище', em: '👕', acc: ['belly'], fact: 'Туловище — это грудь, спина и живот. К нему крепятся голова, руки и ноги.' }
    ];
    /* Названия зон, которых нет среди вопросов (для сообщения «Нет, это …»). */
    const EXTRA_NAMES = { forearm: 'предплечье', thigh: 'бедро', shin: 'голень' };
    const partName = id => (PARTS.find(p => p.id === id) || {}).name || EXTRA_NAMES[id] || 'другая часть';

    const ORGANS = [
      { id: 'brain', name: 'мозг', em: '🧠', fact: 'Мозг думает, помнит и командует всем телом. Береги голову, носи шлем!' },
      { id: 'heart', name: 'сердце', em: '❤️', fact: 'Сердце качает кровь. Оно размером с твой кулак!' },
      { id: 'lungs', name: 'лёгкие', em: '🫁', fact: 'Лёгкие помогают дышать. Их два, как два воздушных шарика.' },
      { id: 'stomach', name: 'желудок', em: '🥣', fact: 'В желудке еда превращается в кашицу. Жуй еду хорошо!' },
      { id: 'gut', name: 'кишечник', em: '🌀', fact: 'Кишечник длинный-предлинный. Он забирает из еды всё полезное.' }
    ];

    /* Картинки лежат в img/ (пути от index.html). Координаты — в пикселях картинок. */
    const hot = (kind, id, shape) => shape.replace(/^<(\w+)/, `<$1 class="bd-hot" data-k="${id}" data-kind="${kind}"`);
    /* Зоны частей тела, от нижнего слоя к верхнему: что выше — то «конкретнее» и побеждает. */
    const ZONES = [
      ['leg', '<ellipse cx="148" cy="745" rx="60" ry="165"/>'],
      ['leg', '<ellipse cx="252" cy="740" rx="60" ry="165"/>'],
      ['arm', '<ellipse cx="84" cy="406" rx="46" ry="114" transform="rotate(18 84 406)"/>'],
      ['arm', '<ellipse cx="315" cy="406" rx="46" ry="114" transform="rotate(-18 315 406)"/>'],
      ['torso', '<path d="M128 285 L272 285 L280 500 L286 592 L114 592 L120 500Z"/>'],
      ['belly', '<ellipse cx="200" cy="425" rx="74" ry="58"/>'],
      ['head', '<ellipse cx="200" cy="135" rx="130" ry="135"/>'],
      ['neck', '<ellipse cx="200" cy="283" rx="42" ry="34"/>'],
      ['shoulder', '<circle cx="112" cy="312" r="46"/>'],
      ['shoulder', '<circle cx="286" cy="312" r="46"/>'],
      ['thigh', '<ellipse cx="150" cy="562" rx="58" ry="60"/>'],
      ['thigh', '<ellipse cx="250" cy="562" rx="58" ry="60"/>'],
      ['shin', '<ellipse cx="134" cy="775" rx="48" ry="70"/>'],
      ['shin', '<ellipse cx="266" cy="775" rx="48" ry="70"/>'],
      ['forearm', '<ellipse cx="68" cy="470" rx="40" ry="50" transform="rotate(18 68 470)"/>'],
      ['forearm', '<ellipse cx="338" cy="470" rx="40" ry="50" transform="rotate(-18 338 470)"/>'],
      ['elbow', '<circle cx="86" cy="412" r="40"/>'],
      ['elbow', '<circle cx="316" cy="415" r="40"/>'],
      ['knee', '<circle cx="140" cy="665" r="46"/>'],
      ['knee', '<circle cx="262" cy="665" r="46"/>'],
      ['hand', '<ellipse cx="40" cy="540" rx="52" ry="58"/>'],
      ['hand', '<ellipse cx="360" cy="540" rx="52" ry="58"/>'],
      ['foot', '<ellipse cx="108" cy="866" rx="62" ry="38"/>'],
      ['foot', '<ellipse cx="290" cy="866" rx="62" ry="38"/>']
    ].map(([id, s]) => hot('part', id, s)).join('');
    /* Зоны органов на картинке body_organs.webp. */
    const ORG = [
      ['lungs', '<ellipse cx="158" cy="362" rx="36" ry="64"/>'],
      ['lungs', '<ellipse cx="242" cy="355" rx="38" ry="60"/>'],
      ['gut', '<ellipse cx="200" cy="510" rx="76" ry="66"/>'],
      ['stomach', '<ellipse cx="224" cy="432" rx="40" ry="28"/>'],
      ['heart', '<ellipse cx="208" cy="372" rx="28" ry="34"/>'],
      ['brain', '<ellipse cx="200" cy="75" rx="92" ry="52"/>']
    ].map(([id, s]) => hot('organ', id, s)).join('');

    const NS = 'xmlns="http://www.w3.org/2000/svg"';
    const svg1 = `<svg class="bd-svg bd-svg1" viewBox="0 0 398 900" ${NS} role="img" aria-label="Человечек"><image href="img/body_plain.webp" x="0" y="0" width="398" height="900"/>${ZONES}</svg>`;
    const svg2 = `<svg class="bd-svg bd-svg2" viewBox="0 0 395 900" ${NS} role="img" aria-label="Человечек с органами"><image href="img/body_organs.webp" x="0" y="0" width="395" height="900"/>${ORG}</svg>`;

    const N1 = 6, TOTAL = N1 + ORGANS.length;
    let level = 1, list = PARTS, qs = [], qi = 0, mistakes = 0, done = 0, busy = false, q = null;
    const timers = [];
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const narrow = () => matchMedia('(max-width:759px)').matches;

    stage.innerHTML = '';
    const wrap = api.el('div', 'bd-wrap');
    const qbig = api.el('div', 'bd-qbig hg-tile');
    const fig = api.el('div', 'bd-fig', svg1);
    const panel = api.el('div', 'bd-panel hg-tile', `
      <div class="bd-lvl"></div>
      <div class="bd-fact"></div>
      <div class="bd-row"><button type="button" class="btn bd-next" hidden>Дальше ➜</button></div>`);
    wrap.append(qbig, fig, panel);
    stage.appendChild(wrap);
    let S = fig.querySelector('svg');
    const elLvl = panel.querySelector('.bd-lvl'), elFact = panel.querySelector('.bd-fact'), btnNext = panel.querySelector('.bd-next');

    const shake = n => { n.classList.remove('hg-shake'); void n.getBoundingClientRect(); n.classList.add('hg-shake'); later(() => n.classList.remove('hg-shake'), 450); };
    const hint = (em, html) => {
      elFact.innerHTML = `<span class="em">${em}</span><span>${html}</span>`;
      elFact.classList.remove('hg-pop'); void elFact.offsetWidth; elFact.classList.add('hg-pop');
    };
    const all = id => [...S.querySelectorAll(`[data-k="${id}"]`)];

    function pickPartQuestions() {
      const orig = api.shuffle(PARTS.filter(p => p.orig)), rest = api.shuffle(PARTS.filter(p => !p.orig));
      const first = orig.slice(0, 3);
      const pool = api.shuffle(orig.slice(3).concat(rest)).slice(0, N1 - 3);
      return api.shuffle(first.concat(pool));
    }

    function ask(prefix) {
      q = qs[qi]; busy = false;
      S.querySelectorAll('.on,.bad').forEach(e => e.classList.remove('on', 'bad'));
      elLvl.textContent = `Уровень ${level} из 2 · ${level === 1 ? 'части тела' : 'органы внутри'} · вопрос ${qi + 1} из ${qs.length}`;
      qbig.textContent = `Где ${q.name}?`;
      hint('👆', 'Нажми на человечке.');
      btnNext.hidden = true;
      api.setTask((prefix || '') + `Где ${q.name}?`);
      if (narrow()) qbig.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    function correct() {
      busy = true;
      all(q.id).forEach(e => e.classList.add('on'));
      api.setProgress(++done, TOTAL);
      api.good();
      hint(q.em, `<b>${cap(q.name)}.</b> ${q.fact}`);
      btnNext.textContent = (level === 2 && qi === qs.length - 1) ? 'Готово ✔' : 'Дальше ➜';
      btnNext.hidden = false;
      if (narrow()) later(() => panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 300);
    }
    function wrong(k) {
      const name = level === 1 ? partName(k) : (ORGANS.find(p => p.id === k) || {}).name;
      mistakes++;
      all(k).forEach(e => e.classList.add('bad'));
      later(() => all(k).forEach(e => e.classList.remove('bad')), 500);
      shake(fig);
      api.bad(`Нет, это ${name}. Поищи ${q.name}!`);
      hint('🤔', `Нет, это ${name}. Ищем ${q.name}!`);
    }

    fig.addEventListener('click', e => {
      if (busy) return;
      const n = e.target.closest(`[data-kind="${level === 1 ? 'part' : 'organ'}"]`);
      if (!n) return;
      const k = n.dataset.k;
      if (k === q.id || (q.acc && q.acc.includes(k))) correct(); else wrong(k);
    });

    btnNext.addEventListener('click', () => {
      api.sound('click');
      if (qi < qs.length - 1) { qi++; ask(); return; }
      if (level === 1) {
        level = 2; list = ORGANS; qs = api.shuffle(ORGANS); qi = 0;
        fig.innerHTML = svg2; S = fig.querySelector('svg');
        ask('Уровень 2! Теперь смотрим внутри. ');
        return;
      }
      const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
      api.win(stars, 'Ты знаешь части тела и где у человека мозг, сердце, лёгкие и желудок!');
    });

    qs = pickPartQuestions();
    api.setProgress(0, TOTAL);
    ask('Давай познакомимся с человечком! ');

    return () => { timers.forEach(clearTimeout); };
  }
});
