HG.register({
  id: 'food', title: 'Полезная тарелка', emoji: '🥗', color: '#3cc46a',
  desc: 'Разложи еду: что полезно, а что вредно?',
  start(stage, api) {
    api.css('food', `
.g-food{display:flex;flex-direction:column;gap:16px;padding:8px 0;user-select:none}
.g-food .f-mid{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:190px;gap:8px}
.g-food .f-item{width:min(260px,70vw);padding:14px 10px 16px;text-align:center;cursor:grab;border:4px solid transparent;animation:fIn .4s cubic-bezier(.2,1.6,.4,1)}
.g-food .f-item .em{font-size:clamp(64px,14vw,96px);line-height:1.1;display:block}
.g-food .f-item b{font-size:clamp(22px,4vw,30px);font-weight:900;display:block}
.g-food .f-item.sel{border-color:var(--sun)}
.g-food .f-hint{color:#fff;font-weight:800;font-size:18px;text-align:center;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.g-food .f-why{min-height:30px;font-size:clamp(18px,2.8vw,24px);font-weight:900;text-align:center;color:#fff;background:var(--bad);border-radius:99px;padding:6px 18px;opacity:0;transition:opacity .2s;max-width:94%}
.g-food .f-why.on{opacity:1}
.g-food .f-zones{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.g-food .f-zone{min-height:150px;border-radius:var(--r);box-shadow:var(--sh);padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;cursor:pointer;border:5px dashed rgba(255,255,255,.7);color:#fff;transition:transform .15s}
.g-food .f-good{background:linear-gradient(180deg,#43d17a,#2a9f55)}
.g-food .f-badz{background:linear-gradient(180deg,#ff6b6f,#d93a40)}
.g-food .f-zone.hg-over{transform:scale(1.04);border-style:solid;filter:brightness(1.12)}
.g-food .f-zone h3{margin:0;font-size:clamp(22px,4vw,32px);font-weight:900}
.g-food .f-zone .big{font-size:clamp(40px,8vw,60px);line-height:1}
.g-food .f-pile{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;font-size:clamp(22px,4.4vw,32px);line-height:1.1}
.g-food .f-pile span{animation:fIn .35s cubic-bezier(.2,1.6,.4,1)}
@keyframes fIn{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}
@media(max-width:480px){.g-food .f-zones{gap:8px}.g-food .f-zone{padding:8px;min-height:130px}}
`);
    const GOOD = [
      ['🍎', 'Яблоко', 'В яблоке много витаминов'], ['🥕', 'Морковка', 'Морковь полезна для глаз'],
      ['🥛', 'Молоко', 'В молоке есть кальций для костей'], ['🐟', 'Рыба', 'Рыба помогает расти'],
      ['🥣', 'Каша', 'Каша даёт силы на весь день'], ['💧', 'Вода', 'Вода нужна всему телу'],
      ['🥦', 'Брокколи', 'Овощи дают витамины'], ['🍌', 'Банан', 'Банан даёт энергию'],
      ['🥚', 'Яйцо', 'В яйце есть белок для роста'], ['🥒', 'Огурец', 'Огурец — свежий овощ'],
      ['🍞', 'Хлеб', 'Хлеб даёт энергию'], ['🍓', 'Клубника', 'Ягоды полны витаминов']
    ];
    const BAD = [
      ['🍟', 'Чипсы', 'Чипсы — много соли и жира'], ['🥤', 'Газировка', 'В газировке очень много сахара'],
      ['🍬', 'Конфета', 'Много сладкого вредит зубам'], ['🍰', 'Торт', 'Торт — слишком много сахара и жира'],
      ['🍔', 'Бургер', 'Бургер жирный, для желудка тяжело'], ['🍭', 'Леденец', 'Леденец — один сахар, зубы болят'],
      ['🍫', 'Шоколадка', 'Сладкого надо есть совсем чуть-чуть'], ['🌭', 'Хот-дог', 'В хот-доге много жира и соли']
    ];
    const N = 12;
    const goodSet = new Set(GOOD.map(g => g[0]));
    const queue = api.shuffle([...api.shuffle(GOOD).slice(0, 6), ...api.shuffle(BAD).slice(0, 6)])
      .map(([e, n, why]) => ({ e, n, why, good: goodSet.has(e) }));
    let idx = 0, mistakes = 0, done = 0, busy = false, selected = false, whyT = null;
    const alive = { v: true };

    const mid = api.el('div', 'f-mid');
    const why = api.el('div', 'f-why');
    const hint = api.el('div', 'f-hint', 'Перетащи или нажми на еду, потом на корзину');
    const zones = api.el('div', 'f-zones');
    const zg = api.el('div', 'f-zone f-good', '<div class="big">🧺</div><h3>Полезно 💪</h3><div class="f-pile"></div>');
    const zb = api.el('div', 'f-zone f-badz', '<div class="big">🗑️</div><h3>Вредно 🚫</h3><div class="f-pile"></div>');
    zg.dataset.good = '1'; zb.dataset.good = '0';
    [zg, zb].forEach(z => { z.setAttribute('role', 'button'); z.tabIndex = 0; });
    zones.append(zg, zb);
    stage.append(mid, why, hint, zones);

    function showWhy(t) { why.textContent = t; why.classList.add('on'); clearTimeout(whyT); whyT = setTimeout(() => why.classList.remove('on'), 3200); }

    function renderItem() {
      mid.innerHTML = ''; selected = false;
      if (idx >= queue.length) return;
      const it = queue[idx];
      const card = api.el('div', 'f-item hg-tile', `<span class="em">${it.e}</span><b>${it.n}</b>`);
      mid.appendChild(card);
      api.drag(card, {
        targets: () => [zg, zb],
        onDrop: (z) => attempt(z, card),
        onTap: () => { selected = !selected; card.classList.toggle('sel', selected); api.sound('click'); if (selected) hint.textContent = 'Теперь нажми на «Полезно» или «Вредно»'; }
      });
    }

    function attempt(zone, card) {
      if (busy || idx >= queue.length) return false;
      const it = queue[idx];
      const saidGood = zone.dataset.good === '1';
      if (saidGood === it.good) {
        busy = true; done++;
        api.good(it.good ? 'Полезно! ' + it.why : 'Верно, это вредно!');
        const p = zone.querySelector('.f-pile'); p.appendChild(api.el('span', '', it.e));
        zone.classList.add('hg-pop'); setTimeout(() => zone.classList.remove('hg-pop'), 400);
        api.setProgress(done, N); why.classList.remove('on');
        card.style.transition = 'transform .25s,opacity .25s'; card.style.transform = 'scale(.2)'; setTimeout(() => { card.style.opacity = '0'; }, 0);
        idx++;
        setTimeout(() => {
          if (!alive.v) return;
          busy = false;
          if (idx >= queue.length) {
            const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
            api.win(stars, mistakes === 0 ? 'Ни одной ошибки! Ты знаешь, что полезно!' : 'Ты разложил всю еду! Ошибок: ' + mistakes);
          } else { hint.textContent = 'Перетащи или нажми на еду, потом на корзину'; renderItem(); }
        }, 450);
        return true;
      }
      mistakes++;
      api.bad(it.good ? 'Это полезно!' : 'Это вредно!');
      showWhy(it.why);
      card.classList.remove('hg-shake'); void card.offsetWidth; card.classList.add('hg-shake');
      return false;
    }

    [zg, zb].forEach(z => {
      const go = () => {
        if (busy || idx >= queue.length) return;
        const card = mid.firstElementChild; if (!card) return;
        if (!selected) { selected = true; card.classList.add('sel'); }
        attempt(z, card);
      };
      z.addEventListener('click', go);
      z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });

    api.setTask('Разложи еду: что полезно, а что вредно?');
    api.setProgress(0, N);
    renderItem();
    return () => { alive.v = false; clearTimeout(whyT); };
  }
});
