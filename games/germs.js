/* Победи микробов: зубы -> руки -> быстрые микробы на фруктах */
(() => {
  const CSS = `
.g-germs .gm-root{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;user-select:none;-webkit-user-select:none}
.g-germs .gm-hud{width:100%;max-width:900px;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between}
.g-germs .gm-count{background:var(--paper);color:var(--ink);font-weight:900;font-size:clamp(18px,3vw,26px);padding:8px 20px;border-radius:99px;box-shadow:var(--sh)}
.g-germs .gm-count b{color:var(--coral);font-size:1.15em;display:inline-block;min-width:1.1em;text-align:center}
.g-germs .gm-steps{display:flex;gap:6px;flex-wrap:wrap}
.g-germs .gm-steps span{padding:6px 12px;border-radius:99px;background:rgba(255,255,255,.28);color:#fff;font-weight:800;font-size:clamp(13px,2vw,16px);white-space:nowrap}
.g-germs .gm-steps .on{background:var(--sun);color:#3a2a00}
.g-germs .gm-steps .done{background:var(--leaf);color:#fff}
.g-germs .gm-play{position:relative;width:100%;max-width:900px;aspect-ratio:8/5;container-type:inline-size;border-radius:28px;overflow:hidden;box-shadow:var(--sh);touch-action:none;cursor:none;background:linear-gradient(180deg,#ffe9dc,#ffd3c2)}
.g-germs .gm-play.s2{background:repeating-linear-gradient(90deg,transparent 0 79px,rgba(47,155,240,.12) 79px 80px),repeating-linear-gradient(0deg,transparent 0 79px,rgba(47,155,240,.12) 79px 80px),linear-gradient(180deg,#e9f8ff,#bfe9ff)}
.g-germs .gm-play.s3{cursor:pointer;background-color:#fff6f0;background-image:linear-gradient(90deg,rgba(255,90,95,.22) 50%,transparent 50%),linear-gradient(rgba(255,90,95,.22) 50%,transparent 50%);background-size:72px 72px}
.g-germs .gm-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.g-germs .gm-lay{position:absolute;inset:0;pointer-events:none}
.g-germs .gm-g{position:absolute;width:42px;width:max(42px,9.5cqw);aspect-ratio:1;transform:translate(-50%,-50%) scale(var(--s,1));transition:left .9s ease-in-out,top .9s ease-in-out,transform .15s;pointer-events:none}
.g-germs .gm-g.big{width:54px;width:max(54px,12cqw);transition:left .45s ease-in-out,top .45s ease-in-out,transform .15s;pointer-events:auto;cursor:pointer;touch-action:none}
.g-germs .gm-g.big::after{content:"";position:absolute;inset:-14px;border-radius:50%}
.g-germs .gm-g svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 3px 2px rgba(0,0,0,.28))}
.g-germs .gm-in{width:100%;height:100%;animation:gm-wob var(--wd,1.1s) ease-in-out infinite alternate;animation-delay:var(--d,0s)}
.g-germs .gm-g.rub .gm-in{animation-duration:.16s}
.g-germs .gm-g.jump .gm-in{animation:gm-jump .45s ease-out}
.g-germs .gm-g .m2{display:none}
.g-germs .gm-g.hurt .m1{display:none}
.g-germs .gm-g.hurt .m2{display:inline}
.g-germs .gm-g.pop{animation:gm-pop .38s ease-in forwards}
.g-germs .gm-stain{position:absolute;width:52px;width:max(52px,12.5cqw);aspect-ratio:1/.8;transform:translate(-50%,-50%);border-radius:48% 52% 45% 55%;background:radial-gradient(var(--c1) 0,var(--c2) 58%,transparent 72%);opacity:.9;pointer-events:none;transition:opacity .2s}
.g-germs .gm-spark{position:absolute;font-size:30px;font-size:max(30px,5.5cqw);line-height:1;pointer-events:none;animation:gm-spark .9s ease-out forwards}
.g-germs .gm-shine{position:absolute;font-size:22px;font-size:max(22px,3.6cqw);line-height:1;pointer-events:none;transform:translate(-50%,-50%);animation:gm-twink 1.4s ease-in-out infinite alternate}
.g-germs .gm-foam{position:absolute;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 30% 30%,#fff,#d9f4ff 70%);box-shadow:inset -2px -2px 4px rgba(120,190,230,.5);animation:gm-foam .8s ease-out forwards}
.g-germs .gm-brush{position:absolute;left:0;top:0;z-index:6;pointer-events:none;opacity:0;transition:opacity .15s;font-size:46px;font-size:max(46px,8cqw);line-height:1;filter:drop-shadow(0 4px 3px rgba(0,0,0,.3))}
.g-germs .gm-brush.on{opacity:1}
.g-germs .gm-brush i{display:block;font-style:normal;transform:rotate(-20deg)}
.g-germs .gm-brush.down i{animation:gm-brush .22s ease-in-out infinite alternate}
.g-germs .gm-lather .gm-bub{position:absolute;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 32% 30%,#fff,#e4f6ff 65%,#bfe6fb);box-shadow:inset -3px -3px 6px rgba(120,190,230,.45);opacity:.62;animation:gm-bubin .4s cubic-bezier(.2,1.6,.4,1) both}
.g-germs .gm-lather.rinse .gm-bub{transition:transform 1.5s ease-in,opacity 1.5s;transform:translate(-50%,40cqw) scale(.5);opacity:0;animation:none}
.g-germs .gm-water{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:linear-gradient(180deg,rgba(80,170,255,.22),rgba(80,170,255,.08));animation:gm-fadein .3s both}
.g-germs .gm-drop{position:absolute;top:-30%;width:6px;border-radius:6px;background:linear-gradient(#bfe9ff,#2f9bf0);opacity:.85;animation:gm-fall .55s linear infinite}
.g-germs .gm-fruit{position:absolute;transform:translate(-50%,-50%);font-size:40px;font-size:max(40px,10.5cqw);line-height:1;filter:drop-shadow(0 5px 3px rgba(0,0,0,.25)) saturate(.85);pointer-events:none}
.g-germs .gm-label{position:absolute;left:50%;top:3%;transform:translateX(-50%);background:var(--coral);color:#fff;font-weight:900;font-size:clamp(14px,3.2cqw,26px);padding:6px 18px;border-radius:99px;box-shadow:var(--sh);white-space:nowrap;pointer-events:none}
.g-germs .gm-tools{width:100%;max-width:900px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.g-germs .gm-tools:empty{display:none}
.g-germs .gm-tool.off{opacity:.45;filter:grayscale(.6)}
.g-germs .gm-tool.nudge{animation:gm-nudge .6s ease 3}
.g-germs .gm-timer{width:100%;height:20px;border-radius:99px;background:rgba(255,255,255,.4);overflow:hidden;box-shadow:inset 0 2px 4px rgba(0,0,0,.2)}
.g-germs .gm-timer i{display:block;height:100%;width:100%;background:var(--leaf);transition:width .1s linear,background .3s}
.g-germs .gm-timer.low i{background:var(--coral)}
.g-germs .gm-card{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:12px;background:rgba(10,30,60,.38);border-radius:28px}
.g-germs .gm-cardin{max-width:480px;padding:22px 26px;text-align:center}
.g-germs .gm-big{font-size:64px;line-height:1.1}
.g-germs .gm-cardin h3{margin:4px 0 6px;font-size:clamp(26px,5vw,36px);font-weight:900;line-height:1.1}
.g-germs .gm-cardin p{margin:0 0 16px;font-size:clamp(17px,2.6vw,21px)}
@keyframes gm-wob{from{transform:rotate(-7deg) scale(1.04,.96)}to{transform:rotate(7deg) scale(.96,1.04)}}
@keyframes gm-jump{0%{transform:translateY(0) scaleY(.85)}45%{transform:translateY(-38%) scaleY(1.1)}100%{transform:translateY(0) scaleY(1)}}
@keyframes gm-pop{0%{transform:translate(-50%,-50%) scale(var(--s,1))}40%{transform:translate(-50%,-50%) scale(1.35)}100%{transform:translate(-50%,-50%) scale(0);opacity:0}}
@keyframes gm-spark{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}30%{transform:translate(-50%,-70%) scale(1.3);opacity:1}100%{transform:translate(-50%,-130%) scale(1);opacity:0}}
@keyframes gm-twink{from{opacity:.45;transform:translate(-50%,-50%) scale(.8) rotate(-8deg)}to{opacity:1;transform:translate(-50%,-50%) scale(1.12) rotate(8deg)}}
@keyframes gm-foam{0%{transform:translate(-50%,-50%) scale(.3);opacity:1}100%{transform:translate(-50%,-190%) scale(1.15);opacity:0}}
@keyframes gm-brush{from{transform:rotate(-34deg)}to{transform:rotate(-8deg)}}
@keyframes gm-bubin{from{transform:translate(-50%,-50%) scale(0)}to{transform:translate(-50%,-50%) scale(1)}}
@keyframes gm-fall{to{transform:translateY(420%)}}
@keyframes gm-fadein{from{opacity:0}to{opacity:1}}
@keyframes gm-nudge{50%{transform:scale(1.14) rotate(-3deg)}}
`;

  const PAL = [['#7ddc5a', '#3f9d3a'], ['#b98af2', '#7a4bc4'], ['#9be76f', '#4aa93f'], ['#c9a0ff', '#8756d3']];

  function germSVG(p, v) {
    const [c1, c2] = p;
    let bumps = '';
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5 + .3;
      bumps += `<circle cx="${(50 + 37 * Math.cos(a)).toFixed(1)}" cy="${(52 + 37 * Math.sin(a)).toFixed(1)}" r="9" fill="${c1}" stroke="${c2}" stroke-width="3"/>`;
    }
    let eyes;
    if (v === 1) {
      eyes = `<circle cx="50" cy="44" r="13" fill="#fff"/><circle cx="52" cy="46" r="6.5" fill="#25143a"/><circle cx="54" cy="43.5" r="2.2" fill="#fff"/>`;
    } else {
      const r = v === 2 ? 10 : 9;
      eyes = `<circle cx="36" cy="46" r="${r}" fill="#fff"/><circle cx="64" cy="46" r="${v === 2 ? 8 : 9}" fill="#fff"/>
        <circle cx="38" cy="48" r="4.6" fill="#25143a"/><circle cx="62" cy="48" r="4.6" fill="#25143a"/>
        <circle cx="39.6" cy="46.2" r="1.5" fill="#fff"/><circle cx="63.6" cy="46.2" r="1.5" fill="#fff"/>`;
    }
    return `<svg viewBox="0 0 100 100">${bumps}<circle cx="50" cy="52" r="35" fill="${c1}"/>
      <ellipse cx="36" cy="30" rx="10" ry="5" fill="#fff" opacity=".4" transform="rotate(-30 36 30)"/>
      ${eyes}
      <path d="M26 33 L44 39 M74 33 L56 39" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="26" cy="62" r="5.5" fill="#ff8fa3" opacity=".6"/><circle cx="74" cy="62" r="5.5" fill="#ff8fa3" opacity=".6"/>
      <g class="m1"><path d="M34 62 Q50 82 66 62 Q50 67 34 62Z" fill="#4a1233"/><rect x="45" y="63" width="7" height="6.5" rx="2" fill="#fff"/></g>
      <path class="m2" d="M40 70 Q50 62 60 70" fill="none" stroke="#4a1233" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------- рот ---------- */
  const INNER = 'M105 205 Q400 100 695 205 Q665 415 400 425 Q135 415 105 205Z';
  const innerTopY = x => { const t = (x - 105) / 590; return 205 - 2 * t * (1 - t) * 105; };
  const upY = i => 252 - 18 * (Math.abs(i - 2.5) / 2.5);
  const loTop = i => 262 + 14 * (Math.abs(i - 2.5) / 2.5);

  function mouthSVG() {
    let up = '', lo = '';
    for (let i = 0; i < 6; i++) {
      const x = 134 + i * 90, yb = upY(i);
      up += `<rect x="${x}" y="90" width="82" height="${yb - 90}" rx="26" fill="url(#gm-tooth)" stroke="#d3dde8" stroke-width="3"/>
        <rect x="${x + 10}" y="${yb - 40}" width="9" height="26" rx="4.5" fill="#fff" opacity=".85"/>`;
      const lx = 163 + i * 80, lt = loTop(i);
      lo += `<rect x="${lx}" y="${lt}" width="74" height="90" rx="24" fill="url(#gm-tooth)" stroke="#d3dde8" stroke-width="3"/>
        <rect x="${lx + 10}" y="${lt + 12}" width="8" height="22" rx="4" fill="#fff" opacity=".85"/>`;
    }
    return `<svg class="gm-svg" viewBox="0 0 800 500" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gm-tooth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6eef6"/></linearGradient>
        <linearGradient id="gm-lip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a9d"/><stop offset="1" stop-color="#ee5673"/></linearGradient>
        <clipPath id="gm-clip"><path d="${INNER}"/></clipPath>
      </defs>
      <ellipse cx="62" cy="270" rx="46" ry="34" fill="#ff9fb0" opacity=".55"/><ellipse cx="738" cy="270" rx="46" ry="34" fill="#ff9fb0" opacity=".55"/>
      <path d="M62 200 Q400 40 738 200 Q710 458 400 468 Q90 458 62 200Z" fill="url(#gm-lip)" stroke="#d93f5f" stroke-width="5" stroke-linejoin="round"/>
      <path d="M170 140 Q400 60 630 140" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".35"/>
      <path d="${INNER}" fill="#7a1230"/>
      <g clip-path="url(#gm-clip)">
        <ellipse cx="400" cy="445" rx="200" ry="85" fill="#ff7b95"/>
        <path d="M400 372 L400 420" stroke="#e85a78" stroke-width="5" stroke-linecap="round"/>
        ${up}${lo}
        <path d="M105 205 Q400 100 695 205" fill="none" stroke="#ff8fa3" stroke-width="34"/>
      </g>
      <path d="${INNER}" fill="none" stroke="#c8344f" stroke-width="4"/>
      <path d="M40 182 Q52 214 78 224 M760 182 Q748 214 722 224" fill="none" stroke="#d93f5f" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------- руки ---------- */
  function handG(cx, cy, f) {
    const s = 1.25, sk = 'fill="url(#gm-skin)" stroke="#f0a27f" stroke-width="3"';
    const fingers = [[-71, 84], [-35, 104], [1, 118], [37, 100]].map(([x, h]) => `<rect x="${x}" y="${-30 - h}" width="31" height="${h + 50}" rx="15.5" ${sk}/>`).join('');
    return `<g transform="translate(${cx} ${cy}) scale(${f * s} ${s})">
      <rect x="-62" y="118" width="124" height="86" rx="16" fill="#5ac8fa" stroke="#2f9bf0" stroke-width="3"/>
      <rect x="-62" y="152" width="124" height="12" fill="#fff" opacity=".5"/>
      <rect x="-42" y="70" width="84" height="70" rx="12" ${sk}/>
      <rect x="58" y="22" width="34" height="96" rx="17" transform="rotate(32 75 100)" ${sk}/>
      <rect x="-72" y="-40" width="144" height="150" rx="52" ${sk}/>
      ${fingers}
      <rect x="-66" y="-22" width="132" height="62" fill="#ffd6b8"/>
      <path d="M-35 -32 L-35 -6 M-3 -32 L-3 -6 M33 -32 L33 -6" stroke="#f0a27f" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M-42 44 Q0 74 46 44" fill="none" stroke="#f0b595" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="-30" cy="48" rx="26" ry="42" fill="#fff" opacity=".2"/>
    </g>`;
  }
  const handsSVG = () => `<svg class="gm-svg" viewBox="0 0 800 500" preserveAspectRatio="none">
    <defs><linearGradient id="gm-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3cb"/><stop offset="1" stop-color="#ffc9a5"/></linearGradient></defs>
    ${handG(225, 250, 1)}${handG(575, 250, -1)}</svg>`;

  const plateSVG = () => `<svg class="gm-svg" viewBox="0 0 800 500" preserveAspectRatio="none">
    <ellipse cx="400" cy="318" rx="352" ry="190" fill="rgba(0,0,0,.14)"/>
    <ellipse cx="400" cy="296" rx="352" ry="190" fill="#fff" stroke="#d5dde8" stroke-width="6"/>
    <ellipse cx="400" cy="296" rx="288" ry="148" fill="#f3f7fb" stroke="#e2e9f1" stroke-width="4"/>
    <path d="M110 240 Q150 150 300 120" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>
  </svg>`;

  HG.register({
    id: 'germs', lesson: 15, title: 'Победи микробов', emoji: '🦠', color: '#0f9fae',
    desc: 'Почисти зубы и вымой руки — прогони всех микробов!',
    start(stage, api) {
      api.css('germs', CSS);
      const E = api.el, rnd = (a, b) => a + Math.random() * (b - a);
      let alive = true, tok = 0, finished = false, curStage = 0;
      const timers = new Set();
      const T = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) fn(); }, ms); timers.add(id); return id; };
      const t0 = Date.now();

      const root = E('div', 'gm-root');
      const hud = E('div', 'gm-hud', '<div class="gm-count"></div><div class="gm-steps"><span>🦷 Зубы</span><span>👐 Руки</span><span>🍎 Фрукты</span></div>');
      const countEl = hud.firstChild, steps = [...hud.lastChild.children];
      const tools = E('div', 'gm-tools');
      root.append(hud, tools); stage.appendChild(root);

      let play = null, lay = null, brush = null, germs = [], remaining = 0, totalG = 0;

      const setCount = (label, n) => { countEl.innerHTML = `${label}: <b>${n}</b>`; };
      const setStep = i => { curStage = i; steps.forEach((s, k) => { s.className = k < i ? 'done' : k === i ? 'on' : ''; }); };
      const setProg = f => api.setProgress(curStage + Math.max(0, Math.min(1, f)), 3);
      const setBrush = ch => { brush.firstChild.textContent = ch; };

      function newPlay(cls, inner) {
        if (play) play.remove();
        tools.innerHTML = ''; germs = [];
        play = E('div', 'gm-play ' + cls, inner || '');
        root.insertBefore(play, tools);
        lay = E('div', 'gm-lay');
        brush = E('div', 'gm-brush', '<i></i>');
        play.append(lay, brush);
      }

      function sparkle(x, y, ch) {
        const s = E('div', 'gm-spark', ch || '✨');
        s.style.left = x + '%'; s.style.top = y + '%'; lay.appendChild(s);
        T(() => s.remove(), 950);
      }

      function makeGerm(x, y, o = {}) {
        const g = { x, y, bx: x, by: y, hp: 100, dead: false };
        if (o.stain) {
          g.st = E('div', 'gm-stain');
          g.st.style.cssText = `left:${x}%;top:${y}%;--c1:${o.stain[0]};--c2:${o.stain[1]}`;
          lay.insertBefore(g.st, lay.firstChild);
        }
        const v = o.v != null ? o.v : Math.floor(Math.random() * 3);
        g.el = E('div', 'gm-g' + (o.big ? ' big' : ''), `<div class="gm-in">${germSVG(o.pal || api.pick(PAL), v)}</div>`);
        g.el.style.left = x + '%'; g.el.style.top = y + '%';
        g.el.style.setProperty('--d', '-' + rnd(0, 1.2).toFixed(2) + 's');
        g.el.style.setProperty('--wd', rnd(.9, 1.4).toFixed(2) + 's');
        lay.appendChild(g.el);
        germs.push(g);
        return g;
      }

      function popGerm(g) {
        g.dead = true; api.sound('pop');
        g.el.classList.add('pop');
        if (g.st) g.st.style.opacity = 0;
        sparkle(g.x, g.y, '✨');
        if (curStage === 0) {
          const s = E('div', 'gm-shine', '✨'); s.style.left = g.bx - 2 + '%'; s.style.top = g.by - 4 + '%'; lay.appendChild(s);
        }
        T(() => g.el.remove(), 400);
        remaining--;
        setCount('Осталось микробов', remaining);
        setProg(1 - remaining / totalG);
      }

      function hurt(g, dmg) {
        g.hp -= dmg;
        g.el.classList.add('rub');
        clearTimeout(g.rt); g.rt = setTimeout(() => g.el.classList.remove('rub'), 200);
        g.el.style.setProperty('--s', (.55 + .45 * Math.max(0, g.hp) / 100).toFixed(2));
        if (g.st) g.st.style.opacity = Math.max(0, g.hp / 100 * .9).toFixed(2);
        if (g.hp < 55) g.el.classList.add('hurt');
        if (g.hp <= 0 && !g.dead) popGerm(g);
      }

      function wander(range, tk) {
        T(() => {
          if (tk !== tok) return;
          const live = germs.filter(g => !g.dead);
          if (live.length) {
            const g = api.pick(live);
            g.x = g.bx + rnd(-range[0], range[0]); g.y = g.by + rnd(-range[1], range[1]);
            g.el.style.left = g.x + '%'; g.el.style.top = g.y + '%';
          }
          wander(range, tk);
        }, rnd(1500, 2600));
      }

      /* потирание пальцем / мышью */
      function bindRub(canRub, onBlocked) {
        let down = false, last = null, lf = 0, ls = 0;
        const pt = e => { const r = play.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height }; };
        const place = p => { brush.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`; };
        function foam(p) {
          const n = Date.now();
          if (n - lf < 50 || lay.childElementCount > 150) return;
          lf = n;
          for (let k = 0; k < 2; k++) {
            const b = E('div', 'gm-foam'), s = rnd(10, 26);
            b.style.cssText = `left:${(p.x + rnd(-18, 18)) / p.w * 100}%;top:${(p.y + rnd(-18, 18)) / p.h * 100}%;width:${s}px;height:${s}px`;
            lay.appendChild(b); T(() => b.remove(), 850);
          }
        }
        function rub(p, d) {
          let hit = false;
          for (const g of germs) {
            if (g.dead) continue;
            const gs = g.el.offsetWidth || 50;
            if (Math.hypot(p.x - g.x / 100 * p.w, p.y - g.y / 100 * p.h) < gs * .55 + 16) { hit = true; hurt(g, Math.min(d / gs * 45, 35)); }
          }
          if (hit) { foam(p); const n = Date.now(); if (n - ls > 80) { ls = n; api.sound('scrub'); } }
        }
        play.addEventListener('pointerdown', e => {
          e.preventDefault(); down = true;
          try { play.setPointerCapture(e.pointerId); } catch {}
          last = pt(e); place(last); brush.classList.add('on', 'down');
          if (!canRub()) onBlocked();
        });
        play.addEventListener('pointermove', e => {
          const p = pt(e); place(p);
          if (e.pointerType === 'mouse') brush.classList.add('on');
          if (!down) return;
          const d = Math.hypot(p.x - last.x, p.y - last.y); last = p;
          if (d < 1.5) return;
          if (!canRub()) { onBlocked(); return; }
          rub(p, d);
        });
        const up = e => { down = false; brush.classList.remove('down'); if (e.pointerType !== 'mouse') brush.classList.remove('on'); };
        play.addEventListener('pointerup', up); play.addEventListener('pointercancel', up);
        play.addEventListener('pointerleave', () => { if (!down) brush.classList.remove('on'); });
      }

      function card(emoji, title, text, next) {
        const c = E('div', 'gm-card', `<div class="gm-cardin hg-tile hg-pop"><div class="gm-big">${emoji}</div><h3>${title}</h3><p>${text}</p><button class="btn">Дальше</button></div>`);
        root.appendChild(c);
        api.sound('ok');
        c.querySelector('button').onclick = () => { api.sound('click'); c.remove(); next(); };
      }

      /* ---------- этап 1: зубы ---------- */
      function stage1() {
        const tk = ++tok;
        setStep(0);
        newPlay('s1', mouthSVG());
        setBrush('🪥');
        const spots = [];
        for (let i = 0; i < 6; i++) {
          const x = 175 + 90 * i;
          spots.push([x, (innerTopY(x) + 15 + upY(i)) / 2]);
          spots.push([200 + 80 * i, loTop(i) + 42]);
        }
        api.shuffle(spots).slice(0, 10).forEach(([x, y]) => {
          makeGerm(x / 8 + rnd(-.6, .6), y / 5 + rnd(-.8, .8), { stain: ['#e3b52e', '#f2cd4d'] });
        });
        remaining = totalG = germs.length;
        setCount('Осталось микробов', remaining); setProg(0);
        api.setTask('Зажми и води щёткой по микробам — прогони их!');
        bindRub(() => true, () => {});
        wander([2.2, 3], tk);
        const check = () => { if (tk !== tok) return; if (remaining <= 0) { T(done, 700); } else T(check, 300); };
        T(check, 500);
        function done() {
          if (tk !== tok) return;
          setProg(1);
          card('🦷✨', 'Зубы блестят!', 'Чисти зубы 2 раза в день — утром и вечером, 2 минуты! Теперь руки 👐', stage2);
        }
      }

      /* ---------- этап 2: руки ---------- */
      function stage2() {
        const tk = ++tok;
        setStep(1);
        newPlay('s2', handsSVG());
        setBrush('✋');
        const lat = E('div', 'gm-lay gm-lather');
        play.insertBefore(lat, lay);
        const offs = [[-45, -95], [35, -80], [-30, 40], [40, 75]];
        [225, 575].forEach((cx, hi) => offs.forEach(([ox, oy]) => {
          makeGerm((cx + (hi ? -ox : ox)) / 8, (250 + oy) / 5, { stain: ['#7a5230', '#a37845'] });
        }));
        remaining = totalG = germs.length;
        setCount('Осталось микробов', remaining); setProg(0);
        tools.innerHTML = '<button class="btn gm-tool nudge" data-t="soap">🧼 Мыло</button><button class="btn alt gm-tool off" data-t="tap">🚰 Кран</button>';
        const soapBtn = tools.children[0], tapBtn = tools.children[1];
        api.setTask('Сначала возьми мыло! Нажми на 🧼');
        let soap = false, cleaned = false, rinsed = false, hintT = 0;

        bindRub(() => soap, () => {
          const n = Date.now(); if (n - hintT < 2500) return; hintT = n;
          api.bad('Сначала возьми мыло!');
          soapBtn.classList.remove('nudge'); void soapBtn.offsetWidth; soapBtn.classList.add('nudge');
        });
        wander([1.2, 1.6], tk);

        soapBtn.onclick = () => {
          if (soap) return;
          soap = true; api.sound('pop');
          soapBtn.classList.add('off'); soapBtn.classList.remove('nudge');
          setBrush('🧼');
          for (let i = 0; i < 48; i++) {
            const cx = api.pick([225, 575]), a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random());
            const x = cx + Math.cos(a) * r * 105, y = 255 + Math.sin(a) * r * 150;
            const b = E('div', 'gm-bub'), s = rnd(3.2, 7);
            b.style.cssText = `left:${x / 8}%;top:${y / 5}%;width:${s}cqw;height:${s}cqw;animation-delay:${rnd(0, .6).toFixed(2)}s`;
            lat.appendChild(b);
          }
          api.setTask('Потри ладошки — смывай микробов!');
        };
        tapBtn.onclick = () => {
          if (rinsed) return;
          if (!cleaned) { api.bad(soap ? 'Сначала потри руки!' : 'Сначала мыло и потри руки!'); return; }
          rinsed = true; api.sound('pop'); tapBtn.classList.add('off'); tapBtn.classList.remove('nudge');
          const w = E('div', 'gm-water');
          for (let i = 0; i < 44; i++) {
            const d = E('div', 'gm-drop');
            d.style.cssText = `left:${rnd(2, 98).toFixed(1)}%;height:${rnd(40, 90).toFixed(0)}px;animation-delay:-${rnd(0, .55).toFixed(2)}s;animation-duration:${rnd(.4, .65).toFixed(2)}s`;
            w.appendChild(d);
          }
          play.appendChild(w); lat.classList.add('rinse');
          for (let i = 0; i < 4; i++) T(() => api.sound('scrub'), i * 350);
          T(() => w.remove(), 1900);
          T(() => {
            [[25, 40], [72, 38], [30, 68], [70, 66], [50, 52]].forEach(([x, y], i) => T(() => sparkle(x, y, '✨'), i * 120));
            api.good('Руки чистые!'); setProg(1);
          }, 1700);
          T(() => card('🧼👐', 'Руки чистые!', 'Мой руки с мылом после улицы, туалета и перед едой. Теперь фрукты 🍎', stage3), 3000);
        };

        const check = () => {
          if (tk !== tok) return;
          setProg((1 - remaining / totalG) * .85);
          if (remaining <= 0 && !cleaned) {
            cleaned = true;
            T(() => { tapBtn.classList.remove('off'); tapBtn.classList.add('nudge'); api.setTask('Нажми на кран 🚰 — смой пену!'); }, 700);
          } else if (!cleaned) T(check, 300);
        };
        T(check, 400);
      }

      /* ---------- этап 3: быстрые микробы ---------- */
      function stage3() {
        const tk = ++tok;
        setStep(2);
        const fruits = [['🍎', 30, 48], ['🍇', 50, 40], ['🍐', 70, 48], ['🍌', 40, 64], ['🍓', 60, 62], ['🍊', 22, 62], ['🍋', 78, 62]]
          .map(([f, x, y]) => `<div class="gm-fruit" style="left:${x}%;top:${y}%;transform:translate(-50%,-50%) rotate(${Math.round(rnd(-14, 14))}deg)">${f}</div>`).join('');
        newPlay('s3', plateSVG() + '<div class="gm-label">Немытые фрукты!</div>' + fruits);
        play.appendChild(lay); play.appendChild(brush); // микробы поверх фруктов
        let score = 0, ended = false, lastSec = -1;
        const DUR = 20000, start = Date.now();
        tools.innerHTML = '<div class="gm-timer"><i></i></div>';
        const timer = tools.firstChild, bar = timer.firstChild;
        setCount('Поймано микробов', 0); setProg(0);
        api.setTask('Жми на микробов быстро, пока время не вышло!');

        const spot = (px, py) => {
          let x, y, n = 0;
          do { x = rnd(18, 82); y = rnd(30, 78); n++; } while (n < 12 && px != null && Math.hypot(x - px, (y - py) * 1.6) < 16);
          return [x, y];
        };
        function spawn() {
          if (ended || tk !== tok) return;
          const [x, y] = spot();
          const g = makeGerm(x, y, { big: true });
          g.el.style.setProperty('--wd', '.5s');
          g.el.addEventListener('pointerdown', e => {
            e.preventDefault();
            if (g.dead || ended) return;
            g.dead = true; score++; api.sound('pop');
            g.el.classList.add('pop'); sparkle(g.x, g.y, '✨');
            setCount('Поймано микробов', score);
            T(() => g.el.remove(), 400); T(spawn, 250);
          });
          const hop = () => {
            if (g.dead || ended || tk !== tok) return;
            const [nx, ny] = spot(g.x, g.y);
            g.x = nx; g.y = ny; g.el.style.left = nx + '%'; g.el.style.top = ny + '%';
            g.el.classList.add('jump'); T(() => g.el.classList.remove('jump'), 460);
            T(hop, Math.max(900, 1900 - (Date.now() - start) / DUR * 700) + rnd(0, 400));
          };
          T(hop, rnd(900, 1500));
        }
        spawn(); T(spawn, 200); T(spawn, 400);

        function tick() {
          if (tk !== tok || ended) return;
          const el = Date.now() - start, left = Math.max(0, DUR - el);
          bar.style.width = left / DUR * 100 + '%';
          timer.classList.toggle('low', left < 5000);
          const sec = Math.ceil(left / 1000);
          if (left < 5000 && sec !== lastSec) { lastSec = sec; api.sound('tick'); }
          setProg(el / DUR);
          if (left <= 0) end(); else T(tick, 100);
        }
        T(tick, 100);

        function end() {
          ended = true;
          germs.forEach(g => { if (!g.dead) { g.dead = true; g.el.classList.add('pop'); T(() => g.el.remove(), 400); } });
          const total = (Date.now() - t0) / 1000;
          let stars = score >= 6 ? 3 : score >= 2 ? 2 : 1;
          if (stars < 3 && score >= 4 && total < 150) stars = 3;
          T(() => {
            if (finished) return; finished = true;
            api.win(stars, `Поймано микробов: ${score}. Мой фрукты и овощи перед едой!`);
          }, 700);
        }
      }

      stage1();
      return () => { alive = false; timers.forEach(clearTimeout); timers.clear(); tok++; };
    }
  });
})();
