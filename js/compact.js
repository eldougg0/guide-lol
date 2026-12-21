/* Mode compact « HUD » : un seul écran lisible en 1-2 secondes, en pleine partie.
   Zones fixes (toujours au même endroit) :
   - gauche  : TOI       → combo principal en icônes, sorts (icône + 3-6 mots), ordre de montée
   - centre  : MAINTENANT → chrono de la partie, prochaine chose à faire (très grand, code couleur), file d'attente, carte cliquable
   - droite  : ACHATS     → prochain objet, chemin d'objets ; phase de jeu ; 3 rappels clés
   Le chrono est lancé à la main (au 0:00 de la partie) et mémorisé, comme les camps tués et les objets achetés. */
window.HUD = (() => {
  const KEY = 'lolguide-hud';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
  let st = Object.assign({ start: null, paused: 0, running: false, kills: {} }, load());
  let ctx = null, root = null, timer = 0, lastSig = '';

  /* ---------- Temps de la partie ---------- */
  const now = () => st.running ? (Date.now() - st.start) / 1000 : st.paused;
  const fmt = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const parseT = s => { const m = String(s || '').match(/(\d+):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
  const parseRe = s => { const m = String(s || '').match(/(\d+)\s*min(?:\s*(\d+))?/); return m ? +m[1] * 60 + (+m[2] || 0) : null; };
  function setTime(sec) {
    sec = Math.max(0, sec);
    if (st.running) st.start = Date.now() - sec * 1000; else st.paused = sec;
    save(st); tick(true);
  }

  /* ---------- Objectifs et camps (timers lus dans data/timers.json) ---------- */
  function defs(timers) {
    const T = Object.fromEntries(timers.list.map(t => [t.id, t]));
    const small = String(T.small?.name || '').match(/(\d+:\d{2})[^\d]+(\d+:\d{2})/);
    const s1 = small ? parseT(small[1]) : 55, s2 = small ? parseT(small[2]) : 67;
    const re = id => parseRe(T[id]?.respawn);
    const until = id => parseT(T[id]?.respawn);
    return {
      red: { n: 'Red', icon: 'red', first: parseT(T.buffs?.spawn), re: re('buffs'), grp: 'buffs' },
      blue: { n: 'Blue', icon: 'blue', hue: 'blue', first: parseT(T.buffs?.spawn), re: re('buffs'), grp: 'buffs' },
      rap: { n: 'Raptors', icon: 'camp', first: s1, re: re('small'), grp: 'small' },
      wolf: { n: 'Loups', icon: 'camp', first: s1, re: re('small'), grp: 'small' },
      krug: { n: 'Krugs', icon: 'camp', first: s2, re: re('small'), grp: 'small' },
      gromp: { n: 'Gromp', icon: 'camp', first: s2, re: re('small'), grp: 'small' },
      scut: { n: 'Crabe', icon: 'camp', hue: 'teal', first: parseT(T.scut?.spawn), re: re('scut'), grp: 'scut' },
      drag: { n: 'Dragon', icon: 'dragon', first: parseT(T.drag?.spawn), re: re('drag'), grp: 'drag' },
      grubs: { n: 'Larves', icon: 'grub', first: parseT(T.grubs?.spawn), re: null, until: until('grubs'), grp: 'grubs' },
      herald: { n: 'Héraut', icon: 'riftherald', first: parseT(T.herald?.spawn), re: null, until: until('herald'), grp: 'herald' },
      baron: { n: 'Baron', icon: 'baron', first: parseT(T.baron?.spawn), re: re('baron'), grp: 'baron' },
      plates: { n: 'Fin des plaques', icon: 'tower', first: until('plates') ?? 840, re: null, grp: 'plates', once: true }
    };
  }
  // État d'une entité du plateau à l'instant t : prochaine apparition, ou « en vie »
  function stateOf(k, D, t) {
    if (k.startsWith('pit')) return pitState(D, t);
    const d = D[k.split('@')[0]], kill = st.kills[k];
    const at = kill != null ? (d.re != null ? kill + d.re : Infinity) : d.first;
    return { d, at, up: t >= at, gone: d.until != null && t > d.until && kill == null };
  }
  // Nid du Baron : Larves → Héraut → Baron
  function pitState(D, t) {
    const k = st.kills;
    if (k['pit:grubs'] == null && t <= D.grubs.until) return { d: D.grubs, at: D.grubs.first, up: t >= D.grubs.first, sub: 'grubs' };
    if (k['pit:herald'] == null && t <= D.herald.until) return { d: D.herald, at: D.herald.first, up: t >= D.herald.first, sub: 'herald' };
    const at = k['pit:baron'] != null ? k['pit:baron'] + D.baron.re : D.baron.first;
    return { d: D.baron, at, up: t >= at, sub: 'baron' };
  }

  /* ---------- Rendu ---------- */
  function render(el, c) {
    root = el; ctx = c; lastSig = '';
    const L = c.level;
    const combo = c.combo;
    root.innerHTML = `<div class="hud2" data-level="${L}">
      <section class="z z-left" aria-label="Ton champion">
        <div class="zh">Ton combo</div>
        <div class="combo-big">${combo.tokens.map((tk, i) => (i ? '<span class="cb-arrow" aria-hidden="true">›</span>' : '') + c.tokenHTML(tk, true)).join('')}</div>
        <div class="combo-name">${esc(combo.name)}</div>
        <div class="zh">Tes sorts</div>
        <ul class="hspells">${c.spells.map(s => `<li><span class="hs-ic"><img src="${s.img}" alt=""><b>${s.key}</b></span><span class="hs-kw">${esc(s.kw)}</span></li>`).join('')}</ul>
        ${c.order ? `<div class="zh">Monte en priorité</div><div class="hprio">${c.order.map((s, i) => (i ? '<span class="cb-arrow" aria-hidden="true">›</span>' : '') + `<span class="hs-ic sm"><img src="${s.img}" alt=""><b>${s.key}</b></span>`).join('')}<span class="hprio-r">R au 6, 11, 16</span></div>` : ''}
      </section>
      <section class="z z-center" aria-label="Maintenant">
        <div class="clockbar">
          <span class="phase" id="hPhase"></span>
          <button class="gtime" id="hTime" title="Clique pour régler l'heure de la partie">0:00</button>
          <div class="clockctl">
            <button class="hx sm" id="hPlay"><span>Démarrer</span></button>
            <button class="hx sm" data-dt="-10" aria-label="Reculer de 10 secondes"><span>−10 s</span></button>
            <button class="hx sm" data-dt="10" aria-label="Avancer de 10 secondes"><span>+10 s</span></button>
            <button class="hx sm" id="hReset" aria-label="Remettre la partie à zéro"><span>⟲</span></button>
          </div>
        </div>
        <div class="next" id="hNext" aria-live="polite"></div>
        <div class="queue" id="hQueue"></div>
        <div class="board-wrap">
          <div class="board-h"><span class="zh">${c.isJungle ? (L === 'adv' ? 'Camps et objectifs : clique quand c\'est tué' : 'Clique sur un camp quand tu le tues') : 'Clique sur un objectif quand il est tué'}</span>
            <span class="board-side"><button class="hx sm" data-side="b"><span>Base en bas</span></button><button class="hx sm" data-side="r"><span>Base en haut</span></button></span></div>
          <div class="board minimap"><i class="co tl"></i><i class="co tr"></i><i class="co bl"></i><i class="co br"></i><svg class="lolmap boardmap" viewBox="0 0 100 100" aria-hidden="true"></svg><div class="board-btns" id="hBoard"></div></div>
        </div>
      </section>
      <section class="z z-right" aria-label="Achats et rappels">
        <div class="zh" id="hBuyH">Achète ensuite</div>
        <div class="buy" id="hBuy"></div>
        <div class="path" id="hPath"></div>
        <div class="zh" id="hPhaseH">Maintenant</div>
        <ul class="phase-l" id="hPhaseL"></ul>
        ${L === 'adv' && c.spikes?.length ? `<div class="zh">Power spikes</div><div class="spikes" id="hSpikes"></div>` : ''}
        <div class="zh">3 rappels clés</div>
        <ol class="keys3">${c.keys.map(k => `<li>${c.rich(k)}</li>`).join('')}</ol>
      </section>
    </div>`;
    c.drawBoard(root.querySelector("svg.boardmap"));
    bind();
    fit();
    clearInterval(timer);
    timer = setInterval(() => tick(false), 250);
    tick(true);
  }

  // Le HUD est dessiné pour 1920 × 1080 puis mis à l'échelle de l'écran : rien ne défile, en 1080p comme en 1440p.
  function fit() {
    const z = Math.max(.5, Math.min(innerWidth / 1920, innerHeight / 1080));
    document.body.style.setProperty('--hz', z.toFixed(4));
  }

  function bind() {
    root.querySelector('#hPlay').addEventListener('click', () => {
      if (st.running) { st.paused = now(); st.running = false; }
      else { st.start = Date.now() - st.paused * 1000; st.running = true; }
      save(st); tick(true);
    });
    root.querySelectorAll('[data-dt]').forEach(b => b.addEventListener('click', () => setTime(now() + +b.dataset.dt)));
    // Remise à zéro en deux clics (pas de fenêtre du navigateur)
    const rb = root.querySelector('#hReset');
    rb.addEventListener('click', () => {
      if (!rb.classList.contains('arm')) { rb.classList.add('arm'); rb.firstElementChild.textContent = 'Sûr ?'; setTimeout(() => { rb.classList.remove('arm'); rb.firstElementChild.textContent = '⟲'; }, 3000); return; }
      st = { start: null, paused: 0, running: false, kills: {} }; save(st); ctx.resetBought();
      rb.classList.remove('arm'); rb.firstElementChild.textContent = '⟲'; tick(true);
    });
    // Régler l'heure : clic sur le chrono → champ « m:ss », Entrée pour valider
    const tb = root.querySelector('#hTime');
    tb.addEventListener('click', () => {
      const inp = document.createElement('input');
      inp.className = 'gtime-in'; inp.value = fmt(now()); inp.setAttribute('aria-label', 'Heure de la partie, minutes:secondes');
      tb.hidden = true; tb.after(inp); inp.focus(); inp.select();
      let fin = false;
      const done = ok => { if (fin) return; fin = true; if (ok) { const v = inp.value.trim(); const s = parseT(v) ?? (/^\d+$/.test(v) ? +v * 60 : null); if (s != null) setTime(s); } inp.remove(); tb.hidden = false; };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); });
      inp.addEventListener('blur', () => done(true));
    });
    root.querySelector('#hBoard').addEventListener('click', e => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      const k = b.dataset.k, t = now();
      if (k === 'pit') { const p = pitState(D(), t); st.kills['pit:' + p.sub] = t; }
      else st.kills[k] = t;
      save(st); tick(true);
    });
    root.querySelector('#hBoard').addEventListener('contextmenu', e => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      e.preventDefault();
      const k = b.dataset.k;
      if (k === 'pit') { for (const s of ['baron', 'herald', 'grubs']) if (st.kills['pit:' + s] != null) { delete st.kills['pit:' + s]; break; } }
      else delete st.kills[k];
      save(st); tick(true);
    });
    root.querySelector('#hPath').addEventListener('click', e => {
      const b = e.target.closest('[data-buy]'); if (!b) return;
      ctx.toggleBought(+b.dataset.buy); renderBuy();
    });
    root.querySelector('#hBuy').addEventListener('click', e => {
      const b = e.target.closest('[data-buy]'); if (!b) return;
      ctx.toggleBought(+b.dataset.buy); renderBuy();
    });
    root.querySelectorAll('.board-side [data-side]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.side === ctx.side); b.addEventListener('click', () => ctx.setSide(b.dataset.side)); });
    if (!bind.done) { addEventListener('resize', fit); bind.done = true; }
  }
  let _D = null;
  const D = () => _D || (_D = defs(ctx.timers));

  // Entités du plateau (positions sur la carte 100 × 100)
  function entities() {
    const side = ctx.side, foe = side === 'b' ? 'r' : 'b', L = ctx.level;
    const list = [];
    if (ctx.isJungle) {
      for (const k of ['red', 'blue', 'gromp', 'wolf', 'rap', 'krug']) list.push({ k: `${k}@${side}`, base: k, p: ctx.campPos(side, k), mine: true });
      if (L === 'adv') for (const k of ['red', 'blue']) list.push({ k: `${k}@${foe}`, base: k, p: ctx.campPos(foe, k), foe: true });
      list.push({ k: 'scut@t', base: 'scut', p: ctx.campPos('t', 'scut') }, { k: 'scut@d', base: 'scut', p: ctx.campPos('d', 'scut') });
    }
    list.push({ k: 'drag', base: 'drag', p: ctx.campPos('d', 'drag') }, { k: 'pit', base: 'pit', p: ctx.campPos('t', 'baron') });
    return list;
  }

  // Ce qui compte pour ce rôle (colonne « hl » de timers.json) → candidats pour « la prochaine chose à faire »
  function candidates(t) {
    const Dd = D(), side = ctx.side, hl = id => ctx.timers.list.find(x => x.id === id)?.hl.includes(ctx.role);
    const out = [];
    if (ctx.isJungle) {
      const r = stateOf(`red@${side}`, Dd, t), b = stateOf(`blue@${side}`, Dd, t);
      if (Math.abs(r.at - b.at) < 2) out.push({ n: 'Tes buffs', icon: 'red', at: r.at, up: r.up, id: 'buffs' });
      else { out.push({ n: 'Ton Red', icon: 'red', at: r.at, up: r.up, id: 'buffs' }); out.push({ n: 'Ton Blue', icon: 'blue', hue: 'blue', at: b.at, up: b.up, id: 'buffs' }); }
      if (ctx.level === 'adv') {
        const foe = side === 'b' ? 'r' : 'b';
        for (const k of ['red', 'blue']) { const s = stateOf(`${k}@${foe}`, Dd, t); if (st.kills[`${k}@${foe}`] != null) out.push({ n: `${k === 'red' ? 'Red' : 'Blue'} ennemi`, icon: k, hue: k === 'blue' ? 'blue' : '', at: s.at, up: s.up, id: 'buffs', foe: true }); }
      }
      const s1 = stateOf('scut@t', Dd, t), s2 = stateOf('scut@d', Dd, t);
      const sc = s1.at <= s2.at ? s1 : s2;
      if (!(sc.up && t - sc.at > 45)) out.push({ n: 'Crabes', icon: 'camp', hue: 'teal', at: sc.at, up: sc.up, id: 'scut' });
    }
    if (hl('drag')) { const s = stateOf('drag', Dd, t); out.push({ n: 'Dragon', icon: 'dragon', at: s.at, up: s.up, id: 'drag' }); }
    // Nid du Baron : chaque monstre a son propre timer (les Larves et le Héraut partent à heure fixe)
    const k = st.kills;
    for (const id of ['grubs', 'herald']) if (hl(id) && k['pit:' + id] == null && t <= Dd[id].until) out.push({ n: Dd[id].n, icon: Dd[id].icon, at: Dd[id].first, up: t >= Dd[id].first, id });
    if (hl('baron')) { const at = k['pit:baron'] != null ? k['pit:baron'] + Dd.baron.re : Dd.baron.first; out.push({ n: 'Baron', icon: 'baron', at, up: t >= at, id: 'baron' }); }
    if (hl('plates') && t < Dd.plates.first) out.push({ n: 'Fin des plaques', short: 'Plaques', icon: 'tower', at: Dd.plates.first, up: false, id: 'plates', fall: true });
    // Un objectif en vie depuis plus d'une minute passe derrière les timers (il reste dans la file et sur la carte)
    const key = o => o.up && t - o.at > 60 ? 1e6 + o.at : o.at;
    return out.filter(o => o.at !== Infinity).sort((a, b) => key(a) - key(b));
  }
  const tone = r => r > 60 ? 'ok' : r > 20 ? 'soon' : 'now';
  const TONE_TXT = { ok: 'Tu as le temps', soon: 'Prépare-toi', now: 'Maintenant' };

  function tick(force) {
    if (!root || !root.isConnected) { clearInterval(timer); return; }
    const t = now();
    const sig = Math.floor(t) + '|' + st.running + '|' + JSON.stringify(st.kills) + '|' + ctx.side;
    if (!force && sig === lastSig) return;
    lastSig = sig;
    root.querySelector('#hTime').textContent = fmt(t);
    const play = root.querySelector('#hPlay span');
    play.textContent = st.running ? 'Pause' : (t > 0 ? 'Reprendre' : 'Démarrer');
    root.querySelector('#hPlay').classList.toggle('hx-primary', !st.running);
    const started = st.running || t > 0;
    const ph = !started ? 'pre' : t < 840 ? 'early' : t < 1500 ? 'mid' : 'late';
    const PH = { pre: 'Avant la partie', early: 'Début de partie', mid: 'Milieu de partie', late: 'Fin de partie' };
    const pEl = root.querySelector('#hPhase'); pEl.textContent = PH[ph]; pEl.dataset.ph = ph;
    // Prochaine chose à faire
    const next = root.querySelector('#hNext'), queue = root.querySelector('#hQueue');
    if (!started) {
      next.className = 'next pre';
      next.innerHTML = `<button class="startbig" id="hStart"><span class="sb-t">Lance le chrono</span><span class="sb-s">au début de la partie (0:00)</span></button>`;
      next.querySelector('#hStart').addEventListener('click', () => root.querySelector('#hPlay').click());
      queue.innerHTML = '';
    } else {
      const c = candidates(t);
      const top = c[0];
      if (top) {
        const r = top.at - t, tn = top.up ? 'now' : tone(r);
        next.className = 'next ' + tn;
        const action = ctx.action(top.id);
        next.innerHTML = `<img class="nx-ic${top.hue ? ' hue-' + top.hue : ''}" src="img/minimap/${top.icon}.png" alt="">
          <div class="nx-t"><span class="nx-n">${esc(top.n)}</span><span class="nx-c">${top.up ? (top.fall ? 'Tombées' : 'Maintenant') : fmt(r)}</span>
          <span class="nx-a"><b>${TONE_TXT[tn]}</b>${action ? ' · ' + esc(action) : ''}</span></div>`;
      } else { next.className = 'next ok'; next.innerHTML = '<div class="nx-t"><span class="nx-n">Rien d\'urgent</span><span class="nx-a">Farm, vision, et regarde la mini-carte</span></div>'; }
      queue.innerHTML = c.slice(1, 4).map(o => { const r = o.at - t, tn = o.up ? 'now' : tone(r); return `<div class="q ${tn}"><img class="${o.hue ? 'hue-' + o.hue : ''}" src="img/minimap/${o.icon}.png" alt=""><span>${esc(o.short || o.n)}</span><b>${o.up ? 'en vie' : fmt(r)}</b></div>`; }).join('');
    }
    // Plateau : camps et objectifs cliquables
    const Dd = D();
    root.querySelector('#hBoard').innerHTML = entities().map(e => {
      const s = e.base === 'pit' ? pitState(Dd, t) : stateOf(e.k, Dd, t);
      const d = s.d, r = s.at - t, up = s.up;
      const cls = !started ? 'idle' : up ? 'up' : tone(r);
      const lbl = !started ? fmt(d.first) : up ? '' : fmt(r);
      return `<button class="bt ${cls}${e.foe ? ' foe' : ''}${e.base === 'pit' || e.base === 'drag' ? ' big' : ''}" data-k="${e.k}" style="left:${e.p[0]}%;top:${e.p[1]}%" title="${esc(d.n)}${e.foe ? ' ennemi' : ''} : clic = tué maintenant, clic droit = annuler">
        <img class="${d.hue ? 'hue-' + d.hue : ''}" src="img/minimap/${d.icon}.png" alt=""><span>${lbl}</span></button>`;
    }).join('');
    // Phase de jeu
    const lines = ctx.phase[ph === 'pre' ? 'early' : ph] || [];
    root.querySelector('#hPhaseH').textContent = ph === 'pre' ? 'Au début' : PH[ph];
    root.querySelector('#hPhaseL').innerHTML = lines.map(x => `<li>${ctx.rich(x)}</li>`).join('');
    renderBuy(ph);
  }

  function renderBuy(ph) {
    ph = ph || (st.running || now() > 0 ? 'x' : 'pre');
    const b = ctx.build, buy = root.querySelector('#hBuy'), path = root.querySelector('#hPath'), h = root.querySelector('#hBuyH');
    if (!b) { buy.innerHTML = '<p class="nobuild">Onglet « Recommandé » de la boutique</p>'; path.innerHTML = ''; return; }
    if (ph === 'pre') {
      h.textContent = 'Achète au début';
      buy.innerHTML = `<div class="start-row">${b.start.map(id => ctx.itemBig(id, false)).join('')}</div>`;
      path.innerHTML = '';
    } else {
      const seq = b.seq, bought = ctx.bought();
      const nx = seq.find(id => !bought.has(id));
      h.textContent = 'Achète ensuite';
      buy.innerHTML = nx ? ctx.itemBig(nx, true) : '<p class="nobuild">Build terminé</p>';
      path.innerHTML = seq.map(id => `<button class="pslot${bought.has(id) ? ' done' : ''}${id === nx ? ' cur' : ''}" data-buy="${id}" title="${esc(ctx.itemName(id))} : clic = acheté / pas acheté"><img src="${ctx.itemImg(id)}" alt=""></button>`).join('<span class="cb-arrow sm" aria-hidden="true">›</span>');
      const sp = root.querySelector('#hSpikes');
      if (sp) sp.innerHTML = ctx.spikes.map(([q, x, it]) => `<span class="spk-chip${it && it === nx ? ' hot' : ''}">${it ? `<img src="${ctx.itemImg(it)}" alt="">` : ''}<b>${esc(q)}</b>${esc(x)}</span>`).join('');
    }
  }

  function stop() { clearInterval(timer); root = null; }
  return { render, stop, fit };
})();
