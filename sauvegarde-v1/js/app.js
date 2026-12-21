/* Moteur de la cheat sheet : charge les données JSON et construit le guide champion + rôle. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const ROLE_LABEL = { top: 'Top', jungle: 'Jungle', mid: 'Mid', adc: 'ADC', support: 'Support' };
  const ROLE_NAV = { top: 'Le top', jungle: 'Le jungle', mid: 'Le mid', adc: "L'ADC", support: 'Le support' };
  const DEFAULT_ORDER = 'AZEAARAZAZRZZEEREE';
  const LS = { champ: 'lolguide-champ', role: 'lolguide-role', side: 'lolguide-side', compact: 'lolguide-compact' };
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
  };
  const cache = {};
  const getJSON = url => cache[url] || (cache[url] = fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); }));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const S = { champs: [], meta: null, common: null, timers: null, items: {}, summs: {}, champ: null, role: null, side: 'b', dd: null, guide: null, tpl: null };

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
    setupCombo();
    $('roleSel').addEventListener('change', e => select(S.champ.id, e.target.value));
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
    S.champ = c; S.role = role;
    store.set(LS.champ, id); store.set(LS.role, role);
    renderPicker();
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

  /* ---------- Menu déroulant avec recherche ---------- */
  let active = 0, filtered = [];
  function setupCombo() {
    const btn = $('comboBtn'), panel = $('comboPanel'), input = $('comboInput'), list = $('comboList');
    const open = () => { panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); input.value = ''; filter(); input.focus(); };
    const close = (focusBtn) => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focusBtn) btn.focus(); };
    btn.addEventListener('click', () => panel.hidden ? open() : close());
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); if (filtered[active]) { close(true); select(filtered[active].id); } }
      else if (e.key === 'Escape') close(true);
    });
    list.addEventListener('click', e => { const li = e.target.closest('li[data-id]'); if (li) { close(true); select(li.dataset.id); } });
    document.addEventListener('click', e => { if (!panel.hidden && !$('combo').contains(e.target)) close(); });
    function filter() {
      const q = norm(input.value);
      filtered = S.champs.filter(c => !q || norm(c.name).includes(q) || norm(c.id).includes(q));
      filtered.sort((a, b) => (q && norm(b.name).startsWith(q)) - (q && norm(a.name).startsWith(q)));
      active = Math.max(0, filtered.findIndex(c => c.id === S.champ?.id));
      if (q) active = 0;
      list.innerHTML = filtered.length ? filtered.map((c, i) => `<li role="option" id="opt-${c.id}" data-id="${c.id}" aria-selected="${i === active}"><img src="${c.img}" alt="" loading="lazy" width="36" height="36"><span><b>${esc(c.name)}</b><small>${c.roles.map(r => ROLE_LABEL[r]).join(' · ')}</small></span>${c.guide ? '<span class="star" title="Guide détaillé rédigé">GUIDE ✦</span>' : '<span></span>'}</li>`).join('') : '<li class="combo-empty">Aucun champion trouvé.</li>';
      scrollActive();
    }
    function move(d) {
      if (!filtered.length) return;
      active = (active + d + filtered.length) % filtered.length;
      list.querySelectorAll('li[data-id]').forEach((li, i) => li.setAttribute('aria-selected', i === active));
      scrollActive();
    }
    function scrollActive() {
      const li = list.querySelectorAll('li[data-id]')[active];
      if (li) { li.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', li.id); }
    }
  }

  function renderPicker() {
    const c = S.champ;
    $('comboLabel').innerHTML = `<img src="${c.img}" alt="" width="34" height="34"> ${esc(c.name)}`;
    $('comboLabel').style.cssText = 'display:flex;align-items:center;gap:10px';
    const sel = $('roleSel');
    sel.hidden = c.roles.length < 2;
    sel.innerHTML = c.roles.map((r, i) => `<option value="${r}"${r === S.role ? ' selected' : ''}>${ROLE_LABEL[r]}${i === 0 ? ' (le plus joué)' : ''}</option>`).join('');
    $('champface').innerHTML = `<img src="${c.img}" alt="">`;
  }

  function setCompact(on, silent) {
    document.body.classList.toggle('compact', on);
    $('compactBtn').setAttribute('aria-pressed', on);
    $('compactBtn').textContent = on ? 'Guide complet' : 'Mode compact';
    store.set(LS.compact, on ? '1' : '0');
    if (!silent && S.tpl) { if (on) renderCompact(); window.scrollTo(0, 0); }
  }

  /* ---------- Outils de rendu ---------- */
  const T = s => String(s ?? '')
    .replaceAll('{champ}', esc(S.dd.name))
    .replaceAll('{role}', ROLE_LABEL[S.role])
    .replaceAll('{roleWhere}', S.tpl.roleWhere)
    .replaceAll('{summoners}', summoners().map(id => `<b>${esc(S.summs[id]?.name || id)}</b>`).join(' et '));
  const summoners = () => S.guide?.summoners || S.tpl.summoners;
  const frame = (id, title, body) => `<section id="${id}" class="w"><div class="frame"><h2>${title}</h2>${body}</div></section>`;
  const firstSentences = (s, max = 230) => { if (s.length <= max) return s; const cut = s.slice(0, max); const i = cut.lastIndexOf('. '); return (i > 80 ? cut.slice(0, i + 1) : cut + '…'); };
  const order = () => S.guide && S.guide.order === '' ? '' : (S.guide?.order && S.guide.order.length === 18) ? S.guide.order : DEFAULT_ORDER;
  const prioKey = o => { if (!o) return ''; const n = {}; [...o.slice(0, 9)].forEach(k => { if (k !== 'R') n[k] = (n[k] || 0) + 1; }); return Object.entries(n).sort((a, b) => b[1] - a[1])[0][0]; };

  function spellList() {
    const g = S.guide?.spells || {};
    const dd = S.dd;
    const list = [{ key: 'P', label: 'Passif', name: dd.passive.name, img: dd.passive.img, desc: dd.passive.desc }]
      .concat(dd.spells.map(s => ({ key: s.key, label: s.key === 'R' ? 'Ultime (niveau 6)' : '', name: s.name, img: s.img, desc: s.desc, cd: s.cooldown })));
    return list.map(s => ({
      ...s,
      simple: g[s.key]?.simple || firstSentences(s.desc),
      when: g[s.key]?.when || '',
      short: g[s.key]?.short || (g[s.key]?.when ? firstSentences(g[s.key].when.replace(/<[^>]+>/g, ''), 70) : '')
    }));
  }
  function summonerList() {
    const sw = S.guide?.summonersWhen || {};
    return summoners().map(id => {
      const s = S.summs[id] || { name: id, img: '' };
      const strip = t => { t = String(t || '').replace(/^[^:<]{2,40}:\s*/, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
      const when = strip(sw[id] || S.common.summonerWhen[id]);
      return { id, name: s.name, img: s.img, when, short: when.replace(/<[^>]+>/g, '').split('. ')[0] };
    });
  }
  const kbox = (img, key) => `<span class="k${img ? ' img' : ''}" ${img ? `style="background-image:url('${img}')"` : ''}><b>${key}</b></span>`;
  const itemCard = id => { const it = S.items[id]; if (!it) return ''; return `<div class="item"><img src="${it.img}" alt="" width="44" height="44" loading="lazy"><span><b>${esc(it.name)}</b><small>${esc(it.text || '')}${it.gold ? ` · ${it.gold} or` : ''}</small></span></div>`; };

  /* ---------- Rendu du guide complet ---------- */
  function render() {
    const { dd, tpl, guide } = S;
    const role = S.role;
    document.title = `${dd.name} ${ROLE_LABEL[role]} · cheat sheet LoL`;
    $('subtitle').textContent = tpl.subtitle;
    $('title').innerHTML = `${esc(S.guideMeta?.tagline || `${dd.name}, ${dd.title}`)}`;
    $('badge').innerHTML = `Patch <b>${esc(S.meta.patch)}</b> · données Riot du ${esc(S.meta.updated)} · timers vérifiés le ${esc(S.timers.checked)} · ` +
      (guide ? `guide rédigé pour le patch <b>${esc(S.guideMeta.patch)}</b> (${esc(S.guideMeta.updated)})` : `<span class="warn">guide détaillé pas encore rédigé pour ${esc(dd.name)} ${ROLE_LABEL[role]} : contenu de base</span>`);

    const outnumbered = guide?.outnumbered || S.common.outnumberedGeneric;
    const navs = [['bases', 'Bases'], ['touches', 'Touches'], ['role', ROLE_NAV[role]], ['carte', 'Carte'], ['heures', 'Timers'], ['sorts', 'Sorts'], ['partie', 'Ta partie'], ['achats', 'Boutique'], ['erreurs', 'Erreurs'], ['inferiorite', 'Infériorité'], ['conseils', 'Conseils'], ['lexique', 'Lexique']];
    $('navlinks').innerHTML = navs.map(([id, l]) => `<a href="#${id}">${l}</a>`).join('');

    let h = '';
    // Intro + missions
    h += `<div class="w hero"><p>${T(S.common.hero)}${guide?.hero ? ' ' + guide.hero : ''}</p><div class="jobs">${tpl.missions.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>`;
    // Bases
    h += frame('bases', 'Les bases de LoL en 2 minutes', `<div class="basics">${S.common.bases.map(([a, b]) => `<div><h3>${a}</h3><p>${T(b)}</p></div>`).join('')}</div>`);
    // Touches
    h += frame('touches', 'Les touches à connaître', `<p>${S.common.keysIntro}</p><ul class="keys">${S.common.keys.map(([a, b]) => `<li><span>${a}</span><span>${T(b)}</span></li>`).join('')}</ul><p class="tip">${S.common.keysTip}</p>`);
    // Le rôle
    h += frame('role', tpl.whatTitle, tpl.what.map(p => `<p>${p}</p>`).join(''));
    // Carte
    h += frame('carte', tpl.map.title, `${tpl.map.intro.map(p => `<p>${p}</p>`).join('')}
      <p><b>De quel côté es-tu ?</b> Regarde où est ta base sur la mini-carte : en bas à gauche, tu es côté bleu. En haut à droite, côté rouge.</p>
      <div class="mapgrid"><div>
        <div class="tabs" role="group" aria-label="Côté de la carte"><button class="btn" data-side="b" aria-pressed="false">Base en bas à gauche</button><button class="btn" data-side="r" aria-pressed="false">Base en haut à droite</button></div>
        <div class="mm"><svg id="map" class="lolmap" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" viewBox="0 0 100 100" role="img" aria-label="Carte de la Faille, ${esc(tpl.map.legendTitle)}"></svg></div>
        <ul class="icons">${LolMap.iconsLegend().map(m => `<li><span class="dot" style="background:${m.c}">${m.t}</span>${m.n}</li>`).join('')}${tpl.map.kind === 'lane' ? `<li><span class="dot" style="background:#2f7fe0;border-radius:0;width:16px;height:16px"></span>Tes tours</li><li><span class="dot" style="background:#c8352e;border-radius:0;width:16px;height:16px"></span>Tours ennemies</li><li><span class="dot" style="background:#2e6b3a;border-color:#5fbf6a;width:22px;height:14px"></span>Buissons</li>` : ''}</ul>
        <p class="note">${tpl.map.note}</p>
      </div><div>
        <h3 style="margin-top:0;color:var(--gold)">${tpl.map.legendTitle}</h3>
        ${legendHTML(false)}
      </div></div>
      <p class="tip">${tpl.map.practice}</p>`);
    // Timers
    h += frame('heures', 'Les heures à retenir', `<p>${S.common.timersIntro}</p><div class="scroll"><table class="tt stack"><thead><tr><th>Quoi</th><th>Arrive à</th><th>Revient / part</th><th>En clair, pour toi</th></tr></thead><tbody>${S.timers.list.map(t => `<tr${t.hl.includes(role) ? ' class="hl"' : ''}><td>${esc(t.name)}</td><td>${esc(t.spawn)}</td><td>${esc(t.respawn)}</td><td>${timerNote(t.id)}</td></tr>`).join('')}</tbody></table></div><p class="note">Timers vérifiés pour le patch ${esc(S.timers.patch)} (le ${esc(S.timers.checked)}).</p>`);
    // Sorts
    const o = order(), pk = prioKey(o);
    h += frame('sorts', `Les sorts de ${esc(dd.name)}, simplement`, `${guide?.intro ? `<p>${guide.intro}</p>` : `<p>Voici les sorts de ${esc(dd.name)}, avec leur nom en français.</p>`}
      <div class="spells">${spellList().map(s => `<article><h3>${kbox(s.img, s.key)}<span><span class="sub">${s.key === 'P' ? 'Passif' : 'Touche ' + s.key}${s.key === 'R' ? ' · niveau 6' : ''}</span>${esc(s.name)}</span></h3><p>${s.simple}</p>${s.when ? `<p class="when">${s.key === 'P' ? '' : '<b>Quand :</b> '}${s.when}</p>` : `<p class="when note">Conseils d'utilisation pas encore rédigés pour ce champion : essaie le sort dans l'outil d'entraînement.</p>`}${guide ? `<details><summary>Description officielle</summary>${esc(s.desc)}</details>` : ''}</article>`).join('')}
      ${summonerList().map(s => `<article><h3>${kbox(s.img, 'D/F')}<span><span class="sub">Sort d'invocateur</span>${esc(s.name)}</span></h3><p class="when"><b>Quand :</b> ${s.when}</p></article>`).join('')}</div>
      <h3>Quel sort améliorer à chaque niveau ?</h3>
      <p>À chaque niveau, un petit <b>+</b> apparaît sur tes sorts. Suis simplement cette liste : ${guide?.orderText || `<kbd>${pk}</kbd> en priorité, et <kbd>R</kbd> dès que possible (niveaux 6, 11, 16). <span class="note">(Ordre standard : le guide détaillé de ce champion n'est pas encore rédigé.)</span>`}</p>
      ${orderHTML(o, pk)}`);
    // Partie
    const pn = guide?.planNotes || {};
    h += frame('partie', 'Ta partie, étape par étape', `<ol class="tl">${tpl.plan.map((st, i) => `<li><time>${st.t}</time><p>${st.p}</p>${pn[i] ? `<p class="when" style="color:#c8d8d8">➤ <b>Avec ${esc(dd.name)} :</b> ${pn[i]}</p>` : ''}</li>`).join('')}</ol>
      <h3>${tpl.extra.title}</h3>${tpl.extra.html}
      ${guide?.combo ? `<div class="combo-box"><b class="h">Ton combo avec ${esc(dd.name)}</b>${guide.combo}</div>` : ''}`);
    // Boutique
    const b = guide?.build;
    h += frame('achats', 'La boutique : quoi acheter ?', `<p>${T(S.common.shopCommon)}</p><p>${tpl.shop}</p>
      ${b ? `<div class="shop">
        <div><h3>1. Au début</h3><div class="itemrow">${b.start.map(itemCard).join('')}</div></div>
        <div><h3>2. Tes objets principaux, dans l'ordre</h3><div class="itemrow">${b.core.map(itemCard).join('')}</div></div>
        <div><h3>3. Tes bottes</h3><div class="itemrow">${b.boots.length ? b.boots.map(itemCard).join('') : '<p class="note" style="margin:0">Pas de bottes pour ce champion.</p>'}</div>${b.extra?.length ? `<h3 style="margin-top:14px">Ensuite, selon la partie</h3><div class="itemrow">${b.extra.map(itemCard).join('')}</div>` : ''}</div>
      </div><p>${b.text}</p>` : `<p class="note">Liste d'objets pas encore rédigée pour ce champion : suis l'onglet « Recommandé ».</p>`}
      <p>${guide?.runes ? `<b>Les runes</b> (choisies avant la partie) : ${guide.runes} Tu les comprendras plus tard.` : T(S.common.runesCommon)}</p>
      <p class="tip">${S.common.shopTip}</p>
      <p class="note">Les objets et les runes changent à chaque patch. Base donnée pour le patch ${esc(S.guideMeta?.patch || S.meta.patch)} (${esc(S.guideMeta?.updated || S.meta.updated)}). En cas de doute, l'onglet « Recommandé » est toujours à jour.</p>`);
    // Erreurs
    h += frame('erreurs', tpl.mistakes.title, `<p>${tpl.mistakes.intro}</p><div id="causes">${tpl.mistakes.list.map(([a, c]) => `<div class="cause"><h3>${a}</h3><p>${c}</p></div>`).join('')}</div>`);
    // Infériorité
    h += frame('inferiorite', T(outnumbered.title), `<p>${T(outnumbered.intro)}</p><h3>Pour éviter le piège</h3><ul>${outnumbered.avoid.map(x => `<li>${T(x)}</li>`).join('')}</ul><h3>Si c'est trop tard</h3><ul>${outnumbered.late.map(x => `<li>${T(x)}</li>`).join('')}</ul><h3>Dans un grand combat à 5 contre 5</h3><p>${T(outnumbered.teamfight)}</p>`);
    // Conseils
    const tp = S.common.tips;
    const col = (title, list) => `<div><h3>${title}</h3><ul>${list.map(x => `<li>${T(x)}</li>`).join('')}</ul></div>`;
    h += frame('conseils', 'Conseils pour tes premières semaines', `<div class="tips">${col(tp.learn[0], tp.learn[1])}${col('Les bons réflexes', tpl.reflexes)}${col('Les erreurs classiques de débutant', tpl.classic)}${col(tp.mind[0], tp.mind[1])}</div>`);
    // Lexique
    h += frame('lexique', 'Le lexique de LoL', `<p>Les joueurs parlent en abrégé et souvent en anglais. Voici tous les mots que tu vas croiser en partie, dans le chat ou dans les guides. Tape un mot pour le retrouver, ou filtre par thème.</p>
      <div class="lexbar"><input id="lexq" type="search" placeholder="Chercher un mot (ex : gank, CC, prio…)" aria-label="Chercher dans le lexique"><span id="lexcount"></span></div>
      <div class="chips" id="chips" role="group" aria-label="Thèmes"></div><div id="lexout"></div>`);

    $('guide').innerHTML = h;
    bindSideButtons($('guide'));
    drawMaps();
    setupLexique();
    if (document.body.classList.contains('compact')) renderCompact();
  }

  function timerNote(id) {
    const notes = S.tpl.timerNotes || {};
    const obj = S.tpl.objectives[id];
    if (notes[id]) return notes[id];
    if (obj) return obj.short;
    return esc(S.timers.notes[id] || '');
  }

  function orderHTML(o, pk, compact) {
    if (!o) return compact && S.guide?.orderText ? `<p class="note" style="margin:4px 0">${S.guide.orderText}</p>` : '';
    return `<div class="order" aria-label="Ordre des sorts du niveau 1 à 18">${[...o].map((x, i) => `<span class="${x === pk ? 'q' : x === 'R' ? 'r' : ''}" title="Niveau ${i + 1}">niv ${i + 1}<br>${x}</span>`).join('')}</div>`;
  }

  function legendHTML(compact) {
    const pts = LolMap.legendPoints(S.tpl, S.guide);
    const objs = LolMap.legendObjectives(S.tpl, S.timers);
    const isJ = S.tpl.map.kind === 'jungle';
    let h = `<ol class="leg">${pts.map(p => `<li><span class="num t-${p.type}"><span>${p.n}</span></span><div>${!isJ && !compact ? `<span class="tag">${p.tag}</span>` : ''}<strong${isJ ? ` style="color:${p.color}"` : ''}>${esc(p.title)}</strong>${p.time && !(compact && /^\d/.test(p.short || '')) ? ` <time>${esc(p.time)}</time>` : ''}<small>${compact ? (p.short || p.text) : p.text}</small>${p.note ? `<small class="champnote">${p.note}</small>` : ''}</div></li>`).join('')}</ol>`;
    h += `<div class="leghead">Les objectifs : quand et quoi faire</div><ol class="leg">${objs.map(o => `<li class="obj"><span class="dot" style="background:${o.icon.c}">${o.icon.t}</span><div><strong>${esc(o.name)}</strong> <time>${esc(o.spawn || '')}${o.back ? ' · ' + esc(o.back) : ''}</time><small>${compact ? o.short : o.text}</small></div></li>`).join('')}</ol>`;
    return h;
  }

  function bindSideButtons(root) {
    root.querySelectorAll('[data-side]').forEach(btn => btn.addEventListener('click', () => {
      S.side = btn.dataset.side; store.set(LS.side, S.side); drawMaps();
    }));
  }
  function drawMaps() {
    document.querySelectorAll('svg.lolmap').forEach(svg => LolMap.draw(svg, S.side, S.tpl));
    document.querySelectorAll('[data-side]').forEach(b => b.setAttribute('aria-pressed', b.dataset.side === S.side));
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
    chips.innerHTML = cats.map(c => `<button class="btn" data-c="${c}" aria-pressed="false">${c}</button>`).join('');
    chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; renderLex(); } });
    q.addEventListener('input', renderLex);
    renderLex();
  }

  /* ---------- Mode compact ---------- */
  function renderCompact() {
    const { dd, tpl, guide } = S;
    const o = order(), pk = prioKey(o), b = guide?.build;
    const keyTimers = S.timers.list.filter(t => t.hl.includes(S.role)).slice(0, 6);
    const itemsBlock = b ? `<div class="citems"><div><h3>Au début</h3><div class="itemrow">${b.start.map(itemCard).join('')}</div></div><div><h3>Bottes</h3><div class="itemrow">${b.boots.length ? b.boots.map(itemCard).join('') : '<p class="note" style="margin:0">Pas de bottes pour ce champion.</p>'}</div></div></div><h3>Objets dans l'ordre</h3><div class="itemrow">${b.core.map(itemCard).join('')}</div>` : `<p>Suis l'onglet <b>« Recommandé »</b> de la boutique (<kbd>P</kbd>).</p>`;
    $('compact').innerHTML = `<div class="cgrid">
      <div class="cbox cmapbox"><div class="cmaptop"><h3 style="margin:0">Carte · ${ROLE_LABEL[S.role]}</h3><div class="tabs" style="margin:0"><button class="btn" data-side="b">Base en bas</button><button class="btn" data-side="r">Base en haut</button></div></div>
        <div class="mm"><svg class="lolmap" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" viewBox="0 0 100 100" role="img" aria-label="Carte compacte"></svg></div>
        <div class="ctimers">${keyTimers.map(t => `<span>${esc(t.name.replace(/ \(.*\)/, ''))}</span><b>${esc(t.spawn)}</b>`).join('')}</div></div>
      <div class="cbox"><h3>${esc(tpl.map.legendTitle)}</h3>${legendHTML(true)}</div>
      <div class="cbox"><h3>Sorts : quand les utiliser</h3>
        ${spellList().map(s => `<div class="cspell">${kbox(s.img, s.key)}<span><b class="n">${esc(s.name)}</b><span class="w">${s.short || firstSentences(s.simple.replace(/<[^>]+>/g, ''), 90)}</span></span></div>`).join('')}
        ${summonerList().map(s => `<div class="cspell">${kbox(s.img, 'D/F')}<span><b class="n">${esc(s.name)}</b><span class="w">${esc(s.short)}</span></span></div>`).join('')}
        <h3>Ordre de montée (niv 1 → 18)</h3>${orderHTML(o, pk, true)}
        ${guide?.combo ? `<h3>Combo</h3><p style="margin:0">${guide.combo}</p>` : ''}</div>
      <div class="cbox"><h3>5 rappels clés · ${ROLE_LABEL[S.role]}</h3><ol class="creminders">${tpl.reminders.map(r => `<li>${r}</li>`).join('')}</ol>
        <h3>Achats</h3>${itemsBlock}</div>
    </div>`;
    bindSideButtons($('compact'));
    drawMaps();
  }

  init();
})();
