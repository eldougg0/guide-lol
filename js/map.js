/* Mini-carte de la Faille de l'invocateur, façon client :
   - fond : la vraie image de la carte (Data Dragon map11.png), recolorée aux couleurs du client ;
   - icônes : vraies icônes de la mini-carte (CommunityDragon) ;
   - numéros dans des losanges or, chemin animé, infobulles au survol.
   Coordonnées sur 100 × 100, côté bleu (base en bas à gauche), calées sur map11.png.
   - Camps de jungle : symétrie centrale pour le côté rouge.
   - Points des lignes (top, mid, bot) : symétrie par rapport à la diagonale, pour que le top reste en haut. */
window.LolMap = (() => {
  const IMG = 'img/minimap/';
  // Camps et objectifs : nom, icône, taille, teinte (les icônes du jeu sont teintées en jeu)
  const C = {
    red: { n: 'Red (Brambleback)', i: 'red', s: 7, hue: '' },
    blue: { n: 'Blue (Sentinelle)', i: 'blue', s: 7, hue: 'blue' },
    krug: { n: 'Krugs', i: 'camp', s: 8.5 },
    rap: { n: 'Raptors', i: 'camp', s: 8.5 },
    wolf: { n: 'Loups', i: 'camp', s: 8.5 },
    gromp: { n: 'Gromp', i: 'camp', s: 8.5 },
    scut: { n: 'Crabe (Carapateur)', i: 'camp', s: 8.5, hue: 'teal' },
    drag: { n: 'Dragon', i: 'dragon', s: 8.5 },
    baron: { n: 'Nid du Baron : Larves, Héraut, Baron', i: 'baron', s: 8.5 }
  };
  const P = { red: [52, 72], krug: [56, 81], rap: [47, 62], wolf: [26, 56], blue: [25, 46], gromp: [14, 41] };
  const mir = ([x, y]) => [100 - x, 100 - y];
  const swap = ([x, y]) => [y, x];
  const camps = [];
  for (const k in P) { camps.push({ k, s: 'b', p: P[k] }); camps.push({ k, s: 'r', p: mir(P[k]) }); }
  camps.push({ k: 'scut', s: 't', p: [24, 37] }, { k: 'scut', s: 'd', p: [76, 63] }, { k: 'baron', s: 't', p: [33, 28] }, { k: 'drag', s: 'd', p: [67, 70] });
  const find = (s, k) => camps.find(c => c.s === s && c.k === k);

  // Tours côté bleu (top, mid, bot : extérieure, intérieure, inhibiteur)
  const TOWERS = [[8, 30], [8, 52], [9, 70], [41, 59], [35, 66], [27, 73], [70, 92], [48, 92], [30, 91]];
  const LANES = { top: 'M8 66 L8 13 Q8 7 14 7 L66 7', mid: 'M27 73 L73 27', bot: 'M34 92 L86 92 Q92 92 92 86 L92 34' };

  // Objectifs affichés dans la légende : clé timers.json -> icône
  const OBJ = [
    { id: 'buffs', icon: 'red', name: 'Les buffs (Red et Blue)' },
    { id: 'scut', icon: 'scut', name: 'Crabes (Carapateurs)' },
    { id: 'drag', icon: 'drag', name: 'Dragon' },
    { id: 'grubs', icon: 'grub', name: 'Larves du Néant' },
    { id: 'herald', icon: 'herald', name: 'Héraut' },
    { id: 'baron', icon: 'baron', name: 'Baron Nashor' }
  ];
  const ICON = { red: 'red', scut: 'camp', drag: 'dragon', grub: 'grub', herald: 'riftherald', baron: 'baron', blue: 'blue', camp: 'camp' };
  const TYPE = { stand: 'Place-toi', ward: 'Balise', bush: 'Buisson', tower: 'Limite', retreat: 'Retour' };

  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let uid = 0;

  function defs(id) {
    return `<defs>
  <filter id="${id}-rc" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.2052 0.2923 -0.2592 0 0.0078  -0.8776 1.7076 -0.7903 0 0.0392  -1.1962 1.9281 -0.7432 0 0.0745  0 0 0 1 0"/></filter>
  <filter id="${id}-blue" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="185"/></filter>
  <filter id="${id}-teal" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="150"/></filter>
  <filter id="${id}-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="${id}-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0E6D2"/><stop offset=".55" stop-color="#C8AA6E"/><stop offset="1" stop-color="#785A28"/></linearGradient>
  <radialGradient id="${id}-bb"><stop offset="0" stop-color="#0AC8B9" stop-opacity=".55"/><stop offset="1" stop-color="#005A82" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}-rb"><stop offset="0" stop-color="#E84057" stop-opacity=".55"/><stop offset="1" stop-color="#7A1020" stop-opacity="0"/></radialGradient>
 </defs>`;
  }
  function base(id, side) {
    const me = side === 'b' ? [6, 94] : [94, 6], foe = side === 'b' ? [94, 6] : [6, 94];
    return `${defs(id)}<image href="img/map/map11.png" x="0" y="0" width="100" height="100" filter="url(#${id}-rc)" preserveAspectRatio="none"/>
 <circle cx="${me[0]}" cy="${me[1]}" r="11" fill="url(#${id}-bb)"/><circle cx="${foe[0]}" cy="${foe[1]}" r="11" fill="url(#${id}-rb)"/>
 <path d="M${me[0]} ${me[1] - 3.4}l2.6 3.4-2.6 3.4-2.6-3.4z" fill="#CDFAFA" stroke="#0AC8B9" stroke-width=".6" filter="url(#${id}-glow)"/>
 <path d="M${foe[0]} ${foe[1] - 3.4}l2.6 3.4-2.6 3.4-2.6-3.4z" fill="#F5A3AE" stroke="#E84057" stroke-width=".6" filter="url(#${id}-glow)"/>
 <g class="mm-lbl" font-size="2.7" font-weight="800" letter-spacing=".25">
  <text x="${side === 'b' ? 13 : 87}" y="${side === 'b' ? 97.6 : 4.4}" text-anchor="${side === 'b' ? 'start' : 'end'}" fill="#CDFAFA">TA BASE</text>
  <text x="${side === 'b' ? 87 : 13}" y="${side === 'b' ? 4.4 : 97.6}" text-anchor="${side === 'b' ? 'end' : 'start'}" fill="#F5A3AE">ENNEMI</text>
 </g>
 <g class="mm-lbl" font-size="2.3" font-weight="700" fill="#C8AA6E" letter-spacing=".3" opacity=".9">
  <text x="3.2" y="42" transform="rotate(-90 3.2 42)" text-anchor="middle">TOP</text><text x="62" y="98.4" text-anchor="middle">BOT</text>
  <text x="54" y="52" transform="rotate(-45 54 52)" text-anchor="middle">MID</text></g>`;
  }
  // Une icône de la mini-carte, avec sa zone de survol (infobulle)
  function icon(id, c, dim, tip) {
    const m = C[c.k], s = m.s, [x, y] = c.p;
    const f = m.hue ? ` filter="url(#${id}-${m.hue})"` : '';
    return `<g class="mm-hot" opacity="${dim}"${tip ? ` tabindex="0" data-tip="${esc(tip)}"` : ''}><circle cx="${x}" cy="${y}" r="${s / 2 + .4}" fill="#010A13" opacity=".55"/><image href="${IMG}${m.i}.png" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}"${f}/></g>`;
  }
  function numBadge(id, x, y, n, fill, tip) {
    return `<g class="mm-hot mm-num"${tip ? ` tabindex="0" data-tip="${esc(tip)}"` : ''}><rect x="${x - 2.1}" y="${y - 2.1}" width="4.2" height="4.2" transform="rotate(45 ${x} ${y})" fill="${fill || `url(#${id}-gold)`}" stroke="#463714" stroke-width=".45"/><text x="${x}" y="${y + .95}" font-size="2.7" text-anchor="middle" font-weight="900" fill="#010A13">${n}</text></g>`;
  }
  function arrow(a, b, color, w = .75, gapA = 4, gapB = 4.6, cls = 'mm-path') {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const ex = b[0] - ux * gapB, ey = b[1] - uy * gapB, px = -uy, py = ux;
    return `<line class="${cls}" x1="${a[0] + ux * gapA}" y1="${a[1] + uy * gapA}" x2="${ex}" y2="${ey}" stroke="${color}" stroke-width="${w}"/>` +
      `<polygon points="${ex + ux * 1.6},${ey + uy * 1.6} ${ex + px * 1.1},${ey + py * 1.1} ${ex - px * 1.1},${ey - py * 1.1}" fill="${color}"/>`;
  }
  const tipHTML = (title, time, text) => `<b class="tp-name">${esc(title)}</b>${time ? `<span class="tp-time">${esc(time)}</span>` : ''}${text ? `<p>${text}</p>` : ''}`;

  // Infobulles des camps (non numérotés) et objectifs
  function campTip(c, objs) {
    const byIcon = { drag: 'drag', baron: 'baron', scut: 'scut', red: 'buffs', blue: 'buffs' };
    const o = objs.find(o => o.id === byIcon[c.k]);
    if (c.k === 'baron') {
      const g = objs.filter(o => ['grubs', 'herald', 'baron'].includes(o.id));
      return `<b class="tp-name">Nid du Baron</b>${g.map(o => `<span class="tp-time">${esc(o.name)} : ${esc(o.spawn)}${o.back ? ' · ' + esc(o.back) : ''}</span><p>${o.text}</p>`).join('')}`;
    }
    if (o) return tipHTML(C[c.k].n, `${o.spawn}${o.back ? ' · ' + o.back : ''}`, o.text);
    return tipHTML(C[c.k].n, '', '');
  }

  // Points de gank (chemin propre à un jungler qui va aider une ligne tôt)
  const GANK = { top: [13, 21], mid: [52, 49], bot: [80, 87] };
  const routeOf = (tpl, guide) => guide?.v2?.route?.path || tpl.map.path;
  const pathPoint = (side, k) => k.startsWith('gank:') ? { k, s: side, p: GANK[k.slice(5)], gank: k.slice(5) }
    : k === 'scut' ? find(side === 'b' ? 't' : 'd', 'scut') : k === 'drag' ? find('d', 'drag') : k === 'baron' ? find('t', 'baron') : find(side, k);
  function gankIcon(c, tip) {
    const [x, y] = c.p, R = { top: 'top', mid: 'middle', bot: 'bottom' }[c.gank];
    return `<g class="mm-hot" tabindex="0" data-tip="${esc(tip)}"><circle cx="${x}" cy="${y}" r="4.2" fill="#010A13" stroke="#C8AA6E" stroke-width=".5"/><image href="img/position/position-${R}.svg" x="${x - 3}" y="${y - 3}" width="6" height="6"/></g>`;
  }
  // Carte jungle : chemin numéroté
  function drawJungle(id, side, tpl, ctx) {
    const path = routeOf(tpl, ctx.guide).map(k => pathPoint(side, k));
    const pts = legendPoints(tpl, ctx.guide);
    let s = base(id, side);
    s += '<g class="mm-route">';
    for (let i = 0; i < path.length - 1; i++) s += arrow(path[i].p, path[i + 1].p, '#F0E6D2');
    s += '</g>';
    const onPath = new Set(path);
    const mine = c => c.s === side || onPath.has(c) || c.k === 'drag' || c.k === 'baron';
    camps.forEach(c => { if (!onPath.has(c)) s += icon(id, c, mine(c) ? .95 : .4, campTip(c, ctx.objs)); });
    path.forEach((c, i) => { const p = pts[i]; const tip = tipHTML(`${i + 1}. ${p.title}`, p.time, p.text + (p.note ? `<br><span class="tp-champ">➤ ${p.note}</span>` : '')); if (c.gank) { s += gankIcon(c, tip); return; } s += icon(id, c, 1, tipHTML(`${i + 1}. ${p.title}`, p.time, p.text + (p.note ? `<br><span class="tp-champ">➤ ${p.note}</span>` : ''))); });
    path.forEach((c, i) => { const p = pts[i]; s += numBadge(id, c.p[0] + 3.4, c.p[1] - 3.4, i + 1, '', tipHTML(`${i + 1}. ${p.title}`, p.time, p.text + (p.note ? `<br><span class="tp-champ">➤ ${p.note}</span>` : ''))); });
    return s;
  }

  // Carte des laners : ligne surlignée, tours, buissons, points numérotés, chemin de retour
  const NUMFILL = { ward: '#0AC8B9', bush: '#5fbf6a', tower: '#E84057', retreat: '#9be39b' };
  function drawLane(id, side, tpl, ctx) {
    const m = tpl.map, T = side === 'b' ? (p => p) : swap;
    const pts = legendPoints(tpl, ctx.guide);
    let s = base(id, side);
    const lane = side === 'b' ? LANES[m.lane] : LANES[m.lane].replace(/(-?[\d.]+) (-?[\d.]+)/g, '$2 $1');
    s += `<path d="${lane}" fill="none" stroke="#C8AA6E" stroke-width="7" stroke-linecap="round" opacity=".16"/>`;
    s += `<path class="mm-lane" d="${lane}" fill="none" stroke="#F0E6D2" stroke-width="1.1" stroke-linecap="round" opacity=".75" filter="url(#${id}-glow)"/>`;
    for (const b of m.bushes || []) { const [x, y] = T(b); s += `<ellipse cx="${x}" cy="${y}" rx="2.8" ry="1.8" fill="#3aa05a" fill-opacity=".45" stroke="#7fe08a" stroke-width=".35"/>`; }
    camps.forEach(c => {
      const big = ['scut', 'drag', 'baron'].includes(c.k), isBuff = c.k === 'red' || c.k === 'blue';
      s += icon(id, c, big ? 1 : isBuff ? (c.s === side ? .85 : .45) : .3, big || isBuff ? campTip(c, ctx.objs) : tipHTML(C[c.k].n, '', ''));
    });
    const ally = TOWERS.map(T), enemy = TOWERS.map(p => T(swap(p)));
    const tw = (p, ally) => `<g class="mm-hot" tabindex="0" data-tip="${esc(tipHTML(ally ? 'Tour alliée' : 'Tour ennemie', '', ally ? 'Elle te protège : recule sous elle si tu es en danger.' : 'Elle tape très fort : ne passe pas dessous au début.'))}"><circle cx="${p[0]}" cy="${p[1]}" r="2.1" fill="${ally ? '#0AC8B9' : '#E84057'}" opacity=".35"/><image href="${IMG}tower.png" x="${p[0] - 2}" y="${p[1] - 2}" width="4" height="4"${ally ? ` filter="url(#${id}-blue)"` : ''}/></g>`;
    ally.forEach(p => { s += tw(p, true); });
    enemy.forEach(p => { s += tw(p, false); });
    const placed = [];
    let badges = '';
    m.points.forEach((pt, i) => {
      const p = T(pt.pos), lp = pts[i];
      if (pt.type === 'retreat' && pt.path) {
        const pp = pt.path.map(T);
        s += '<g class="mm-route">';
        for (let j = 0; j < pp.length - 1; j++) s += arrow(pp[j], pp[j + 1], '#9be39b', .75, j ? 0 : 2.5, j === pp.length - 2 ? 3 : 0, 'mm-path');
        s += '</g>';
      }
      if (pt.type === 'tower') {
        s += `<circle class="mm-danger" cx="${p[0]}" cy="${p[1]}" r="5" fill="#E84057" fill-opacity=".12" stroke="#E84057" stroke-width=".6" stroke-dasharray="1.4 .8"/>`;
      }
      if (pt.type === 'ward') s += `<image href="${IMG}minimap_ward_green_full.png" x="${p[0] - 2}" y="${p[1] - 2}" width="4" height="4"/>`;
      if (pt.type === 'stand') s += `<circle cx="${p[0]}" cy="${p[1]}" r="1.5" fill="#CDFAFA" stroke="#0AC8B9" stroke-width=".5"/>`;
      // Losange numéroté : premier coin libre autour du point (pas de chevauchement entre numéros)
      const off = (pt.type === 'tower' ? 5 : 3.2) * .75;
      const tries = [[1, -1], [-1, -1], [1, 1], [-1, 1], [1.8, -.2], [-1.8, -.2], [0, -1.8], [0, 1.8]];
      let bx, by;
      for (const [dx, dy] of tries) {
        bx = Math.min(97, Math.max(3, p[0] + dx * off)); by = Math.min(97, Math.max(3, p[1] + dy * off));
        if (placed.every(([qx, qy]) => Math.hypot(qx - bx, qy - by) > 6.2)) break;
      }
      placed.push([bx, by]);
      badges += numBadge(id, bx, by, i + 1, NUMFILL[pt.type], tipHTML(`${i + 1}. ${lp.title}`, lp.time, lp.text + (lp.note ? `<br><span class="tp-champ">➤ ${lp.note}</span>` : '')));
    });
    return s + badges;
  }

  function draw(svg, side, tpl, ctx) {
    const id = 'mm' + (++uid);
    svg.innerHTML = tpl.map.kind === 'jungle' ? drawJungle(id, side, tpl, ctx) : drawLane(id, side, tpl, ctx);
  }

  // Éléments de légende : points numérotés puis objectifs
  function legendPoints(tpl, guide) {
    const notes = guide?.mapNotes || {};
    if (tpl.map.kind === 'jungle') {
      const info = Object.fromEntries(tpl.map.path.map((k, i) => [k, tpl.map.camps[i]]));
      Object.assign(info, tpl.map.extra || {});
      return routeOf(tpl, guide).map((k, i) => {
        const c = info[k] || { title: k, time: '', text: '', short: '' };
        const gank = k.startsWith('gank:') ? k.slice(5) : '';
        const icon = gank ? `img/position/position-${{ top: 'top', mid: 'middle', bot: 'bottom' }[gank]}.svg` : IMG + C[k].i + '.png';
        const first = i === 0 && tpl.map.firstNote ? ' ' + tpl.map.firstNote : '';
        return { n: i + 1, type: 'stand', camp: k, icon, hue: gank ? '' : C[k].hue || '', title: c.title, time: c.time, text: c.text + first, short: c.short, note: notes[i + 1] };
      });
    }
    return tpl.map.points.map((p, i) => ({ n: i + 1, type: p.type, tag: TYPE[p.type], title: p.title, time: p.time, text: p.text, short: p.short, note: notes[i + 1] }));
  }
  function legendObjectives(tpl, timers) {
    const byId = Object.fromEntries(timers.list.map(t => [t.id, t]));
    const skip = tpl.map.kind === 'jungle' ? ['buffs', 'scut'] : [];
    return OBJ.filter(o => !skip.includes(o.id) && tpl.objectives[o.id]).map(o => {
      const t = byId[o.id] || {};
      const back = !t.respawn ? '' : /min/.test(t.respawn) ? `revient ${t.respawn} après` : t.respawn;
      return { id: o.id, icon: IMG + ICON[o.icon] + '.png', hue: o.icon === 'scut' ? 'teal' : '', name: o.name, spawn: t.spawn, back, text: tpl.objectives[o.id].do, short: tpl.objectives[o.id].short };
    });
  }
  const iconsLegend = () => [
    { i: IMG + 'red.png', n: 'Red (Brambleback)' }, { i: IMG + 'blue.png', n: 'Blue (Sentinelle)', hue: 'blue' },
    { i: IMG + 'camp.png', n: 'Petits camps' }, { i: IMG + 'camp.png', n: 'Crabe (Carapateur)', hue: 'teal' },
    { i: IMG + 'dragon.png', n: 'Dragon' }, { i: IMG + 'baron.png', n: 'Nid du Baron' }];

  // Mode compact : position d'un camp ou d'un objectif, et fond de carte (avec la ligne du rôle en surbrillance)
  const campPos = (s, k) => (k === 'drag' ? find('d', 'drag') : k === 'baron' ? find('t', 'baron') : find(s, k)).p;
  function board(svg, side, lane) {
    const id = 'mm' + (++uid);
    let s = base(id, side);
    if (lane && LANES[lane]) {
      const d = side === 'b' ? LANES[lane] : LANES[lane].replace(/(-?[\d.]+) (-?[\d.]+)/g, '$2 $1');
      s += `<path d="${d}" fill="none" stroke="#C8AA6E" stroke-width="7" stroke-linecap="round" opacity=".16"/><path class="mm-lane" d="${d}" fill="none" stroke="#F0E6D2" stroke-width="1.1" stroke-linecap="round" opacity=".7" filter="url(#${id}-glow)"/>`;
    }
    svg.innerHTML = s;
  }
  return { draw, legendPoints, legendObjectives, iconsLegend, TYPE, campPos, board };
})();
