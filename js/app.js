/* Moteur de LoL Anything : charge les données JSON et construit le guide champion + rôle,
   avec une interface inspirée du client League of Legends. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const ROLE_LABEL = { top: 'Top', jungle: 'Jungle', mid: 'Mid', adc: 'ADC', support: 'Support' };
  const ROLE_NAV = { top: 'Top', jungle: 'Jungle', mid: 'Mid', adc: 'ADC', support: 'Support' };
  const ROLE_ICON = { top: 'top', jungle: 'jungle', mid: 'middle', adc: 'bottom', support: 'utility' };
  const ROLES = ['top', 'jungle', 'mid', 'adc', 'support'];
  const REGION = { freljord: 'Freljord', ionia: 'Ionia', shurima: 'Shurima', noxus: 'Noxus', 'mount-targon': 'Mont Targon', void: 'Le Néant', zaun: 'Zaun', piltover: 'Piltover', 'bandle-city': 'Bandle', 'shadow-isles': 'Îles obscures', demacia: 'Demacia', bilgewater: 'Bilgewater', ixtal: 'Ixtal', unaffiliated: 'Runeterra' };
  const DEFAULT_ORDER = 'AZEAARAZAZRZZEEREE';
  const GOLD = 'img/ui/goldicon.png';
  const LS = { champ: 'lolguide-champ', role: 'lolguide-role', side: 'lolguide-side', compact: 'lolguide-compact', level: 'lolguide-level' };
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
  };
  const cache = {};
  const getJSON = url => cache[url] || (cache[url] = fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); }));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const roleIcon = (r, light) => `img/position/position-${ROLE_ICON[r]}${light ? '-light' : ''}.svg`;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const S = { champs: [], meta: null, common: null, timers: null, items: {}, summs: {}, champ: null, role: null, side: 'b', level: 'deb', dd: null, guide: null, tpl: null };

  /* ---------- Chargement ---------- */
  async function init() {
    try {
      [S.champs, S.meta, S.common, S.timers, S.items, S.summs] = await Promise.all(
        ['champions', 'meta', 'common', 'timers', 'items', 'summoners'].map(n => getJSON(`data/${n}.json`)));
    } catch (e) {
      $('guide').innerHTML = `<div class="w"><div class="err"><b>Impossible de charger les données.</b><br>Ouvre la page avec le petit serveur local (voir le fichier LISEZMOI.md) : un double-clic sur index.html ne suffit pas, le navigateur bloque la lecture des fichiers de données.<br><small>${esc(e.message)}</small></div></div>`;
      return;
    }
    S.side = store.get(LS.side) === 'r' ? 'r' : 'b';
    setLevel(store.get(LS.level), true);
    document.querySelectorAll('#lvl [data-lvl]').forEach(b => b.addEventListener('click', () => setLevel(b.dataset.lvl)));
    setupPicker();
    setupTooltips();
    $('compactBtn').addEventListener('click', () => setCompact(!document.body.classList.contains('compact')));
    if (store.get(LS.compact) === '1') setCompact(true, true);
    $('footer').textContent = S.common.footer;
    const saved = S.champs.find(c => c.id === store.get(LS.champ)) || S.champs.find(c => c.id === 'Trundle') || S.champs[0];
    const savedRole = store.get(LS.role);
    await select(saved.id, saved.roles.includes(savedRole) ? savedRole : saved.roles[0]);
  }

  async function select(id, role) {
    const c = S.champs.find(x => x.id === id);
    if (!c) return;
    role = c.roles.includes(role) ? role : c.roles[0];
    const sameChamp = S.champ?.id === id;
    S.champ = c; S.role = role;
    store.set(LS.champ, id); store.set(LS.role, role);
    $('pickName').textContent = c.name;
    $('pickFace').innerHTML = `<img src="${c.img}" alt="">`;
    if (!sameChamp) setSplash(c.splash);
    try {
      const [dd, tpl, guide] = await Promise.all([
        getJSON(`data/ddragon/${id}.json`),
        getJSON(`data/roles/${role}.json`),
        c.guide ? getJSON(`data/guides/${id}.json`).catch(() => null) : Promise.resolve(null)
      ]);
      if (S.champ.id !== id || S.role !== role) return; // une autre sélection a eu lieu entre-temps
      S.dd = dd; S.tpl = tpl; S.guide = guide?.roles?.[role] || null; S.guideMeta = guide;
      render();
    } catch (e) {
      $('guide').innerHTML = `<div class="w"><div class="err">Erreur de chargement : ${esc(e.message)}</div></div>`;
    }
  }

  /* ---------- Splash art avec fondu (seul le splash du champion affiché est chargé) ---------- */
  let splashFront = 'splashA', splashToken = 0;
  function setSplash(url) {
    const token = ++splashToken;
    const back = $(splashFront === 'splashA' ? 'splashB' : 'splashA'), front = $(splashFront);
    back.classList.remove('on');
    back.src = url;
    const show = () => {
      if (token !== splashToken) return;
      back.classList.add('on'); front.classList.remove('on');
      splashFront = back.id;
    };
    (back.decode ? back.decode() : Promise.resolve()).then(show, show);
  }

  /* ---------- Sélecteur de champion (façon sélection des champions) ---------- */
  const PK = { filter: 'all', sel: null, selRole: null, list: [], hook: null };
  function setupPicker() {
    const dlg = $('picker'), grid = $('pkGrid'), input = $('pkInput');
    $('pickBtn').addEventListener('click', openPicker);
    $('pkClose').addEventListener('click', () => closePicker());
    dlg.addEventListener('click', e => { if (e.target === dlg) closePicker(); });
    dlg.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); closePicker(); }
      if (e.key === 'Tab') trapFocus(e, dlg);
    });
    $('pkFilter').innerHTML = `<button class="pk-fb" data-r="all" aria-pressed="true" title="Tous les postes"><span class="pk-all">Tous</span></button>` +
      ROLES.map(r => `<button class="pk-fb" data-r="${r}" aria-pressed="false" title="${ROLE_LABEL[r]}" aria-label="${ROLE_LABEL[r]}"><img src="${roleIcon(r)}" alt=""><img class="lit" src="${roleIcon(r, true)}" alt=""></button>`).join('');
    $('pkFilter').addEventListener('click', e => {
      const b = e.target.closest('[data-r]'); if (!b) return;
      PK.filter = b.dataset.r;
      $('pkFilter').querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b));
      renderGrid();
    });
    input.addEventListener('input', renderGrid);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && PK.list[0]) { e.preventDefault(); preview(PK.list[0].id); confirmPick(); }
      if (e.key === 'ArrowDown' && PK.list[0]) { e.preventDefault(); focusTile(0); }
    });
    grid.addEventListener('click', e => { const li = e.target.closest('li[data-id]'); if (li) { preview(li.dataset.id); li.focus(); } });
    grid.addEventListener('dblclick', e => { const li = e.target.closest('li[data-id]'); if (li) { preview(li.dataset.id); confirmPick(); } });
    grid.addEventListener('keydown', e => {
      const li = e.target.closest('li[data-id]'); if (!li) return;
      const tiles = [...grid.querySelectorAll('li[data-id]')], i = tiles.indexOf(li);
      const cols = Math.max(1, tiles.filter(t => t.offsetTop === tiles[0].offsetTop).length);
      const go = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (go) { e.preventDefault(); if (e.key === 'ArrowUp' && i < cols) input.focus(); else focusTile(Math.min(tiles.length - 1, Math.max(0, i + go))); }
      else if (e.key === 'Enter') { e.preventDefault(); preview(li.dataset.id); confirmPick(); }
      else if (e.key === ' ') { e.preventDefault(); preview(li.dataset.id); }
    });
    $('pkSel').addEventListener('click', e => {
      const r = e.target.closest('[data-role]');
      if (r) { PK.selRole = r.dataset.role; renderSel(); return; }
      if (e.target.closest('#pkOk')) confirmPick();
    });
  }
  function trapFocus(e, root) {
    const f = [...root.querySelectorAll('button,input,[tabindex="0"]')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function openPicker() {
    const dlg = $('picker');
    PK.sel = S.champ?.id; PK.selRole = S.role;
    $('pkInput').value = '';
    renderGrid(); renderSel();
    dlg.hidden = false;
    document.body.classList.add('pk-open');
    requestAnimationFrame(() => {
      dlg.classList.add('open');
      const cur = $('pkGrid').querySelector('li[aria-selected="true"]');
      if (cur) cur.scrollIntoView({ block: 'center' });
      $('pkInput').focus();
    });
  }
  function closePicker() {
    const dlg = $('picker');
    dlg.classList.remove('open');
    document.body.classList.remove('pk-open');
    setTimeout(() => { dlg.hidden = true; }, reduceMotion.matches ? 0 : 180);
    $('pickBtn').focus();
    const h = PK.hook; PK.hook = null; h?.onClose?.(); // page d'accueil : fermeture sans choix
  }
  function renderGrid() {
    const q = norm($('pkInput').value);
    PK.list = S.champs.filter(c => (PK.filter === 'all' || c.roles.includes(PK.filter)) && (!q || norm(c.name).includes(q) || norm(c.id).includes(q)));
    if (q) PK.list.sort((a, b) => norm(b.name).startsWith(q) - norm(a.name).startsWith(q));
    $('pkGrid').innerHTML = PK.list.length ? PK.list.map(c => `<li role="option" data-id="${c.id}" tabindex="-1" aria-selected="${c.id === PK.sel}" title="${esc(c.name)} · ${c.roles.map(r => ROLE_LABEL[r]).join(', ')}"><span class="pk-ic"><img src="${c.img}" alt="" loading="lazy" width="120" height="120"></span><span class="pk-n">${esc(c.name)}</span></li>`).join('') : '<li class="pk-empty">Aucun champion trouvé.</li>';
    const first = $('pkGrid').querySelector('li[aria-selected="true"]') || $('pkGrid').querySelector('li[data-id]');
    if (first) first.tabIndex = 0;
  }
  function focusTile(i) {
    const tiles = [...$('pkGrid').querySelectorAll('li[data-id]')];
    tiles.forEach(t => { t.tabIndex = -1; });
    if (tiles[i]) { tiles[i].tabIndex = 0; tiles[i].focus(); tiles[i].scrollIntoView({ block: 'nearest' }); }
  }
  function preview(id) {
    const c = S.champs.find(x => x.id === id); if (!c) return;
    if (PK.sel !== id) PK.selRole = (PK.filter !== 'all' && c.roles.includes(PK.filter)) ? PK.filter : c.roles[0];
    PK.sel = id;
    $('pkGrid').querySelectorAll('li[data-id]').forEach(li => li.setAttribute('aria-selected', li.dataset.id === id));
    renderSel();
  }
  function renderSel() {
    const c = S.champs.find(x => x.id === PK.sel);
    if (!c) { $('pkSel').innerHTML = '<p class="pk-hint">Clique sur un portrait.</p>'; return; }
    $('pkSel').innerHTML = `<div class="pk-portrait"><img src="${c.loading}" alt="" width="308" height="560"></div>
      <div class="pk-name">${esc(c.name)}</div><div class="pk-title">${esc(c.title)}</div>
      <div class="pk-roleh">Choisis ton poste</div>
      <div class="rolepick" role="radiogroup" aria-label="Poste">${c.roles.map((r, i) => `<button class="rp" role="radio" data-role="${r}" aria-checked="${r === PK.selRole}" title="${ROLE_LABEL[r]}${i === 0 ? ' (le plus joué)' : ''}"><img src="${roleIcon(r)}" alt=""><img class="lit" src="${roleIcon(r, true)}" alt=""><span>${ROLE_LABEL[r]}</span>${i === 0 && c.roles.length > 1 ? '<small>le plus joué</small>' : ''}</button>`).join('')}</div>
      <button class="hx hx-primary" id="pkOk"><span>Valider</span></button>`;
  }
  function confirmPick() {
    if (!PK.sel) return;
    const id = PK.sel, role = PK.selRole, h = PK.hook;
    PK.hook = null; closePicker();
    if (h?.onPick) return h.onPick(id, role); // parcours lancé depuis la page d'accueil
    window.Lore?.leave();
    select(id, role);
  }

  /* ---------- Infobulles (façon jeu) ---------- */
  function setupTooltips() {
    const tip = $('tip');
    let cur = null;
    const show = el => {
      const html = el.getAttribute('data-tip'); if (!html) return;
      cur = el;
      tip.innerHTML = html; tip.hidden = false;
      const r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
      let x = r.left + r.width / 2 - t.width / 2, y = r.top - t.height - 10;
      if (y < 8) y = r.bottom + 10;
      x = Math.max(8, Math.min(innerWidth - t.width - 8, x));
      if (y + t.height > innerHeight - 8) y = Math.max(8, innerHeight - t.height - 8);
      tip.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      tip.classList.add('on');
    };
    const hide = () => { cur = null; tip.classList.remove('on'); tip.hidden = true; };
    document.addEventListener('mouseover', e => { const el = e.target.closest('[data-tip]'); if (el && el !== cur) show(el); else if (!el && cur) hide(); });
    document.addEventListener('focusin', e => { const el = e.target.closest('[data-tip]'); if (el) show(el); else if (cur) hide(); });
    document.addEventListener('focusout', e => { if (cur && e.target === cur) hide(); });
    addEventListener('scroll', () => { if (cur) hide(); }, { passive: true });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) hide(); });
  }

  function setCompact(on, silent) {
    document.body.classList.toggle('compact', on);
    $('compactBtn').setAttribute('aria-pressed', on);
    $('compactBtn').firstElementChild.textContent = on ? 'Guide complet' : 'Mode compact';
    store.set(LS.compact, on ? '1' : '0');
    if (!silent && S.tpl) { if (on) renderCompact(); else window.HUD?.stop(); window.scrollTo(0, 0); }
  }

  /* ---------- Niveau : Débutant / Avancé ---------- */
  function setLevel(l, silent) {
    S.level = l === 'adv' ? 'adv' : 'deb';
    store.set(LS.level, S.level);
    document.body.dataset.level = S.level;
    document.querySelectorAll('#lvl [data-lvl]').forEach(b => b.setAttribute('aria-checked', b.dataset.lvl === S.level));
    if (!silent && S.tpl) render();
  }
  const V2 = () => S.guide?.v2 || null;

  /* ---------- Outils de rendu ---------- */
  const T = s => String(s ?? '')
    .replaceAll('{champ}', esc(S.dd.name))
    .replaceAll('{role}', ROLE_LABEL[S.role])
    .replaceAll('{roleWhere}', S.tpl.roleWhere)
    .replaceAll('{summoners}', summoners().map(id => `<b>${esc(S.summs[id]?.name || id)}</b>`).join(' et '));
  const summoners = () => S.guide?.summoners || S.tpl.summoners;
  const frame = (id, title, body, kicker) => `<section id="${id}" class="w"><div class="panel">${kicker ? `<div class="kicker">${kicker}</div>` : ''}<h2>${title}</h2>${body}</div></section>`;
  const firstSentences = (s, max = 230) => { if (s.length <= max) return s; const cut = s.slice(0, max); const i = cut.lastIndexOf('. '); return (i > 80 ? cut.slice(0, i + 1) : cut + '…'); };
  const order = () => S.guide && S.guide.order === '' ? '' : (S.guide?.order && S.guide.order.length === 18) ? S.guide.order : DEFAULT_ORDER;
  const prioKey = o => { if (!o) return ''; const n = {}; [...o.slice(0, 9)].forEach(k => { if (k !== 'R') n[k] = (n[k] || 0) + 1; }); return Object.entries(n).sort((a, b) => b[1] - a[1])[0][0]; };
  const fmtNum = x => String(x).replace(/\./g, ',');
  const attr = s => esc(s).replace(/'/g, '&#39;');

  /* Textes enrichis des fiches : [[terme]] → mot du lexique avec infobulle, {i:ID} → objet, {c:Id} → champion */
  let LEXI = null;
  function lexIndex() {
    if (LEXI) return LEXI;
    LEXI = new Map();
    for (const [, t, alias, def] of S.common.lexique) [t, ...String(alias || '').split(/,\s*/)].filter(Boolean).forEach(k => { if (!LEXI.has(norm(k))) LEXI.set(norm(k), [t, def]); });
    return LEXI;
  }
  const lexTip = e => `<b class="tp-name">${esc(e[0])}</b><span class="tp-key">Lexique</span><p>${esc(e[1])}</p>`;
  const R = s => T(s)
    .replace(/\[\[(?:([^\]|]+)\|)?([^\]]+)\]\]/g, (m, a, b) => { const e = lexIndex().get(norm(b)); const txt = a || b; return e ? `<button type="button" class="lx" data-tip="${attr(lexTip(e))}">${txt}</button>` : txt; })
    .replace(/\{i:(\d+)\}/g, (m, id) => { const it = S.items[id]; return it ? `<span class="ii" tabindex="0" data-tip="${attr(itemTip(it))}"><img src="${it.img}" alt="">${esc(it.name)}</span>` : ''; })
    .replace(/\{c:([A-Za-z]+)\}/g, (m, id) => { const c = S.champs.find(x => x.id === id); return c ? `<span class="ci"><img src="${c.img}" alt="">${esc(c.name)}</span>` : id; });
  const plain = s => String(s ?? '').replace(/\[\[(?:([^\]|]+)\|)?([^\]]+)\]\]/g, (m, a, b) => a || b)
    .replace(/\{i:(\d+)\}/g, (m, id) => S.items[id]?.name || '').replace(/\{c:([A-Za-z]+)\}/g, (m, id) => S.champs.find(x => x.id === id)?.name || id).replace(/<[^>]+>/g, '');
  const words6 = s => { const w = plain(s).split(/[.:;!?]/)[0].trim().split(/\s+/); return w.slice(0, 6).join(' ') + (w.length > 6 ? '…' : ''); };

  // Une touche de combo : icône du sort avec sa lettre (A Z E R), sort d'invocateur (D F, FL = Flash) ou attaque de base (AA)
  function tokenHTML(tk, big) {
    const sp = Object.fromEntries(spellList().map(s => [s.key, s])), sm = summonerList();
    let img = '', key = tk, name = '';
    if (sp[tk]) ({ img, name } = sp[tk]);
    else if (tk === 'FL' || tk === 'D' || tk === 'F') { const s = tk === 'FL' ? (sm.find(x => x.id === 'SummonerFlash') || sm[0]) : sm.find(x => x.key === tk); ({ img, key, name } = s); }
    else if (tk === 'AA') name = 'Attaque de base';
    return `<span class="tk${big ? ' big' : ''}${tk === 'AA' ? ' aa' : ''}" title="${attr(name)}">${img ? `<img src="${img}" alt="">` : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 16 8M14 4l6 6M3 21l3-.5-2.5-2.5z" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>'}<b>${key}</b></span>`;
  }
  const comboKeys = k => k.split(/\s+/).map((tk, i) => (i ? '<span class="cb-arrow" aria-hidden="true">›</span>' : '') + tokenHTML(tk)).join('');

  function spellList() {
    const g = S.guide?.spells || {};
    const dd = S.dd;
    const list = [{ key: 'P', label: 'Passif', name: dd.passive.name, img: dd.passive.img, desc: dd.passive.desc }]
      .concat(dd.spells.map(s => ({ key: s.key, label: s.key === 'R' ? 'Ultime · dès le niveau 6' : 'Touche ' + s.key, name: s.name, img: s.img, desc: s.desc, cd: s.cooldown, cost: s.cost })));
    const v = V2()?.spells || {}, L = S.level;
    return list.map(s => ({
      ...s,
      simple: g[s.key]?.simple || firstSentences(s.desc),
      when: g[s.key]?.when || '',
      short: g[s.key]?.short || (g[s.key]?.when ? firstSentences(g[s.key].when.replace(/<[^>]+>/g, ''), 70) : ''),
      use: v[s.key]?.[L]?.[0] || '', trap: v[s.key]?.[L]?.[1] || '', kw: v[s.key]?.kw?.[L === 'adv' ? 1 : 0] || ''
    }));
  }
  function summonerList() {
    const sw = S.guide?.summonersWhen || {};
    return summoners().map((id, i) => {
      const s = S.summs[id] || { name: id, img: '' };
      const strip = t => { t = String(t || '').replace(/^[^:<]{2,40}:\s*/, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
      const when = strip(sw[id] || S.common.summonerWhen[id]);
      return { id, key: i ? 'F' : 'D', name: s.name, img: s.img, desc: s.desc, cd: s.cooldown, when, short: when.replace(/<[^>]+>/g, '').split('. ')[0], kw: S.common.summonerKw?.[id]?.[S.level === 'adv' ? 1 : 0] || '' };
    });
  }
  function costText(s) {
    const pt = S.dd.partype;
    if (!s.cost || /^0(\/0)*$/.test(s.cost) || pt === 'Aucune' || !pt) return 'Sans coût';
    return `${fmtNum(s.cost)} ${pt === 'Mana' ? 'mana' : pt === 'Énergie' ? 'énergie' : pt.toLowerCase()}`;
  }
  function spellTip(s) {
    const stats = s.key === 'P' ? '<span class="tp-stats">Passif : toujours actif</span>'
      : `<span class="tp-stats">${esc(costText(s))}${s.cd ? ` · recharge ${esc(fmtNum(s.cd))} s` : ''}</span>`;
    return `<div class="tp-head"><img src="${s.img}" alt=""><div><b class="tp-name">${esc(s.name)}</b><span class="tp-key">${s.key === 'P' ? 'Passif' : s.key === 'R' ? 'Ultime · touche R' : 'Touche ' + s.key}</span></div></div>${stats}${S.level === 'adv' ? `<p>${esc(firstSentences(s.desc, 200))}</p>` : `<p>${s.simple}</p>`}${s.use ? `<p class="tp-when"><b>${S.level === 'adv' ? 'Usage' : 'Quand'} :</b> ${esc(plain(s.use))}</p>` : s.when && s.key !== 'P' ? `<p class="tp-when"><b>Quand :</b> ${s.when}</p>` : ''}${s.trap ? `<p class="tp-trap"><b>Piège :</b> ${esc(plain(s.trap))}</p>` : ''}`;
  }
  function summTip(s) {
    return `<div class="tp-head"><img src="${s.img}" alt=""><div><b class="tp-name">${esc(s.name)}</b><span class="tp-key">Sort d'invocateur · ${s.key}</span></div></div><span class="tp-stats">Recharge ${esc(fmtNum(s.cd || '?'))} s</span><p>${esc(s.desc || '')}</p><p class="tp-when"><b>Quand :</b> ${s.when}</p>`;
  }
  const hudSlot = (s, tip, cls = '') => `<button class="hud-slot ${cls}" data-tip="${attr(tip)}" aria-label="${attr(s.name)}"><img src="${s.img}" alt="" width="64" height="64"><span class="hud-key">${s.key}</span></button>`;
  function hudBar() {
    const sp = spellList();
    return `<div class="hud" role="group" aria-label="Sorts">
      ${hudSlot(sp[0], spellTip(sp[0]), 'passive')}
      <div class="hud-main">${sp.slice(1).map(s => hudSlot(s, spellTip(s), s.key === 'R' ? 'ult' : '')).join('')}</div>
      <div class="hud-summ">${summonerList().map(s => hudSlot(s, summTip(s), 'summ')).join('')}</div>
    </div>`;
  }
  const kbox = (img, key) => `<span class="k" ${img ? `style="background-image:url('${img}')"` : ''}><b>${key}</b></span>`;

  function itemTip(it) {
    return `<div class="tp-head"><img src="${it.img}" alt=""><div><b class="tp-name">${esc(it.name)}</b><span class="tp-gold"><img src="${GOLD}" alt="">${it.gold}</span></div></div>${it.text ? `<p>${esc(it.text)}</p>` : ''}`;
  }
  const slot = (id, opts = {}) => {
    const it = S.items[id]; if (!it) return '';
    return `<div class="slot" tabindex="0" data-tip="${attr(itemTip(it))}"><span class="slot-ic"><img src="${it.img}" alt="${attr(it.name)}" width="64" height="64" loading="lazy"></span>${it.gold ? `<span class="slot-price"><img src="${GOLD}" alt="">${it.gold}</span>` : ''}${opts.name === false ? '' : `<span class="slot-name">${esc(it.name)}</span>`}</div>`;
  };

  /* ---------- En-tête du champion (façon page Collection) ---------- */
  function renderHero() {
    const c = S.champ, dd = S.dd, tpl = S.tpl;
    const d = Number(c.difficulty) || 0, bars = d <= 3 ? 1 : d <= 7 ? 2 : 3;
    const dl = ['', 'Faible', 'Moyenne', 'Élevée'][bars];
    const region = REGION[c.region];
    $('heroIn').innerHTML = `<div class="hero-txt">
      <div class="eyebrow">Guide ${ROLE_LABEL[S.role]} · ${S.level === 'adv' ? 'Avancé' : 'Débutant'}</div>
      <h1 class="cname">${esc(dd.name)}</h1>
      <div class="ctitle">${esc(dd.title)}</div>
      <div class="cmeta">
        ${region ? `<div class="meta"><span class="ml">Région</span><span class="mv">${esc(region)}</span></div>` : ''}
        <div class="meta"><span class="ml">Poste${c.roles.length > 1 ? 's' : ''}</span>
          <div class="rolepick small" role="radiogroup" aria-label="Choisir le poste">${c.roles.map((r, i) => `<button class="rp" role="radio" data-role="${r}" aria-checked="${r === S.role}" title="${ROLE_LABEL[r]}${i === 0 && c.roles.length > 1 ? ' (le plus joué)' : ''}"><img src="${roleIcon(r)}" alt=""><img class="lit" src="${roleIcon(r, true)}" alt=""><span>${ROLE_LABEL[r]}</span></button>`).join('')}</div></div>
        ${d ? `<div class="meta" title="Difficulté selon Riot : ${d}/10"><span class="ml">Difficulté</span><span class="mv"><span class="diffbars" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= bars ? 'on' : ''}"></i>`).join('')}</span>${dl}</span></div>` : ''}
      </div>
      ${V2() ? `<p class="hero-id">${esc(firstSentences(plain(V2().identity[S.level]), 210))}</p>` : ''}
      ${hudBar()}
    </div>`;
    $('heroIn').querySelectorAll('.rolepick [data-role]').forEach(b => b.addEventListener('click', () => { if (b.dataset.role !== S.role) select(S.champ.id, b.dataset.role); }));
  }

  /* ---------- Rendu du guide complet ---------- */
  // Chaque section est construite à la demande ; l'ordre et les onglets dépendent du niveau (Débutant / Avancé).
  function render() {
    const { dd, tpl, guide } = S;
    const role = S.role, L = S.level, v = V2(), adv = L === 'adv';
    const name = esc(dd.name);
    document.title = `${dd.name} ${ROLE_LABEL[role]} · LoL Anything`;
    renderHero();
    $('badge').innerHTML = `Patch <b>${esc(S.meta.patch)}</b> · données Riot du ${esc(S.meta.updated)} · timers vérifiés le ${esc(S.timers.checked)} · ` +
      (guide ? `guide rédigé pour le patch <b>${esc(S.guideMeta.patch)}</b> (${esc(S.guideMeta.updated)})` : `<span class="warn">guide détaillé pas encore rédigé pour ${name} ${ROLE_LABEL[role]} : contenu de base</span>`) +
      (v ? ` · fiche ${adv ? 'avancée' : 'débutant'} réécrite pour le patch <b>${esc(v.patch)}</b>` : '');

    const outnumbered = guide?.outnumbered || S.common.outnumberedGeneric;
    const o = order(), pk = prioKey(o), b = guide?.build;
    const tp = S.common.tips;
    const col = (title, list) => `<div><h3>${title}</h3><ul>${list.map(x => `<li>${T(x)}</li>`).join('')}</ul></div>`;
    const tl = list => `<ol class="tl">${list.map(([t, p]) => `<li><time>${R(t)}</time><p>${R(p)}</p></li>`).join('')}</ol>`;
    const oldPlan = () => {
      const pn = guide?.planNotes || {};
      return `<ol class="tl">${tpl.plan.map((st, i) => `<li><time>${st.t}</time><p>${st.p}</p>${pn[i] ? `<p class="champtip">➤ <b>Avec ${name} :</b> ${pn[i]}</p>` : ''}</li>`).join('')}</ol><h3>${tpl.extra.title}</h3>${tpl.extra.html}`;
    };
    const spellCard = s => {
      const cls = s.key === 'R' ? 'ult' : s.key === 'P' ? 'passive' : '';
      let body;
      if (v && s.use) {
        body = (adv ? '' : `<p>${s.simple}</p>`) +
          `<p class="when"><b>${adv ? 'Usage' : (s.key === 'P' ? 'Comment en profiter' : 'Quand')} :</b> ${R(s.use)}</p>` +
          `<p class="trap"><b>Piège :</b> ${R(s.trap)}</p>`;
      } else {
        body = `<p>${s.simple}</p>${s.when ? `<p class="when">${s.key === 'P' ? '' : '<b>Quand :</b> '}${s.when}</p>` : `<p class="when note">Conseils d'utilisation pas encore rédigés pour ce champion : essaie le sort dans l'outil d'entraînement.</p>`}`;
      }
      return `<article class="spell"><div class="spell-h">${hudSlot(s, spellTip(s), cls)}<div><span class="sub">${s.label}</span><h3>${esc(s.name)}</h3></div></div>${body}${guide || adv ? `<details><summary>Description officielle</summary>${esc(s.desc)}</details>` : ''}</article>`;
    };

    const SEC = {
      intro: () => `<div class="w intro"><div class="jobs">${tpl.missions.map(([a, bb], i) => `<div class="job"><span class="job-n">${i + 1}</span><b>${a.replace(/^Mission \d+ : /, '')}</b><span>${bb}</span></div>`).join('')}</div></div>`,
      advnote: () => `<div class="w intro"><p class="lead warnbox">La fiche <b>avancée</b> de ${name} ${ROLE_LABEL[role]} n'est pas encore rédigée : voici le contenu de base, sans les sections réservées aux débutants.</p></div>`,
      bases: () => frame('bases', 'Les bases de LoL en 2 minutes', `<div class="basics">${S.common.bases.map(([a, bb]) => `<div><h3>${a}</h3><p>${T(bb)}</p></div>`).join('')}</div>`, 'Pour commencer'),
      touches: () => frame('touches', 'Les touches à connaître', `<p>${S.common.keysIntro}</p><ul class="keys">${S.common.keys.map(([a, bb]) => `<li><span>${a}</span><span>${T(bb)}</span></li>`).join('')}</ul><p class="tip">${S.common.keysTip}</p>`, 'Clavier AZERTY'),
      role: () => frame('role', tpl.whatTitle, tpl.what.map(p => `<p>${p}</p>`).join(''), 'Ton poste'),
      qui: () => {
        if (!adv) return frame('qui', `Qui est ${name} ?`, `<p class="ident">${R(v.identity.deb)}</p><div class="lorebox" id="lorebox"></div>`, 'Identité');
        const sp = v.spikes;
        return frame('qui', `${name} : identité et win condition`, `<p class="ident">${R(v.identity.adv)}</p>
          <div class="spk"><div class="spk-s"><h3>Fenêtre de force</h3><p>${R(sp.strong)}</p></div><div class="spk-w"><h3>Fenêtre de faiblesse</h3><p>${R(sp.weak)}</p></div></div>
          <h3>Power spikes</h3><ol class="spk-list">${sp.list.map(([q, x, it]) => `<li>${it ? slot(it, { name: false }) : '<span class="spk-dot" aria-hidden="true"></span>'}<div><b>${esc(q)}</b><span>${R(x)}</span></div></li>`).join('')}</ol><div class="lorebox" id="lorebox"></div>`, 'Identité');
      },
      carte: () => frame('carte', tpl.map.title, `${tpl.map.intro.map(p => `<p>${p}</p>`).join('')}
        ${v?.route ? `<p class="champtip">➤ <b>Le chemin de ${name} :</b> ${R(v.route[L])}</p>` : ''}
        <p><b>De quel côté es-tu ?</b> Regarde où est ta base sur la mini-carte : en bas à gauche, tu es côté bleu. En haut à droite, côté rouge.</p>
        <div class="mapgrid"><div>${mapBlock(false)}<p class="note">${tpl.map.note}</p></div>
        <div><h3 class="legh">${tpl.map.legendTitle}</h3>${legendHTML(false)}</div></div>`, 'Mini-carte'),
      heures: () => frame('heures', 'Les heures à retenir', `<p>${S.common.timersIntro}</p><div class="scroll"><table class="tt stack"><thead><tr><th>Quoi</th><th>Arrive à</th><th>Revient / part</th><th>En clair, pour toi</th></tr></thead><tbody>${S.timers.list.map(t => `<tr${t.hl.includes(role) ? ' class="hl"' : ''}><td data-l="Quoi">${esc(t.name)}</td><td data-l="Arrive à">${esc(t.spawn)}</td><td data-l="Revient">${esc(t.respawn)}</td><td data-l="Pour toi">${timerNote(t.id)}</td></tr>`).join('')}</tbody></table></div><p class="note">Timers vérifiés pour le patch ${esc(S.timers.patch)} (le ${esc(S.timers.checked)}).</p>`, 'Objectifs'),
      sorts: () => frame('sorts', adv ? `Les sorts de ${name} : usage et pièges` : `Les sorts de ${name}, simplement`, `${v ? '' : guide?.intro ? `<p>${guide.intro}</p>` : `<p>Voici les sorts de ${name}, avec leur nom en français.</p>`}
        <p class="note">Passe la souris sur une icône pour voir l'infobulle, comme en jeu.</p>
        <div class="spells">${spellList().map(spellCard).join('')}
        ${summonerList().map(s => `<article class="spell"><div class="spell-h">${hudSlot(s, summTip(s), 'summ')}<div><span class="sub">Sort d'invocateur</span><h3>${esc(s.name)}</h3></div></div><p class="when"><b>Quand :</b> ${s.when}</p></article>`).join('')}</div>
        ${v ? `<div class="links"><h3>Comment tes sorts se combinent</h3><p>${R(v.links[L])}</p></div>
          <h3 class="legh">${adv ? 'Combos (touches AZERTY)' : 'Tes combos, touche par touche'}</h3><div class="combos">${v.combos.map(c => `<div class="combo"><div class="combo-k">${comboKeys(c.k)}</div><div><b class="combo-n">${esc(c.n)}</b><p>${R(c[L])}</p></div></div>`).join('')}</div>` : ''}
        <h3 class="legh">Quel sort améliorer à chaque niveau ?</h3>
        <p>${adv ? '' : 'À chaque niveau, un petit <b>+</b> apparaît sur tes sorts. Suis simplement ce tableau : '}${guide?.orderText || `<kbd>${pk}</kbd> en priorité, et <kbd>R</kbd> dès que possible (niveaux 6, 11, 16). <span class="note">(Ordre standard : le guide détaillé de ce champion n'est pas encore rédigé.)</span>`}</p>
        ${orderHTML(o, pk)}
        ${!v && guide?.combo ? `<div class="combo-box"><b class="h">Ton combo avec ${name}</b>${guide.combo}</div>` : ''}`, 'Compétences'),
      partie: () => frame('partie', v ? `Ta partie avec ${name}, étape par étape` : 'Ta partie, étape par étape', v
        ? `${tl(v.plan.deb)}<details class="more"><summary>Le déroulé type d'un ${ROLE_LABEL[role]}, pour tous les champions</summary>${oldPlan()}</details>`
        : `${oldPlan()}${guide?.combo ? `<div class="combo-box"><b class="h">Ton combo avec ${name}</b>${guide.combo}</div>` : ''}`, 'Déroulé'),
      plan: () => frame('plan', `Plan de partie de ${name}`, `${tl(v.plan.adv)}
        ${v.waves ? `<h3>Wave management</h3><div class="rows">${v.waves.map(([a, x]) => `<div class="row"><b>${R(a)}</b><p>${R(x)}</p></div>`).join('')}</div>` : ''}
        ${v.pathing ? `<h3>Pathing selon la partie</h3><div class="rows">${v.pathing.map(([a, x]) => `<div class="row"><b>${R(a)}</b><p>${R(x)}</p></div>`).join('')}</div>` : ''}`, 'Macro'),
      achats: () => frame('achats', adv ? `Builds de ${name} selon la partie` : 'La boutique : quoi acheter ?', adv
        ? `${b ? shopHTML(b) : ''}${v ? `<h3>Selon la situation</h3><div class="builds">${v.builds.map(([s, ids, why]) => `<div class="bld"><b class="bld-s">${R(s)}</b><div class="slots">${ids.map(id => slot(id)).join('')}</div><p>${R(why)}</p></div>`).join('')}</div>` : ''}${guide?.runes ? `<p><b>Runes :</b> ${guide.runes}</p>` : ''}
          <p class="note">Objets et runes du patch ${esc(S.guideMeta?.patch || S.meta.patch)}. En cas de doute, l'onglet « Recommandé » est à jour.</p>`
        : `<p>${T(S.common.shopCommon)}</p><p>${tpl.shop}</p>
          ${b ? shopHTML(b) + `<p>${b.text}</p>` : `<p class="note">Liste d'objets pas encore rédigée pour ce champion : suis l'onglet « Recommandé ».</p>`}
          <p>${guide?.runes ? `<b>Les runes</b> (choisies avant la partie) : ${guide.runes} Tu les comprendras plus tard.` : T(S.common.runesCommon)}</p>
          <p class="tip">${S.common.shopTip}</p>
          <p class="note">Les objets et les runes changent à chaque patch. Base donnée pour le patch ${esc(S.guideMeta?.patch || S.meta.patch)} (${esc(S.guideMeta?.updated || S.meta.updated)}). En cas de doute, l'onglet « Recommandé » est toujours à jour.</p>`, adv ? 'Builds' : 'Boutique'),
      matchups: () => {
        const mu = (title, list, cls) => `<div class="mu ${cls}"><h3>${title}</h3><ul>${list.map(([id, x]) => { const c = S.champs.find(z => z.id === id); return `<li><img src="${c?.img}" alt=""><div><b>${esc(c?.name || id)}</b><p>${R(x)}</p></div></li>`; }).join('')}</ul></div>`;
        return frame('matchups', `Matchups de ${name} ${ROLE_LABEL[role]}`, `<div class="mus">${mu('Les 5 plus difficiles', v.matchups.hard, 'hard')}${mu('Les 5 plus faciles', v.matchups.easy, 'easy')}</div>
          <p class="note">Tendances générales : le niveau des joueurs compte plus que le matchup. Les raisons données sont mécaniques, donc valables d'un patch à l'autre.</p>`, 'Matchups');
      },
      synergies: () => frame('synergies', `Synergies de ${name}`, `<div class="syn">${v.synergy.map(([id, x]) => { const c = S.champs.find(z => z.id === id); return `<div class="syn-c"><img src="${c?.img}" alt=""><div><b>${esc(c?.name || id)}</b><p>${R(x)}</p></div></div>`; }).join('')}</div>`, 'Équipe'),
      combat: () => frame('combat', 'Teamfight et placement', `<p class="ident">${R(v.teamfight)}</p>`, 'Teamfight'),
      erreurs: () => frame('erreurs', `Les erreurs typiques sur ${name}`, `<div id="causes">${v.mistakes[L].map(([a, c]) => `<div class="cause"><h3>${R(a)}</h3><p>${R(c)}</p></div>`).join('')}</div>`, 'À éviter'),
      ennemi: () => frame('ennemi', adv ? `Ce que l'ennemi joue contre ${name}` : 'Ce que l\'ennemi va essayer de te faire', `<div class="vs">${v.enemy[L].map(([a, x]) => `<div class="vs-r"><div class="vs-a"><span class="vs-l">${adv ? 'Leur plan' : 'L\'ennemi'}</span>${R(a)}</div><div class="vs-b"><span class="vs-l">${adv ? 'Ta réponse' : 'Ta parade'}</span>${R(x)}</div></div>`).join('')}</div>`, 'Face à toi'),
      conseils: () => frame('conseils', 'Conseils pour progresser', `<p>Des conseils pour tous les ${ROLE_LABEL[role]}, à lire à tête reposée, entre deux parties.</p>
        <div class="tipsec"><h3 class="tipsec-h">${tpl.mistakes.title}</h3><p>${tpl.mistakes.intro}</p><div class="causes">${tpl.mistakes.list.map(([a, c]) => `<div class="cause"><h3>${a}</h3><p>${c}</p></div>`).join('')}</div></div>
        <div class="tipsec"><h3 class="tipsec-h">${T(outnumbered.title)}</h3><p>${T(outnumbered.intro)}</p><div class="cols3"><div><h3>Pour éviter le piège</h3><ul>${outnumbered.avoid.map(x => `<li>${T(x)}</li>`).join('')}</ul></div><div><h3>Si c'est trop tard</h3><ul>${outnumbered.late.map(x => `<li>${T(x)}</li>`).join('')}</ul></div><div><h3>Dans un grand combat à 5 contre 5</h3><p>${T(outnumbered.teamfight)}</p></div></div></div>
        <div class="tipsec"><h3 class="tipsec-h">Tes premières semaines</h3><div class="tips">${col(tp.learn[0], tp.learn[1])}${col('Les bons réflexes', tpl.reflexes)}${col('Les erreurs classiques de débutant', tpl.classic)}${col(tp.mind[0], tp.mind[1])}</div></div>
        <div class="tipsec"><h3 class="tipsec-h">Encore plus de conseils</h3><div class="tips">${tp.more.map(([t, l]) => col(t, l)).join('')}</div></div>`, 'Conseils'),
      lexique: () => frame('lexique', 'Le lexique de LoL', `<p>Les joueurs parlent en abrégé et souvent en anglais. Voici tous les mots que tu vas croiser en partie, dans le chat ou dans les guides. Tape un mot pour le retrouver, ou filtre par thème.</p>
        <div class="lexbar"><label class="pk-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2"/></svg><input id="lexq" type="search" placeholder="Chercher un mot (ex : gank, CC, prio…)" aria-label="Chercher dans le lexique"></label><span id="lexcount"></span></div>
        <div class="chips" id="chips" role="group" aria-label="Thèmes"></div><div id="lexout"></div>`, 'Vocabulaire')
    };
    const NAV = { bases: 'Bases', role: ROLE_NAV[role], qui: 'Identité', carte: 'Carte', heures: 'Timers', sorts: 'Sorts', partie: 'Partie', plan: 'Plan', achats: adv ? 'Builds' : 'Boutique', matchups: 'Matchups', synergies: 'Synergies', combat: 'Teamfight', erreurs: 'Erreurs', ennemi: 'Ennemi', conseils: 'Conseils', lexique: 'Lexique' };
    const ORDER = adv
      ? (v ? ['qui', 'sorts', 'plan', 'carte', 'matchups', 'synergies', 'achats', 'combat', 'erreurs', 'ennemi', 'heures', 'lexique']
        : ['advnote', 'role', 'carte', 'heures', 'sorts', 'partie', 'achats', 'conseils', 'lexique'])
      : (v ? ['intro', 'bases', 'touches', 'role', 'qui', 'carte', 'heures', 'sorts', 'partie', 'achats', 'erreurs', 'ennemi', 'conseils', 'lexique']
        : ['intro', 'bases', 'touches', 'role', 'carte', 'heures', 'sorts', 'partie', 'achats', 'conseils', 'lexique']);
    $('navlinks').innerHTML = ORDER.filter(id => NAV[id]).map(id => `<a href="#${id}" data-sec="${id}">${NAV[id]}</a>`).join('');
    $('guide').innerHTML = ORDER.map(id => SEC[id]()).join('');
    bindSideButtons($('guide'));
    drawMaps();
    setupLexique();
    setupScrollSpy();
    navOverflow();
    window.Lore?.box(S.champ.id);
    if (document.body.classList.contains('compact')) renderCompact();
  }

  function shopHTML(b) {
    const chev = '<span class="chev" aria-hidden="true">›</span>';
    return `<div class="shop">
      <div class="shopcol"><h3 class="shop-h">Au début</h3><div class="slots">${b.start.map(id => slot(id)).join('')}</div></div>
      <div class="shopcol wide"><h3 class="shop-h">Objets principaux, dans l'ordre</h3><div class="slots seq">${b.core.map(id => slot(id)).join(chev)}</div></div>
      <div class="shopcol"><h3 class="shop-h">Bottes</h3><div class="slots">${b.boots.length ? b.boots.map(id => slot(id)).join('') : '<p class="note" style="margin:0">Pas de bottes pour ce champion.</p>'}</div></div>
      ${b.extra?.length ? `<div class="shopcol wide"><h3 class="shop-h">Ensuite, selon la partie</h3><div class="slots">${b.extra.map(id => slot(id)).join('')}</div></div>` : ''}
    </div>`;
  }

  function timerNote(id) {
    const notes = S.tpl.timerNotes || {};
    const obj = S.tpl.objectives[id];
    if (notes[id]) return notes[id];
    if (obj) return obj.short;
    return esc(S.timers.notes[id] || '');
  }

  function orderHTML(o, pk, compact) {
    if (!o) return S.guide?.orderText && compact ? `<p class="note" style="margin:4px 0">${S.guide.orderText}</p>` : '';
    const sp = Object.fromEntries(spellList().map(s => [s.key, s]));
    return `<div class="skgrid${compact ? ' compact' : ''}" role="table" aria-label="Ordre des sorts du niveau 1 à 18">
      <div class="sk-row sk-head" role="row"><span class="sk-ic" role="columnheader">Niv.</span>${[...o].map((_, i) => `<span class="sk-c" role="columnheader">${i + 1}</span>`).join('')}</div>
      ${['A', 'Z', 'E', 'R'].map(k => `<div class="sk-row${k === pk ? ' prio' : ''}${k === 'R' ? ' ult' : ''}" role="row"><span class="sk-ic" role="rowheader"><img src="${sp[k].img}" alt=""><b>${k}</b></span>${[...o].map((x, i) => `<span class="sk-c${x === k ? ' on' : ''}" role="cell">${x === k ? i + 1 : ''}</span>`).join('')}</div>`).join('')}
    </div>`;
  }

  function mapBlock(compact) {
    return `<div class="mm-tabs" role="group" aria-label="Côté de la carte"><button class="hx sm" data-side="b" aria-pressed="false"><span>${compact ? 'Base en bas' : 'Base en bas à gauche'}</span></button><button class="hx sm" data-side="r" aria-pressed="false"><span>${compact ? 'Base en haut' : 'Base en haut à droite'}</span></button></div>
      <div class="minimap"><i class="co tl"></i><i class="co tr"></i><i class="co bl"></i><i class="co br"></i><svg class="lolmap" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Mini-carte de la Faille : ${attr(S.tpl.map.legendTitle)}"></svg></div>
      ${compact ? '' : `<ul class="icons">${LolMap.iconsLegend().map(m => `<li><img src="${m.i}" alt=""${m.hue ? ` class="hue-${m.hue}"` : ''}>${m.n}</li>`).join('')}${S.tpl.map.kind === 'lane' ? `<li><img src="img/minimap/tower.png" alt="" class="hue-blue">Tes tours</li><li><img src="img/minimap/tower.png" alt="">Tours ennemies</li><li><img src="img/minimap/minimap_ward_green_full.png" alt="">Balises</li><li><span class="bushdot"></span>Buissons</li>` : ''}</ul>`}`;
  }

  function legendHTML(compact) {
    const pts = LolMap.legendPoints(S.tpl, S.guide);
    const objs = LolMap.legendObjectives(S.tpl, S.timers);
    const isJ = S.tpl.map.kind === 'jungle';
    let h = `<ol class="leg">${pts.map(p => `<li><span class="num t-${p.type}"><span>${p.n}</span></span><div>${!isJ && !compact ? `<span class="tag">${p.tag}</span>` : ''}${isJ ? `<img class="leg-ic${p.hue ? ' hue-' + p.hue : ''}" src="${p.icon}" alt="">` : ''}<strong>${esc(p.title)}</strong>${p.time && !(compact && /^\d/.test(p.short || '')) ? ` <time>${esc(p.time)}</time>` : ''}<small>${compact ? (p.short || p.text) : p.text}</small>${p.note ? `<small class="champnote">${p.note}</small>` : ''}</div></li>`).join('')}</ol>`;
    h += `<div class="leghead">Les objectifs : quand et quoi faire</div><ol class="leg">${objs.map(o => `<li class="obj"><img class="obj-ic${o.hue ? ' hue-' + o.hue : ''}" src="${o.icon}" alt=""><div><strong>${esc(o.name)}</strong> <time>${esc(o.spawn || '')}${o.back ? ' · ' + esc(o.back) : ''}</time><small>${compact ? o.short : o.text}</small></div></li>`).join('')}</ol>`;
    return h;
  }

  function bindSideButtons(root) {
    root.querySelectorAll('[data-side]').forEach(btn => btn.addEventListener('click', () => {
      S.side = btn.dataset.side; store.set(LS.side, S.side); drawMaps();
    }));
  }
  function drawMaps() {
    const ctx = { guide: S.guide, objs: LolMap.legendObjectives(S.tpl, S.timers) };
    document.querySelectorAll('svg.lolmap:not(.boardmap)').forEach(svg => { LolMap.draw(svg, S.side, S.tpl, ctx); });
    document.querySelectorAll('[data-side]').forEach(b => b.setAttribute('aria-pressed', b.dataset.side === S.side));
  }

  /* ---------- Barre d'onglets trop longue : fondu sur les bords et défilement à la molette ---------- */
  function navOverflow() {
    const n = $('navlinks');
    const upd = () => {
      const o = n.scrollWidth > n.clientWidth + 1;
      n.classList.toggle('ovf-r', o && n.scrollLeft + n.clientWidth < n.scrollWidth - 2);
      n.classList.toggle('ovf-l', o && n.scrollLeft > 2);
    };
    if (!n.dataset.bound) {
      n.dataset.bound = '1';
      n.addEventListener('scroll', upd, { passive: true });
      addEventListener('resize', upd);
      n.addEventListener('wheel', e => { if (n.scrollWidth > n.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { n.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    }
    upd();
  }

  /* ---------- Onglet actif selon la section visible ---------- */
  let spy;
  function setupScrollSpy() {
    spy?.disconnect();
    const links = Object.fromEntries([...document.querySelectorAll('#navlinks a')].map(a => [a.dataset.sec, a]));
    const vis = new Map();
    spy = new IntersectionObserver(es => {
      es.forEach(e => vis.set(e.target.id, e.isIntersecting ? e.intersectionRect.height : 0));
      let best = null, bh = 0;
      vis.forEach((hgt, id) => { if (hgt > bh) { bh = hgt; best = id; } });
      Object.entries(links).forEach(([id, a]) => a.toggleAttribute('aria-current', id === best));
      const nav = $('navlinks'), a = links[best];
      if (a && nav.scrollWidth > nav.clientWidth) {
        const l = a.offsetLeft - nav.offsetLeft, r = l + a.offsetWidth;
        if (l < nav.scrollLeft || r > nav.scrollLeft + nav.clientWidth) nav.scrollTo({ left: l - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    }, { rootMargin: '-80px 0px -40% 0px', threshold: [0, .1, .25, .5, .75, 1] });
    document.querySelectorAll('#guide section[id]').forEach(s => spy.observe(s));
  }

  /* ---------- Lexique (repris de la référence) ---------- */
  function setupLexique() {
    const L = S.common.lexique.map(x => x.map(T));
    const cats = ['Tous', ...new Set(L.map(x => x[0]))];
    let cat = 'Tous';
    const chips = $('chips'), out = $('lexout'), q = $('lexq'), cnt = $('lexcount');
    function renderLex() {
      const t = norm(q.value.trim());
      const rows = L.filter(x => (cat === 'Tous' || x[0] === cat) && (!t || norm(x[1] + ' ' + x[2] + ' ' + x[3]).includes(t)));
      cnt.textContent = rows.length + ' mot' + (rows.length > 1 ? 's' : '');
      const by = {}; rows.forEach(x => (by[x[0]] = by[x[0]] || []).push(x));
      out.innerHTML = Object.keys(by).map(c => `<div class="lexcat"><h3>${c}</h3><dl class="lexgrid">${by[c].map(x => `<div><dt>${x[1]}${x[2] ? `<small>${x[2]}</small>` : ''}</dt><dd>${x[3]}</dd></div>`).join('')}</dl></div>`).join('') || '<p>Aucun mot trouvé.</p>';
      chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cat));
    }
    chips.innerHTML = cats.map(c => `<button class="hx sm" data-c="${c}" aria-pressed="false"><span>${c}</span></button>`).join('');
    chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; renderLex(); } });
    q.addEventListener('input', renderLex);
    renderLex();
  }

  /* ---------- Mode compact (deuxième écran, façon HUD) : voir js/compact.js ---------- */
  function renderCompact() {
    const v = V2(), L = S.level, tpl = S.tpl, g = S.guide, b = g?.build;
    const sp = spellList().filter(s => s.key !== 'P');
    const sm = summonerList();
    // Combo principal : celui de la fiche, sinon les touches citées dans l'ancien combo, sinon A Z E R
    let combo = v?.combos?.[0] ? { tokens: v.combos[0].k.split(/\s+/), name: v.combos[0].n } : null;
    if (!combo) {
      const ks = [...String(g?.combo || '').matchAll(/<kbd>([AZER])<\/kbd>/g)].map(m => m[1]).filter((k, i, a) => k !== a[i - 1]);
      if (ks.length && ks.length < 4 && /attaque|tape/i.test(g?.combo || '')) ks.push('AA');
      combo = { tokens: ks.length ? ks.slice(0, 5) : ['A', 'Z', 'E', 'R'], name: 'Combo de base' };
    }
    // Priorité de montée : ordre dans lequel A, Z, E atteignent le niveau 5
    const o = order(), byKey = Object.fromEntries(spellList().map(s => [s.key, s]));
    let prio = null;
    if (o) {
      const n = { A: 0, Z: 0, E: 0 }, done = [];
      for (const k of o) if (k in n && ++n[k] === 5) done.push(k);
      for (const k of 'AZE') if (!done.includes(k)) done.push(k);
      prio = done.map(k => byKey[k]);
    }
    const cp = v?.compact?.[L] || tpl.compact?.[L] || { early: [], mid: [], late: [], keys: tpl.reminders.slice(0, 3) };
    const bkey = `lolguide-bought-${S.champ.id}-${S.role}`;
    const getBought = () => { try { return new Set(JSON.parse(store.get(bkey) || '[]')); } catch { return new Set(); } };
    const actionOf = id => {
      if (id === 'plates') return L === 'adv' ? 'Plaques prises avant 14:00 = or' : 'Casse les plaques avant';
      const s = tpl.objectives?.[id]?.short || '';
      return plain(s).replace(/^\d+:\d{2}\s*:\s*/, '').replace(/\.$/, '');
    };
    HUD.render($('compact'), {
      level: L, role: S.role, isJungle: S.role === 'jungle', side: S.side, timers: S.timers,
      combo, tokenHTML,
      spells: [...sp, ...sm].map(s => ({ key: s.key, img: s.img, kw: s.kw || words6(s.short || s.when || s.simple) })),
      order: prio,
      phase: cp, keys: cp.keys, spikes: L === 'adv' ? v?.spikes?.list || [] : [],
      rich: x => R(x),
      action: actionOf,
      build: b ? { start: b.start, seq: [b.core[0], b.boots?.[0], ...b.core.slice(1), ...(b.extra || [])].filter(id => id && S.items[id]) } : null,
      bought: getBought,
      toggleBought: id => { const s = getBought(); s.has(id) ? s.delete(id) : s.add(id); store.set(bkey, JSON.stringify([...s])); },
      resetBought: () => store.set(bkey, '[]'),
      itemImg: id => S.items[id]?.img || '', itemName: id => S.items[id]?.name || '',
      itemBig: (id, clickable) => { const it = S.items[id]; if (!it) return ''; return `<${clickable ? `button data-buy="${id}" title="Clique quand c'est acheté"` : 'div'} class="ibig"><img src="${it.img}" alt=""><span class="ibig-t"><b>${esc(it.name)}</b><span class="ibig-g"><img src="${GOLD}" alt="">${it.gold}</span></span></${clickable ? 'button' : 'div'}>`; },
      campPos: LolMap.campPos,
      drawBoard: svg => LolMap.board(svg, S.side, { top: 'top', mid: 'mid', adc: 'bot', support: 'bot' }[S.role]),
      setSide: s => { S.side = s; store.set(LS.side, s); drawMaps(); renderCompact(); }
    });
  }

  window.GuideApp = { select: id => select(id, S.role), pick: (id, role) => select(id, role),
    openPicker: o => { PK.hook = o || null; openPicker(); }, closePicker: () => { PK.hook = null; if (!$('picker').hidden) closePicker(); } };
  init();
})();
