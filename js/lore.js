/* Lore de Runeterra : routeur (#/lore/...), pages régions, factions, champions,
   carte cliquable, frise chronologique, graphe des relations et lexique du Lore.
   Ne réagit qu'aux adresses qui commencent par #/ : les ancres du guide (#qui, #sorts…) restent au guide. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const cache = {};
  const getJSON = url => cache[url] || (cache[url] = fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); }));
  const L = () => document.body.dataset.level === 'adv' ? 'adv' : 'deb';
  const D = {};
  const TYPE_COLOR = { allie: '#0AC8B9', rival: '#E8A33A', famille: '#C8AA6E', amoureux: '#E8618C', mentor: '#8FB3FF', ennemi: '#E0414B' };
  const TYPE_LABEL = { allie: 'Allié', rival: 'Rival', famille: 'Famille', amoureux: 'Amoureux', mentor: 'Mentor', ennemi: 'Ennemi' };

  async function base() {
    if (D.idx) return;
    [D.idx, D.lex, D.reg, D.acc, D.evt, D.rel] = await Promise.all(
      ['index', 'lexique', 'regions', 'accueil', 'events', 'relations'].map(n => getJSON(`data/lore/${n}.json`)));
  }

  /* ---------- Balisage des textes : [[terme|texte]] et {{Id|texte}} ---------- */
  function rich(s) {
    return esc(s)
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, id, txt) => {
        const t = D.lex.termes[id];
        if (!t) return txt || id;
        const tip = `<b>${esc(t.terme)}</b><span class="tip-cat">${esc(D.lex.categories[t.cat])}</span><p>${esc(t.def)}</p>`;
        return `<a class="lx" href="${t.page}" data-tip="${esc(tip)}">${txt || esc(t.terme)}</a>`;
      })
      .replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, (m, id, txt) => {
        const n = D.idx.noms[id]?.nom || id;
        return D.idx.champions[id] ? `<a class="lx-ch" href="#/lore/champion/${id}">${txt || esc(n)}</a>` : `<span class="lx-ch soon" title="Page Lore à venir">${txt || esc(n)}</span>`;
      });
  }
  const T = o => rich(o?.[L()] ?? o ?? '');
  const regionOf = id => D.idx.regions[id];
  const emblem = (rid, size = 30) => {
    const r = regionOf(rid) || { couleur: '#9AA4AE', nom: '?' };
    return `<svg class="emb" viewBox="0 0 40 46" width="${size}" height="${Math.round(size * 1.15)}" aria-hidden="true"><path d="M20 1 39 12v22L20 45 1 34V12z" fill="${r.couleur}22" stroke="${r.couleur}" stroke-width="2"/><path d="M20 7 33 14.5v17L20 39 7 31.5v-17z" fill="none" stroke="${r.couleur}66"/><text x="20" y="28.5" text-anchor="middle" font-size="15" font-family="Cinzel,serif" font-weight="700" fill="${r.couleur}">${esc(r.nom.replace(/^(Le |Les )/, '')[0])}</text></svg>`;
  };
  const regionChip = rid => {
    const r = regionOf(rid); if (!r) return '';
    const inner = `${emblem(rid, 20)}<span>${esc(r.nom)}</span>`;
    return r.complete ? `<a class="rchip" style="--rc:${r.couleur}" href="#/lore/region/${rid}">${inner}</a>` : `<span class="rchip soon" style="--rc:${r.couleur}" title="Page à venir">${inner}</span>`;
  };
  const factionChip = fid => {
    const f = D.idx.factions[fid]; if (!f) return '<span class="fchip none">Sans faction</span>';
    return `<a class="fchip" style="--rc:${regionOf(f.region).couleur}" href="#/lore/faction/${fid}">${esc(f.nom)}</a>`;
  };
  const portrait = (id, extra = '') => {
    const n = D.idx.noms[id]; const has = !!D.idx.champions[id];
    const body = `<img src="${n?.img || ''}" alt="" loading="lazy"><span>${esc(n?.nom || id)}</span>${extra}`;
    return has ? `<a class="por" href="#/lore/champion/${id}" style="--rc:${regionOf(n.region)?.couleur}">${body}</a>` : `<span class="por soon" title="Page Lore à venir" style="--rc:${regionOf(n?.region)?.couleur || '#9AA4AE'}">${body}</span>`;
  };
  const typeBadge = (t, inc) => `<span class="rtype" style="--tc:${TYPE_COLOR[t]}">${TYPE_LABEL[t]}${inc ? ' ?' : ''}</span>`;
  const sec = (id, title, body, kicker) => `<section id="lo-${id}" class="panel lo-sec">${kicker ? `<div class="kicker">${kicker}</div>` : ''}<h2>${title}</h2>${body}</section>`;
  const flous = list => list?.length ? sec('flous', 'Points flous ou contradictoires', `<p class="note">Quand les sources sont floues ou se contredisent, nous le disons plutôt que de trancher.</p><ul class="flous">${list.map(f => `<li>${rich(f)}</li>`).join('')}</ul>`, 'Exactitude') : '';
  const sources = (list, extra = '') => `<footer class="lo-src"><h3>Sources</h3><ul>${list.map(([u, t]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
    <p>Résumés et explications rédigés avec nos propres mots à partir du lore officiel actuel. Les nouvelles et histoires officielles sont résumées : le texte complet se lit sur le site Univers de League of Legends (connexion internet nécessaire pour ces liens).${extra}</p></footer>`;
  const head = (title, sub, color, kicker, crumbs, side = '') => `<header class="lo-head" style="--rc:${color}">
      <nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/lore">Runeterra</a>${crumbs.map(([h, t]) => h ? ` › <a href="${h}">${esc(t)}</a>` : ` › <span>${esc(t)}</span>`).join('')}</nav>
      <div class="lo-head-in">${side}<div><div class="kicker">${kicker}</div><h1>${title}</h1>${sub ? `<p class="lo-sub">${sub}</p>` : ''}</div></div></header>`;

  /* ---------- Carte de Runeterra (dessin simplifié, fait main) ---------- */
  const SHAPES = {
    freljord: 'M120 40 L330 22 L620 30 L700 72 L640 150 L520 168 L420 150 L300 175 L180 150 L108 100Z',
    demacia: 'M108 152 L180 150 L300 175 L330 240 L300 318 L200 336 L118 290 L88 210Z',
    noxus: 'M300 175 L420 150 L520 168 L640 150 L705 200 L682 282 L560 302 L500 268 L420 250 L330 240Z',
    piltover: 'M420 250 L500 268 L484 304 L426 300Z',
    zaun: 'M426 300 L484 304 L472 348 L430 342Z',
    ionia: 'M760 150 L862 128 L922 182 L902 250 L832 272 L782 232Z M884 282 L934 270 L944 312 L894 322Z M742 262 L782 256 L788 290 L748 296Z',
    shurima: 'M300 400 L520 378 L640 392 L700 410 L645 470 L640 555 L470 588 L345 562 L292 482Z',
    void: 'M645 470 L742 450 L782 520 L702 576 L640 555Z',
    'mount-targon': 'M178 398 L300 400 L292 482 L330 560 L222 562 L168 482Z',
    ixtal: 'M330 560 L345 562 L470 588 L446 612 L322 612Z',
    bilgewater: 'M820 390 L880 378 L902 430 L852 452 L814 430Z M792 452 L822 448 L826 470 L796 474Z',
    'shadow-isles': 'M910 490 L972 480 L986 540 L930 562Z',
    'bandle-city': 'M52 560 a38 38 0 1 0 76 0 a38 38 0 1 0 -76 0Z'
  };
  function mapSVG(small) {
    const regs = D.idx.regions;
    const g = Object.entries(SHAPES).map(([id, d]) => {
      const r = regs[id]; if (!r) return '';
      const tip = `<b>${esc(r.nom)}</b><p>${esc(r.accroche)}</p><p class="tip-cat">${r.complete ? `${r.champions.length} champions · clique pour ouvrir` : 'Page à venir'}</p>`;
      const shape = `<path d="${d}" fill="${r.couleur}" fill-opacity="${r.complete ? .34 : .14}" stroke="${r.couleur}" stroke-width="${r.complete ? 2 : 1.2}" ${id === 'bandle-city' ? 'stroke-dasharray="5 4"' : ''}/>`;
      const lab = r.carte ? `<text x="${r.carte.x}" y="${r.carte.y}" class="mlab${r.complete ? ' on' : ''}" fill="${r.couleur}">${esc(r.nom)}</text>` : '';
      return r.complete
        ? `<a class="mreg on" href="#/lore/region/${id}" data-tip="${esc(tip)}" aria-label="${esc(r.nom)}">${shape}${lab}</a>`
        : `<g class="mreg" tabindex="0" data-tip="${esc(tip)}" aria-label="${esc(r.nom)} (page à venir)">${shape}${lab}</g>`;
    }).join('');
    return `<svg class="rmap${small ? ' small' : ''}" viewBox="0 0 1000 625" role="img" aria-label="Carte simplifiée de Runeterra">
      <defs><pattern id="mgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#C8AA6E" stroke-opacity=".06"/></pattern>
      <radialGradient id="msea" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#0A2a3a"/><stop offset="1" stop-color="#010A13"/></radialGradient></defs>
      <rect width="1000" height="625" fill="url(#msea)"/><rect width="1000" height="625" fill="url(#mgrid)"/>
      ${g}
      <text x="90" y="615" class="mnote">hors du monde</text>
      <text x="985" y="20" text-anchor="end" class="mnote">Carte simplifiée, non officielle</text></svg>`;
  }

  /* ---------- Pages ---------- */
  function pageHome() {
    const acc = D.acc, epo = D.evt.epoques;
    const unaff = regionOf('unaffiliated');
    return head('L\'univers de Runeterra', 'Les histoires, les régions et les liens entre les champions.', '#C8AA6E', 'Lore', []) +
      `<div class="w lo-body">
      ${sec('intro', 'Runeterra en bref', `<p class="lead">${T(acc.intro)}</p>`, 'Introduction')}
      ${sec('carte', 'La carte des régions', `<p>Clique sur une région pour ouvrir sa page. ${(() => { const todo = Object.values(D.idx.regions).filter(r => !r.complete && r.carte); return todo.length ? `Les régions plus pâles arrivent bientôt (${todo.map(r => esc(r.nom)).join(', ')}).` : ''; })()}</p>${mapSVG()}
        <p class="note">${unaff.complete ? `<a href="#/lore/region/unaffiliated">${esc(unaff.nom)}</a>` : esc(unaff.nom)} : ${esc(unaff.accroche)} (${unaff.champions.length} champions${unaff.complete ? '' : ', page à venir'}).</p>`, 'Géographie')}
      ${sec('concepts', 'Les grandes forces du monde', `<div class="concepts">${acc.concepts.map(c => `<article class="concept"><h3>${esc(c.titre)}</h3><p>${T(c)}</p></article>`).join('')}</div>`, 'Comprendre')}
      ${sec('frise', 'Les grandes époques', `<ol class="epochs">${epo.map(e => { const n = D.evt.evenements.filter(x => x.epoque === e.id); return `<li><b>${esc(e.nom)}</b><span>${esc(e.desc)}</span><small>${n.map(x => `<a href="#/lore/chronologie?ev=${x.id}">${esc(x.titre)}</a>`).join(' · ')}</small></li>`; }).join('')}</ol>
        <p><a class="hx" href="#/lore/chronologie"><span>Voir la frise complète</span></a></p>`, 'Chronologie')}
      ${sec('explorer', 'Explorer', `<div class="tiles">
        <a class="tile" href="#/lore/regions"><b>Régions</b><span>Les 14 régions et leurs champions</span></a>
        <a class="tile" href="#/lore/factions"><b>Factions</b><span>Tribus, ordres, familles et sociétés secrètes</span></a>
        <a class="tile" href="#/lore/relations"><b>Relations</b><span>Le graphe des alliés, rivaux et familles</span></a>
        <a class="tile" href="#/lore/lexique"><b>Lexique du Lore</b><span>Lieux, peuples, personnages, objets, magie</span></a></div>`, 'Navigation')}
      ${flous(acc.flous)}
      ${sources(acc.concepts.flatMap(c => c.sources).filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i))}
      </div>`;
  }

  function pageRegions() {
    const regs = Object.values(D.idx.regions);
    return head('Les régions', 'Chaque région a sa culture, son histoire et ses champions.', '#C8AA6E', 'Lore', [[null, 'Régions']]) +
      `<div class="w lo-body">${sec('liste', 'Toutes les régions', `${mapSVG(true)}<div class="rcards">${regs.map(r => {
        const inner = `<div class="rc-h">${emblem(r.id, 34)}<div><b>${esc(r.nom)}</b><small>${r.champions.length} champions${r.complete ? '' : ' · page à venir'}</small></div></div><p>${esc(r.accroche)}</p><div class="rc-faces">${r.champions.slice(0, 9).map(c => `<img src="${c.img}" alt="" loading="lazy" title="${esc(c.nom)}">`).join('')}</div>`;
        return r.complete ? `<a class="rcard" style="--rc:${r.couleur}" href="#/lore/region/${r.id}">${inner}</a>` : `<div class="rcard soon" style="--rc:${r.couleur}">${inner}</div>`;
      }).join('')}</div><p><a class="hx sm" href="https://map.leagueoflegends.com/fr_FR/" target="_blank" rel="noopener"><span>Carte interactive officielle</span></a></p>`, 'Runeterra')}
      ${sources(regs.filter(r => r.url).map(r => [r.url, `Univers : ${r.nom}`]), ' La carte est un dessin simplifié pour se repérer, pas une carte officielle : la carte interactive officielle se trouve sur map.leagueoflegends.com (lien ci-dessus).')}</div>`;
  }

  async function pageRegion(id) {
    const r = D.reg[id], ri = regionOf(id);
    if (!r || !r.complete) return notFound();
    const facs = await Promise.all(r.factions.map(f => getJSON(`data/lore/factions/${f}.json`)));
    const lieu = l => { const t = D.lex.termes[l.lex]; return `<li><a class="lx" href="${t.page}">${esc(t.terme)}</a> : ${rich(l.desc)}</li>`; };
    return head(esc(r.nom), esc(r.accroche), r.couleur, 'Région', [['#/lore/regions', 'Régions'], [null, r.nom]], emblem(id, 64)) +
      `<div class="w lo-body" style="--rc:${r.couleur}">
      <nav class="lo-toc" aria-label="Sur cette page">${[['histoire', 'Histoire'], ['societe', 'Société'], ['lieux', 'Lieux'], ['factions', 'Factions'], ['relations', 'Relations'], ['champions', 'Champions']].map(([a, t]) => `<a href="#/lore/region/${id}?s=${a}">${t}</a>`).join('')}</nav>
      ${sec('histoire', 'Histoire', `<p class="lead">${T(r.histoire)}</p>`, r.nom)}
      ${sec('societe', 'Société et croyances', `<div class="cols2">
        <div><h3>Culture</h3><p>${T(r.culture)}</p></div><div><h3>Gouvernement</h3><p>${T(r.gouvernement)}</p></div>
        <div><h3>Croyances</h3><p>${T(r.croyances)}</p></div><div><h3>Rapport à la magie</h3><p>${T(r.magie)}</p></div></div>`, r.nom)}
      ${sec('lieux', 'Géographie et lieux', `<ul class="lieux">${r.lieux.map(lieu).join('')}</ul>` + (r.lieuxCarte?.length ? `<h3>Sur la carte officielle</h3><p class="note">Lieux de la carte interactive officielle, décrits avec nos mots. Cette carte date de plusieurs années : quand une fiche ne correspond plus aux biographies, nous le signalons.</p><div class="mcards">${r.lieuxCarte.map(l => `<div class="mcard" id="carte-${l.id}"><b>${esc(l.nom)}</b><p>${rich(l.texte)}</p>${l.note ? `<p class="note">${rich(l.note)}</p>` : ''}${l.champions.length ? `<div class="rc-faces">${l.champions.map(m => `<a href="#/lore/champion/${m}"><img src="${D.idx.noms[m].img}" alt="" loading="lazy" title="${esc(D.idx.noms[m].nom)}"></a>`).join('')}</div>` : ''}</div>`).join('')}</div><p><a class="hx sm" href="${r.carteUrl}" target="_blank" rel="noopener"><span>Ouvrir la carte officielle</span></a></p>` : ''), r.nom)}
      ${sec('factions', 'Factions', facs.length ? `<div class="fcards">${facs.map(f => `<a class="fcard" href="#/lore/faction/${f.id}"><b>${esc(f.nom)}</b><p>${T(f.qui)}</p><div class="rc-faces">${[...f.membres, ...(f.membresAssocies || [])].map(m => `<img src="${D.idx.noms[m].img}" alt="" title="${esc(D.idx.noms[m].nom)}">`).join('')}</div></a>`).join('')}</div>` : '<p class="note">Aucune faction commune : ces champions agissent seuls ou suivent des ordres rattachés à d\'autres régions (voir leurs pages).</p>', r.nom)}
      ${sec('relations', 'Conflits et relations avec les autres régions', `<div class="rrel">${r.relations.map(x => `<div class="rrel-r">${regionChip(x.region)}<p>${T(x)}</p></div>`).join('')}</div>`, r.nom)}
      ${sec('champions', `Les ${ri.champions.length} champions de ${esc(r.nom)}`, `<div class="pgrid">${ri.champions.map(c => {
        const fac = D.idx.champions[c.id]?.faction;
        return `<div class="pcard">${portrait(c.id)}<small>${esc(c.titre)}</small>${fac ? `<small class="pfac">${esc(D.idx.factions[fac].nom)}</small>` : ''}<a class="pfiche" href="#/fiche/${c.id}">Fiche de jeu</a></div>`;
      }).join('')}</div>`, r.nom)}
      ${flous(r.flous)}
      ${sources(r.sources, ' Les sections sur les champions reprennent leurs biographies officielles, citées en bas de chaque page champion.')}
      </div>`;
  }

  function pageFactions() {
    const by = {};
    Object.values(D.idx.factions).forEach(f => (by[f.region] = by[f.region] || []).push(f));
    return head('Les factions', 'Tribus, ordres, familles et sociétés secrètes.', '#C8AA6E', 'Lore', [[null, 'Factions']]) +
      `<div class="w lo-body">${Object.entries(by).map(([rid, list]) => sec('f-' + rid, esc(regionOf(rid).nom), `<div class="fcards">${list.map(f => `<a class="fcard" style="--rc:${regionOf(rid).couleur}" href="#/lore/faction/${f.id}"><b>${esc(f.nom)}</b><div class="rc-faces">${[...f.membres, ...f.membresAssocies].map(m => `<img src="${D.idx.noms[m].img}" alt="" title="${esc(D.idx.noms[m].nom)}">`).join('')}</div></a>`).join('')}</div>`, regionChip(rid))).join('')}
      ${Object.values(D.idx.regions).some(r => !r.complete) ? '<p class="note">Les factions des autres régions arriveront avec leurs pages.</p>' : ''}
      ${sources(Object.keys(by).map(rid => [regionOf(rid).url, `Univers : ${regionOf(rid).nom}`]), ' Les factions sont regroupées par nos soins à partir des biographies officielles.')}</div>`;
  }

  async function pageFaction(id) {
    if (!D.idx.factions[id]) return notFound();
    const f = await getJSON(`data/lore/factions/${id}.json`), r = regionOf(f.region);
    const mem = (list, note) => list.map(m => `<div class="pcard">${portrait(m)}${f.notes?.[m] ? `<small>${esc(f.notes[m])}</small>` : note ? `<small>${note}</small>` : ''}</div>`).join('');
    return head(esc(f.nom), '', r.couleur, 'Faction', [['#/lore/factions', 'Factions'], [null, f.nom]], emblem(f.region, 54)) +
      `<div class="w lo-body" style="--rc:${r.couleur}">
      ${sec('qui', 'Qui sont-ils ?', `<p class="lead">${T(f.qui)}</p><p>Région : ${regionChip(f.region)}</p>`, f.nom)}
      ${sec('buts', 'Ce qu\'ils veulent', `<p>${T(f.buts)}</p>`, f.nom)}
      ${sec('membres', 'Membres', `<div class="pgrid">${mem(f.membres)}${mem(f.membresAssocies || [], 'proche de la faction')}</div>
        ${f.pnj?.length ? `<h3>Personnages non jouables et figures liées</h3><ul class="lieux">${f.pnj.map(p => { const t = D.lex.termes[p]; return `<li><a class="lx" href="${t.page}">${esc(t.terme)}</a> : ${esc(t.def)}</li>`; }).join('')}</ul>` : ''}`, f.nom)}
      ${f.relations?.length ? sec('liens', 'Relations avec les autres factions', `<ul class="lieux">${f.relations.map(x => `<li>${factionChip(x.faction)} ${rich(x.texte)}</li>`).join('')}</ul>`, f.nom) : ''}
      ${sources([[r.url, `Univers : ${r.nom}`], ...[...f.membres, ...(f.membresAssocies || [])].map(m => [`https://universe.leagueoflegends.com/fr_FR/champion/${m.toLowerCase()}/`, `Biographie de ${D.idx.noms[m].nom} (Univers)`])], ' Les factions sont regroupées par nos soins à partir des biographies : Univers ne les présente pas toutes comme des pages à part.')}
      </div>`;
  }

  async function pageChampion(id) {
    if (!D.idx.champions[id]) return notFound();
    const c = await getJSON(`data/lore/champions/${id}.json`), r = regionOf(c.region);
    const bio = [['origines', 'Origines'], ['evenements', 'Événements marquants'], ['aujourdhui', 'Aujourd\'hui']];
    const rels = c.relations.map(x => `<li class="rel" style="--tc:${TYPE_COLOR[x.type]}">${portrait(x.id)}<div>${typeBadge(x.type, x.incertain)}<p>${rich(x.phrase)}</p>${x.incertain ? '<small class="note">Lien incertain : les sources ne le précisent pas clairement.</small>' : ''}</div></li>`).join('');
    const more = `<div class="tiles">
      ${r.complete ? `<a class="tile" href="#/lore/region/${c.region}"><b>La région : ${esc(r.nom)}</b><span>Histoire, culture et tous ses champions</span></a>` : ''}
      ${c.faction ? `<a class="tile" href="#/lore/faction/${c.faction}"><b>${esc(D.idx.factions[c.faction].nom)}</b><span>La faction de ${esc(c.nom)}</span></a>` : ''}
      <a class="tile" href="#/lore/relations?focus=${id}"><b>Ses relations</b><span>Voir ${esc(c.nom)} dans le graphe</span></a>
      ${c.nouvelles.length ? `<a class="tile" href="#/lore/champion/${id}?s=nouvelles"><b>${c.nouvelles.length} nouvelle${c.nouvelles.length > 1 ? 's' : ''} officielle${c.nouvelles.length > 1 ? 's' : ''}</b><span>Résumés et liens vers Univers</span></a>` : ''}
      <a class="tile" href="${c.universUrl}" target="_blank" rel="noopener"><b>Biographie complète</b><span>Sur le site Univers (en ligne)</span></a>
      <a class="tile" href="#/fiche/${id}"><b>Fiche de jeu</b><span>Le guide pour jouer ${esc(c.nom)}</span></a></div>`;
    const side = `<img class="lo-face" src="${c.img}" alt="">`;
    return `<div class="lo-splash" style="background-image:linear-gradient(90deg,#010A13 25%,#010A13cc 55%,#010A1355),url('${c.splash}')"></div>` +
      head(esc(c.nom), esc(c.titre), r.couleur, 'Champion', [r.complete ? [`#/lore/region/${c.region}`, r.nom] : [null, r.nom], [null, c.nom]], side) +
      `<div class="w lo-body" style="--rc:${r.couleur}">
      <div class="lo-meta">${regionChip(c.region)}${factionChip(c.faction)}</div>
      <nav class="lo-toc" aria-label="Sur cette page">${[['bref', 'En bref'], ['bio', 'Biographie'], ['relations', 'Relations'], ['nouvelles', 'Nouvelles'], ...(c.bd?.length ? [['bd', 'BD']] : []), ...(c.lor ? [['lor', 'Runeterra (LoR)']] : []), ...(c.arcane ? [['arcane', 'Arcane']] : []), ['plus', 'Aller plus loin']].map(([a, t]) => `<a href="#/lore/champion/${id}?s=${a}">${t}</a>`).join('')}</nav>
      ${sec('bref', 'En bref', `<p class="lead">${T(c.resume)}</p>`, c.nom)}
      ${c.courte ? `<div class="short panel"><div class="kicker">Histoire courte</div><p>${typeof c.courte === 'string' ? esc(c.courte) : `La biographie officielle de ${esc(c.nom)} est ${id === 'Talon' ? 'très courte' : 'assez courte'}. Voici tout ce qu'elle raconte, puis des pistes pour en savoir plus sur son monde.`}</p>${more}</div>` : ''}
      ${sec('bio', 'Biographie', bio.map(([k, t], i) => `<div class="bio-part"><span class="bio-n">${i + 1}</span><div><h3>${t}</h3><p>${T(c.bio[k])}</p></div></div>`).join(''), c.nom)}
      ${sec('relations', 'Relations', (rels ? `<ul class="rels">${rels}</ul>` : `<p>Aucune relation n'est décrite clairement dans la biographie de ${esc(c.nom)}.</p>`) +
        (c.cites.length ? `<h3>Aussi cités par Univers, sans plus de détails</h3><p class="note">Le site Univers relie ${esc(c.nom)} à ces champions sans expliquer le lien : nous ne l'inventons pas.</p><div class="pgrid small">${c.cites.map(x => portrait(x.id)).join('')}</div>` : '') +
        `<p><a class="hx sm" href="#/lore/relations?focus=${id}"><span>Voir dans le graphe</span></a></p>`, c.nom)}
      ${sec('nouvelles', 'Nouvelles officielles', c.nouvelles.length ? `<div class="news">${c.nouvelles.map(n => `<article class="nw"><h3>${esc(n.titre)}</h3>${n.auteur ? `<small>${esc(n.auteur)}</small>` : ''}<p>${rich(n.resume)}</p><a class="hx sm" href="${n.url}" target="_blank" rel="noopener"><span>Lire sur Univers</span></a></article>`).join('')}</div>` : `<p>Pas de nouvelle officielle consacrée à ${esc(c.nom)} sur le site Univers pour l'instant. Les liens ci-dessous mènent à son entourage.</p>`, c.nom)}
      ${c.bd?.length ? sec('bd', 'Bandes dessinées officielles', `<p class="note">Résumés à partir des présentations officielles ; les planches se lisent sur le site Univers. Si une BD ne s'accorde pas avec la biographie, nous le signalons.</p><div class="news">${c.bd.map(n => `<article class="nw"><h3>${esc(n.titre)}</h3><small>${n.numeros > 1 ? n.numeros + ' numéros' : 'Un numéro'}</small><p>${T(n.resume)}</p><a class="hx sm" href="${n.url}" target="_blank" rel="noopener"><span>Lire sur Univers</span></a></article>`).join('')}</div>`, c.nom) : ''}
      ${c.lor ? sec('lor', 'Dans Legends of Runeterra', `<div class="lor"><img class="lor-card" src="${esc(c.lor.img)}" alt="Carte de ${esc(c.nom)} dans Legends of Runeterra" loading="lazy"><div>
        <p class="note">Legends of Runeterra est le jeu de cartes de Riot Games, dans le même univers que League of Legends.</p>
        <p>Sa carte champion apparaît dans l'extension <b>${esc(c.lor.extension)}</b>, rangée dans ${c.lor.regions.length > 1 ? 'les régions' : 'la région'} <b>${c.lor.regions.map(esc).join(' et ')}</b>.</p>
        ${c.lor.ecart ? `<p class="note">Dans les biographies du jeu, sa région est : ${esc(c.lor.regionJeu)}. Le classement des cartes suit aussi des règles de jeu (Legends of Runeterra n'a pas de région Ixtal, et « Runeterra » n'y est pas un lieu) : nous ne tranchons pas.</p>` : ''}
        ${c.lor.citation ? `<blockquote class="lor-q">${esc(c.lor.citation).replace(/\n/g, '<br>')}<cite>Texte d'ambiance de la carte</cite></blockquote>` : ''}
        ${c.lor.sorts.length ? `<p><small>Cartes associées : ${c.lor.sorts.map(esc).join(' · ')}</small></p>` : ''}</div></div>`, 'Même univers, autre jeu') : ''}
      ${c.lieux?.length ? sec('carte', 'Sur la carte officielle', `<p>Ces lieux de la carte interactive officielle de Runeterra sont liés à ${esc(c.nom)} :</p><ul class="lieux">${c.lieux.map(l => `<li><a href="#/lore/region/${l.region}?s=lieux">${esc(l.nom)}</a> (${esc(regionOf(l.region).nom)})</li>`).join('')}</ul><p><a class="hx sm" href="https://map.leagueoflegends.com/fr_FR/" target="_blank" rel="noopener"><span>Ouvrir la carte officielle</span></a></p>`, c.nom) : ''}
      ${c.arcane ? sec('arcane', 'Dans la série Arcane', `<p class="note arc-note">La série animée <i>Arcane</i> (Netflix) raconte sa propre version de l'histoire de Piltover et Zaun. Elle est officielle, mais ne correspond pas toujours aux biographies du jeu : nous la présentons donc à part. <b>Attention, cette partie dévoile des éléments de la série</b> (la fin de la saison 2 n'est pas racontée).</p><p>${T(c.arcane)}</p>` +
        (c.arcane.liens.length ? `<h3>Ses liens dans la série</h3><ul class="rels arc">${c.arcane.liens.map(x => `<li class="rel">${portrait(x.id)}<div><p>${rich(x.phrase)}</p></div></li>`).join('')}</ul>` : ''), 'Autre continuité') : ''}
      ${flous(c.flous)}
      ${sec('plus', 'Aller plus loin', more, c.nom)}
      ${sources(c.sources, c.arcane ? ' La section Arcane s\'appuie sur la série et sur les textes officiels du site arcane.com.' : '')}
      </div>`;
  }

  function pageChrono(params) {
    const { epoques, evenements } = D.evt;
    return head('La chronologie', 'Les grandes époques et les événements, dans l\'ordre.', '#C8AA6E', 'Lore', [[null, 'Chronologie']]) +
      `<div class="w lo-body">${sec('frise', 'Frise des événements', `<p class="note">Les sources donnent rarement des dates précises : la frise indique un ordre et des repères, pas des années exactes.</p>
      <div class="chrono">${epoques.map(e => `<div class="ch-epo"><h3>${esc(e.nom)}</h3><p class="note">${esc(e.desc)}</p><ol>${evenements.filter(x => x.epoque === e.id).map(x => `<li id="ev-${x.id}" class="ev${params.get('ev') === x.id ? ' hl' : ''}">
        <div class="ev-dots">${x.regions.map(rr => `<i style="background:${regionOf(rr).couleur}" title="${esc(regionOf(rr).nom)}"></i>`).join('')}</div>
        <div class="ev-b"><small>${esc(x.quand)}</small><b>${esc(x.titre)}</b><p>${T(x)}</p><div class="ev-meta">${x.regions.map(regionChip).join('')}<span class="ev-faces">${x.champions.map(cc => `<a href="#/lore/champion/${cc}" title="${esc(D.idx.noms[cc].nom)}"><img src="${D.idx.noms[cc].img}" alt="${esc(D.idx.noms[cc].nom)}"></a>`).join('')}</span></div></div></li>`).join('')}</ol></div>`).join('')}</div>`, 'Runeterra')}
      ${sources(Object.values(D.idx.regions).filter(r => r.complete && r.url).map(r => [r.url, `Univers : ${r.nom}`]), ' Les événements sont reconstitués à partir des biographies des champions concernés.')}</div>`;
  }

  function pageLexique(params) {
    const cats = D.lex.categories;
    return head('Lexique du Lore', 'Lieux, peuples, personnages, objets et concepts de Runeterra.', '#C8AA6E', 'Lore', [[null, 'Lexique']]) +
      `<div class="w lo-body">${sec('lex', 'Les mots du Lore', `<p>Ce lexique est séparé de celui du jeu. Dans les pages Lore, ces mots sont <a class="lx" href="#/lore/lexique" data-tip="<b>Comme ceci</b><p>Survole un mot souligné pour lire sa définition.</p>">soulignés en pointillés</a> : survole-les pour lire la définition.</p>
        <div class="lexbar"><label class="pk-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2"/></svg><input id="lolexq" type="search" placeholder="Chercher (ex : glace, Rose…)" aria-label="Chercher dans le lexique du Lore" value="${esc(params.get('q') || '')}"></label><span id="lolexcount"></span></div>
        <div class="chips" id="lolexchips" role="group" aria-label="Catégories">${['tous', ...Object.keys(cats)].map(k => `<a class="hx sm" href="#/lore/lexique${k === 'tous' ? '' : '?cat=' + k}" data-c="${k}" aria-pressed="${(params.get('cat') || 'tous') === k}"><span>${k === 'tous' ? 'Tous' : esc(cats[k])}</span></a>`).join('')}</div>
        <div id="lolexout"></div>`, 'Vocabulaire')}</div>`;
  }
  function bindLexique(params) {
    const q = $('lolexq'), out = $('lolexout'), cnt = $('lolexcount');
    const cat = params.get('cat') || 'tous', focus = params.get('t');
    const all = Object.entries(D.lex.termes);
    const draw = () => {
      const t = norm(q.value.trim());
      const rows = all.filter(([id, x]) => (cat === 'tous' || x.cat === cat || id === focus) && (!t || norm(x.terme + ' ' + (x.variantes || []).join(' ') + ' ' + x.def).includes(t)));
      cnt.textContent = `${rows.length} terme${rows.length > 1 ? 's' : ''}`;
      const by = {}; rows.forEach(r => (by[r[1].cat] = by[r[1].cat] || []).push(r));
      out.innerHTML = Object.keys(D.lex.categories).filter(k => by[k]).map(k => `<div class="lexcat"><h3>${esc(D.lex.categories[k])}</h3><dl class="lexgrid">${by[k].sort((a, b) => a[1].terme.localeCompare(b[1].terme, 'fr')).map(([id, x]) => `<div id="lx-${id}" class="${id === focus ? 'hl' : ''}"><dt>${esc(x.terme)}${x.variantes ? `<small>${esc(x.variantes.join(', '))}</small>` : ''}</dt><dd>${esc(x.def)}${x.page && !x.page.startsWith('#/lore/lexique') ? ` <a href="${x.page}">Voir la page</a>` : ''}</dd></div>`).join('')}</dl></div>`).join('') || '<p>Aucun terme trouvé.</p>';
    };
    q.addEventListener('input', draw);
    draw();
    if (focus) requestAnimationFrame(() => document.getElementById('lx-' + focus)?.scrollIntoView({ block: 'center' }));
  }

  /* ---------- Graphe des relations ---------- */
  const G = { built: false };
  function pageRelations() {
    const regs = Object.values(D.idx.regions).filter(r => r.complete);
    return head('Le graphe des relations', 'Qui est allié, rival, de la même famille ou ennemi de qui.', '#C8AA6E', 'Lore', [[null, 'Relations']]) +
      `<div class="w lo-body">${sec('graphe', 'Relations entre champions', `<p class="note">Clique sur un portrait pour centrer le graphe sur ce champion. Glisse pour déplacer, molette pour zoomer. Les traits en pointillés sont des liens incertains. Le site Univers ne donne pas le type des liens : nous l'avons déduit des biographies, en indiquant les cas douteux.</p>
      <div class="gbar"><div class="chips" id="gregs" role="group" aria-label="Filtrer par région">${[['', 'Toutes'], ...regs.map(r => [r.id, r.nom])].map(([k, t]) => `<a class="hx sm" data-r="${k}" href="#/lore/relations${k ? '?region=' + k : ''}" aria-pressed="false"><span>${esc(t)}</span></a>`).join('')}</div>
      <div class="glegend">${Object.entries(TYPE_LABEL).map(([k, t]) => `<span><i style="background:${TYPE_COLOR[k]}"></i>${t}</span>`).join('')}<span><i class="dash"></i>Incertain</span></div></div>
      <div class="gwrap"><svg id="graph" class="graph" role="img" aria-label="Graphe des relations entre champions"></svg><aside class="gside" id="gside" aria-live="polite"></aside></div>`, 'Lore')}
      ${sources([['https://universe.leagueoflegends.com/fr_FR/', 'Univers de League of Legends : biographies et champions liés']], ' Les liens et leur type sont déduits des biographies officielles ; voir la page de chaque champion pour le détail.')}</div>`;
  }
  function layout() {
    const ids = Object.keys(D.idx.champions);
    const edges = D.rel.filter(e => !e.hors);
    const regs = [...new Set(ids.map(i => D.idx.champions[i].region))];
    const centers = Object.fromEntries(regs.map((r, i) => [r, { x: (i - (regs.length - 1) / 2) * 520, y: 0 }]));
    // Graine déterministe : même dessin à chaque ouverture
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const N = ids.map((id, i) => { const c = centers[D.idx.champions[id].region]; const a = rnd() * 6.283; return { id, x: c.x + Math.cos(a) * 180 * rnd(), y: c.y + Math.sin(a) * 180 * rnd(), vx: 0, vy: 0, deg: 0 }; });
    const at = Object.fromEntries(N.map(n => [n.id, n]));
    edges.forEach(e => { at[e.a].deg++; at[e.b].deg++; });
    for (let it = 0; it < 600; it++) {
      const k = 1 - it / 600;
      for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
        const a = N[i], b = N[j]; let dx = a.x - b.x, dy = a.y - b.y; const d2 = Math.max(dx * dx + dy * dy, 100); const f = 9000 / d2;
        const d = Math.sqrt(d2); dx /= d; dy /= d; a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
      }
      edges.forEach(e => { const a = at[e.a], b = at[e.b]; const dx = b.x - a.x, dy = b.y - a.y; const d = Math.sqrt(dx * dx + dy * dy) || 1; const f = (d - 150) * 0.02; a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f; });
      N.forEach(n => { const c = centers[D.idx.champions[n.id].region]; n.vx += (c.x - n.x) * 0.006; n.vy += (c.y - n.y) * 0.006; n.x += Math.max(-30, Math.min(30, n.vx * k)); n.y += Math.max(-30, Math.min(30, n.vy * k)); n.vx *= 0.5; n.vy *= 0.5; });
    }
    return { N, at, edges };
  }
  function buildGraph() {
    const svg = $('graph');
    if (!G.lay) G.lay = layout();
    const { N, at, edges } = G.lay;
    const xs = N.map(n => n.x), ys = N.map(n => n.y);
    G.full = { x: Math.min(...xs) - 90, y: Math.min(...ys) - 90, w: Math.max(...xs) - Math.min(...xs) + 180, h: Math.max(...ys) - Math.min(...ys) + 180 };
    G.vb = { ...G.full };
    const R = 26;
    svg.innerHTML = `<defs><clipPath id="gclip"><circle r="${R - 3}"/></clipPath></defs>
      <g class="gedges">${edges.map(e => { const a = at[e.a], b = at[e.b]; return `<line data-a="${e.a}" data-b="${e.b}" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${TYPE_COLOR[e.type]}" ${e.incertain ? 'stroke-dasharray="6 5"' : ''}><title>${esc(D.idx.noms[e.a].nom)} et ${esc(D.idx.noms[e.b].nom)} : ${TYPE_LABEL[e.type]}${e.incertain ? ' (incertain)' : ''}</title></line>`; }).join('')}</g>
      <g class="gnodes">${N.map(n => { const c = D.idx.champions[n.id], col = regionOf(c.region).couleur; return `<a class="gn" data-id="${n.id}" data-region="${c.region}" href="#/lore/relations?focus=${n.id}" transform="translate(${n.x.toFixed(1)},${n.y.toFixed(1)})" aria-label="${esc(c.nom)}"><circle r="${R}" fill="#010A13" stroke="${col}" stroke-width="3"/><image href="${c.img}" x="${-R + 3}" y="${-R + 3}" width="${2 * R - 6}" height="${2 * R - 6}" clip-path="url(#gclip)"/><text y="${R + 15}" text-anchor="middle">${esc(c.nom)}</text></a>`; }).join('')}</g>`;
    setVB();
    // Déplacement et zoom
    let drag = null;
    svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, vb: { ...G.vb }, moved: false }; });
    svg.addEventListener('pointermove', e => {
      if (!drag) return;
      const s = G.vb.w / svg.clientWidth, dx = (e.clientX - drag.x) * s, dy = (e.clientY - drag.y) * s;
      if (Math.abs(dx) + Math.abs(dy) > 4) { drag.moved = true; svg.setPointerCapture?.(e.pointerId); }
      if (drag.moved) { G.vb.x = drag.vb.x - dx; G.vb.y = drag.vb.y - dy; setVB(); }
    });
    const end = () => { if (drag?.moved) { G.justDragged = true; setTimeout(() => (G.justDragged = false), 0); } drag = null; };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    svg.addEventListener('click', e => { if (G.justDragged) { e.preventDefault(); e.stopPropagation(); } }, true);
    svg.addEventListener('wheel', e => {
      e.preventDefault();
      const f = e.deltaY > 0 ? 1.12 : 1 / 1.12, r = svg.getBoundingClientRect();
      const px = G.vb.x + (e.clientX - r.left) / r.width * G.vb.w, py = G.vb.y + (e.clientY - r.top) / r.height * G.vb.h;
      G.vb.w *= f; G.vb.h *= f; G.vb.x = px - (px - G.vb.x) * f; G.vb.y = py - (py - G.vb.y) * f; setVB();
    }, { passive: false });
    G.built = true;
  }
  const setVB = () => $('graph')?.setAttribute('viewBox', `${G.vb.x.toFixed(1)} ${G.vb.y.toFixed(1)} ${G.vb.w.toFixed(1)} ${G.vb.h.toFixed(1)}`);
  function animateVB(to) {
    const from = { ...G.vb }, t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450;
    const step = now => { const t = dur ? Math.min(1, (now - t0) / dur) : 1, e = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      ['x', 'y', 'w', 'h'].forEach(k => (G.vb[k] = from[k] + (to[k] - from[k]) * e)); setVB(); if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function applyGraph(params) {
    const focus = params.get('focus'), region = params.get('region') || '';
    const svg = $('graph'); if (!svg) return;
    document.querySelectorAll('#gregs [data-r]').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.r === region);
      const q = new URLSearchParams(); if (b.dataset.r) q.set('region', b.dataset.r); if (focus) q.set('focus', focus);
      b.href = '#/lore/relations' + (q.toString() ? '?' + q : '');
    });
    const { at, edges } = G.lay;
    const vis = id => !region || D.idx.champions[id].region === region;
    const nb = new Set(focus ? [focus] : []);
    if (focus) edges.forEach(e => { if (e.a === focus) nb.add(e.b); if (e.b === focus) nb.add(e.a); });
    svg.querySelectorAll('.gn').forEach(n => {
      const id = n.dataset.id, shown = vis(id) || nb.has(id);
      n.classList.toggle('hide', !shown);
      n.classList.toggle('dim', !!focus && !nb.has(id));
      n.classList.toggle('focus', id === focus);
      const q = new URLSearchParams(); q.set('focus', id); if (region) q.set('region', region);
      n.setAttribute('href', '#/lore/relations?' + q);
    });
    svg.querySelectorAll('line').forEach(l => {
      const a = l.dataset.a, b = l.dataset.b, shown = (vis(a) || nb.has(a)) && (vis(b) || nb.has(b));
      l.classList.toggle('hide', !shown);
      l.classList.toggle('dim', !!focus && a !== focus && b !== focus);
      l.classList.toggle('on', !!focus && (a === focus || b === focus));
    });
    const side = $('gside');
    if (focus && at[focus]) {
      const n = at[focus], w = Math.min(G.full.w, 760), h = w * (svg.clientHeight / Math.max(1, svg.clientWidth) || .6);
      animateVB({ x: n.x - w / 2, y: n.y - h / 2, w, h });
      getJSON(`data/lore/champions/${focus}.json`).then(c => {
        side.innerHTML = `<div class="gs-h">${portrait(focus)}<div>${regionChip(c.region)}</div></div><p>${T(c.resume)}</p>
          <h3>Ses liens</h3><ul class="rels compact">${c.relations.map(x => `<li class="rel" style="--tc:${TYPE_COLOR[x.type]}">${portrait(x.id)}<div>${typeBadge(x.type, x.incertain)}<p>${rich(x.phrase)}</p></div></li>`).join('') || '<li>Aucune relation décrite clairement.</li>'}</ul>
          <p><a class="hx sm" href="#/lore/champion/${focus}"><span>Page Lore</span></a> <a class="hx sm" href="#/lore/relations${region ? '?region=' + region : ''}"><span>Vue d'ensemble</span></a></p>`;
      });
    } else {
      const shown = [...svg.querySelectorAll('.gn:not(.hide)')].map(n => at[n.dataset.id]);
      if (shown.length) { const xs = shown.map(n => n.x), ys = shown.map(n => n.y); animateVB({ x: Math.min(...xs) - 90, y: Math.min(...ys) - 90, w: Math.max(...xs) - Math.min(...xs) + 180, h: Math.max(...ys) - Math.min(...ys) + 180 }); }
      side.innerHTML = `<h3>Mode d'emploi</h3><p>Choisis un champion pour voir ses liens, avec une phrase d'explication pour chacun.</p><p class="note">${D.rel.filter(e => !e.hors).length} liens entre ${Object.keys(D.idx.champions).length} champions. Les liens vers des champions d'autres régions apparaîtront avec leurs pages.</p>`;
    }
  }

  function notFound() {
    return head('Page introuvable', 'Cette page Lore n\'existe pas encore.', '#C8AA6E', 'Lore', [[null, 'Introuvable']]) + `<div class="w lo-body"><p><a class="hx" href="#/lore"><span>Retour à l'accueil du Lore</span></a></p></div>`;
  }

  /* ---------- Bloc Lore sur la fiche de jeu (section « Qui est… ») ---------- */
  async function box(id) {
    const el = $('lorebox'); if (!el) return;
    try { await base(); } catch { el.remove(); return; }
    if (!document.body.contains(el)) return;
    const c = D.idx.champions[id], n = D.idx.noms[id];
    if (!c) {
      const r = regionOf(n?.region);
      el.innerHTML = `<div class="lb-h"><span class="kicker">Lore</span>${r ? regionChip(n.region) : ''}</div><p class="note">Le Lore de ${esc(n?.nom || id)} arrive bientôt. En attendant, découvre <a href="#/lore">l'univers de Runeterra</a>.</p>`;
      el.style.setProperty('--rc', r?.couleur || '#C8AA6E');
      return;
    }
    const r = regionOf(c.region);
    el.style.setProperty('--rc', r.couleur);
    el.innerHTML = `<div class="lb-h"><span class="kicker">Lore</span>${regionChip(c.region)}${factionChip(c.faction)}</div>
      <p>${T(c.resume)}</p>
      ${c.liens.length ? `<div class="lb-links"><span class="lb-l">Liens</span>${c.liens.map(x => portrait(x.id, typeBadge(x.type, x.incertain))).join('')}</div>` : ''}
      <a class="hx hx-primary lb-go" href="#/lore/champion/${id}"><span>Approfondir</span></a>`;
  }

  /* ---------- Routeur ---------- */
  let current = '';
  function parse() {
    const h = location.hash;
    if (!h.startsWith('#/')) return null;
    const [path, qs] = h.slice(2).split('?');
    return { parts: path.split('/').map(decodeURIComponent), params: new URLSearchParams(qs || '') };
  }
  function show(on) {
    document.body.classList.toggle('lore-mode', on);
    $('lore').hidden = !on; $('lorenav').hidden = !on;
    $('loreBtn').setAttribute('aria-pressed', on);
  }
  async function route(rerender) {
    const r = parse();
    if (!r) { if (document.body.classList.contains('lore-mode')) { show(false); current = ''; const a = location.hash.slice(1); a ? document.getElementById(a)?.scrollIntoView() : scrollTo(0, 0); } return; }
    const [root, kind, id] = r.parts;
    if (root === 'fiche') { // Ouvre la fiche de jeu d'un champion
      show(false); current = '';
      history.replaceState(null, '', '#qui');
      await window.GuideApp?.select(kind);
      requestAnimationFrame(() => document.getElementById('qui')?.scrollIntoView());
      return;
    }
    if (root !== 'lore') return;
    show(true);
    try { await base(); } catch (e) { $('lore').innerHTML = `<div class="w"><div class="err"><b>Impossible de charger le Lore.</b><br><small>${esc(e.message)}</small></div></div>`; return; }
    const key = `${kind || ''}/${id || ''}`;
    document.querySelectorAll('#lorenav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.k === (kind || 'home') || (a.dataset.k === 'regions' && kind === 'region') || (a.dataset.k === 'factions' && kind === 'faction')));
    if (kind === 'relations' && G.built && current === key && !rerender) { applyGraph(r.params); return; }
    const same = current === key && rerender;
    const y = scrollY;
    let html;
    switch (kind) {
      case undefined: case '': html = pageHome(); break;
      case 'regions': html = pageRegions(); break;
      case 'region': html = await pageRegion(id); break;
      case 'factions': html = pageFactions(); break;
      case 'faction': html = await pageFaction(id); break;
      case 'champion': html = await pageChampion(id); break;
      case 'relations': html = pageRelations(); break;
      case 'chronologie': html = pageChrono(r.params); break;
      case 'lexique': html = pageLexique(r.params); break;
      default: html = notFound();
    }
    $('lore').innerHTML = html;
    current = key;
    const titles = { region: D.reg[id]?.nom, faction: D.idx.factions[id]?.nom, champion: D.idx.champions[id]?.nom, regions: 'Régions', factions: 'Factions', relations: 'Relations', chronologie: 'Chronologie', lexique: 'Lexique' };
    document.title = `${titles[kind] ? titles[kind] + ' · ' : ''}Lore de Runeterra · cheat sheet LoL`;
    if (kind === 'relations') { G.built = false; buildGraph(); applyGraph(r.params); if (r.params.get('focus')) requestAnimationFrame(() => document.querySelector('.gbar')?.scrollIntoView()); }
    if (kind === 'lexique') bindLexique(r.params);
    const s = r.params.get('s'), ev = r.params.get('ev');
    if (same) scrollTo(0, y);
    else if (s) requestAnimationFrame(() => document.getElementById('lo-' + s)?.scrollIntoView());
    else if (ev) requestAnimationFrame(() => document.getElementById('ev-' + ev)?.scrollIntoView({ block: 'center' }));
    else if ((kind !== 'lexique' || !r.params.get('t')) && !(kind === 'relations' && r.params.get('focus'))) scrollTo(0, 0);
  }

  function init() {
    $('lorenav').innerHTML = [['home', '#/lore', 'Accueil'], ['regions', '#/lore/regions', 'Régions'], ['factions', '#/lore/factions', 'Factions'], ['relations', '#/lore/relations', 'Relations'], ['chronologie', '#/lore/chronologie', 'Chronologie'], ['lexique', '#/lore/lexique', 'Lexique']]
      .map(([k, h, t]) => `<a href="${h}" data-k="${k}">${t}</a>`).join('');
    addEventListener('hashchange', () => route());
    // Le niveau Débutant / Avancé s'applique aussi au Lore
    new MutationObserver(() => { if (document.body.classList.contains('lore-mode')) route(true); })
      .observe(document.body, { attributes: true, attributeFilter: ['data-level'] });
    route();
  }

  // Choisir un champion dans le sélecteur pendant la lecture du Lore ramène au guide
  function leave() { if (document.body.classList.contains('lore-mode')) { history.pushState(null, '', location.pathname + location.search); show(false); current = ''; scrollTo(0, 0); } }
  window.Lore = { box, leave };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
