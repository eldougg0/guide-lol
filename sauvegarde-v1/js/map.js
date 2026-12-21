/* Carte de la Faille de l'invocateur (SVG), reprise du guide de référence.
   Coordonnées sur 100 × 100, côté bleu (base en bas à gauche).
   - Camps de jungle : symétrie centrale pour le côté rouge (comme dans la référence).
   - Lignes (top, mid, bot) : symétrie par rapport à la rivière, pour que le top reste en haut. */
window.LolMap = (() => {
  const C = {
    red: { c: '#c8352e', t: 'R', n: 'Red (Brambleback)' }, blue: { c: '#2f7fe0', t: 'B', n: 'Blue (Sentinelle)' }, krug: { c: '#8a6a4a', t: 'K', n: 'Krugs' },
    rap: { c: '#e08a2a', t: 'Rp', n: 'Raptors' }, wolf: { c: '#7c8a96', t: 'L', n: 'Loups' }, gromp: { c: '#3aa05a', t: 'G', n: 'Gromp' },
    scut: { c: '#0ac8b9', t: 'C', n: 'Crabe (Carapateur)' }, drag: { c: '#d9502b', t: 'D', n: 'Dragon' }, baron: { c: '#8a4fc0', t: 'N', n: 'Nid du Baron (Larves, Héraut, Baron)' }
  };
  const P = { red: [52, 74], krug: [57, 83], rap: [46, 63], wolf: [25, 57], blue: [26, 47], gromp: [15, 42] };
  const mir = ([x, y]) => [100 - x, 100 - y];
  const swap = ([x, y]) => [y, x];
  const camps = [];
  for (const k in P) { camps.push({ k, s: 'b', p: P[k] }); camps.push({ k, s: 'r', p: mir(P[k]) }); }
  camps.push({ k: 'scut', s: 't', p: [28, 31] }, { k: 'scut', s: 'd', p: [72, 69] }, { k: 'baron', s: 't', p: [39, 31] }, { k: 'drag', s: 'd', p: [61, 69] });
  const find = (s, k) => camps.find(c => c.s === s && c.k === k);

  // Tours côté bleu (top, mid, bot : extérieure, intérieure, inhibiteur)
  const TOWERS = [[8, 30], [8, 52], [9, 72], [40, 60], [33, 67], [25, 75], [70, 92], [48, 92], [28, 91]];
  const LANES = { top: 'M8 90 L8 8 L90 8', mid: 'M12 88 L88 12', bot: 'M10 92 L92 92 L92 10' };

  // Objectifs affichés dans la légende : clé timers.json -> icône de carte
  const OBJ = [
    { id: 'buffs', icon: 'red', name: 'Les buffs (Red et Blue)' },
    { id: 'scut', icon: 'scut', name: 'Crabes (Carapateurs)' },
    { id: 'drag', icon: 'drag', name: 'Dragon' },
    { id: 'grubs', icon: 'baron', name: 'Larves du Néant' },
    { id: 'herald', icon: 'baron', name: 'Héraut' },
    { id: 'baron', icon: 'baron', name: 'Baron Nashor' }
  ];
  const TYPE = { stand: 'Place-toi', ward: 'Balise', bush: 'Buisson', tower: 'Limite', retreat: 'Retour' };
  const NUMFILL = { stand: '#f0e6d2', ward: '#0ac8b9', bush: '#5fbf6a', tower: '#e84057', retreat: '#9be39b' };

  function base(side) {
    return `<rect width="100" height="100" fill="#0e2216"/>
 <circle cx="50" cy="50" r="48" fill="#1d3b27" opacity=".6"/>
 <path d="M0 6 L6 0 L100 94 L94 100 Z" fill="#123d55"/>
 <g fill="none" stroke="#5c5235" stroke-width="3.4" stroke-linecap="round"><path d="M8 92 L8 8 L92 8"/><path d="M8 92 L92 92 L92 8"/><path d="M12 88 L88 12"/></g>
 <circle cx="6" cy="94" r="9.5" fill="#0b3a6e" stroke="#2f7fe0" stroke-width="1"/><circle cx="94" cy="6" r="9.5" fill="#5a1414" stroke="#c8352e" stroke-width="1"/>
 <text x="2.5" y="86" font-size="3.2" fill="#f0e6d2" font-weight="800">${side === 'b' ? 'TA BASE' : 'ENNEMI'}</text>
 <text x="${side === 'r' ? 78 : 80}" y="17.5" font-size="3.2" fill="#f0e6d2" font-weight="800">${side === 'r' ? 'TA BASE' : 'ENNEMI'}</text>
 <g font-size="2.6" fill="#c8aa6e" font-weight="700">
  <text x="2" y="50" transform="rotate(-90 4 50)">TOP</text><text x="45" y="97.6">BOT</text><text x="41" y="47" transform="rotate(-45 46 50)">MID</text>
  <text x="34" y="18" transform="rotate(45 38 18)" fill="#5fd7f0">RIVIÈRE</text></g>`;
  }
  function icon(c, dim) {
    const m = C[c.k];
    return `<g opacity="${dim}"><circle cx="${c.p[0]}" cy="${c.p[1]}" r="3.2" fill="${m.c}" stroke="#c8aa6e" stroke-width=".7"/><text x="${c.p[0]}" y="${c.p[1] + 1.05}" font-size="${m.t.length > 1 ? 2.3 : 2.9}" text-anchor="middle" fill="#fff" font-weight="800">${m.t}</text></g>`;
  }
  function numBadge(x, y, n, fill) {
    return `<rect x="${x - 2}" y="${y - 2}" width="4" height="4" transform="rotate(45 ${x} ${y})" fill="${fill}" stroke="#463714" stroke-width=".5"/><text x="${x}" y="${y + .95}" font-size="2.6" text-anchor="middle" font-weight="900" fill="#010a13">${n}</text>`;
  }
  function arrow(a, b, color, w = .9, gapA = 4, gapB = 4.6, dash = '2 1.2') {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const ex = b[0] - ux * gapB, ey = b[1] - uy * gapB, px = -uy, py = ux;
    return `<line x1="${a[0] + ux * gapA}" y1="${a[1] + uy * gapA}" x2="${ex}" y2="${ey}" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash}"/>` +
      `<polygon points="${ex + ux * 1.6},${ey + uy * 1.6} ${ex + px * 1.1},${ey + py * 1.1} ${ex - px * 1.1},${ey - py * 1.1}" fill="${color}"/>`;
  }

  // Carte jungle : chemin numéroté (comme la référence)
  function drawJungle(side, tpl) {
    const path = tpl.map.path.map(k => k === 'scut' ? find(side === 'b' ? 't' : 'd', 'scut') : find(side, k));
    let s = base(side);
    for (let i = 0; i < path.length - 1; i++) s += arrow(path[i].p, path[i + 1].p, '#f0e6d2');
    const mine = c => c.s === side || c === path[path.length - 1] || c.k === 'drag' || c.k === 'baron';
    camps.forEach(c => { s += icon(c, mine(c) ? 1 : .35); });
    path.forEach((c, i) => { s += numBadge(c.p[0] + 3.2, c.p[1] - 3.2, i + 1, '#f0e6d2'); });
    return s;
  }

  // Carte des laners : ligne surlignée, tours, buissons, points numérotés, chemin de retour
  function drawLane(side, tpl) {
    const m = tpl.map, T = side === 'b' ? (p => p) : swap;
    let s = base(side);
    s += `<path d="${LANES[m.lane]}" fill="none" stroke="#f0e6d2" stroke-width="6.5" stroke-linecap="round" opacity=".16"/>`;
    s += `<path d="${LANES[m.lane]}" fill="none" stroke="#c8aa6e" stroke-width="3.6" stroke-linecap="round" opacity=".85"/>`;
    for (const b of m.bushes || []) { const [x, y] = T(b); s += `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.9" fill="#2e6b3a" stroke="#5fbf6a" stroke-width=".4" opacity=".9"/>`; }
    // Camps (repères) : buffs nets, petits camps très pâles
    camps.forEach(c => {
      if (c.k === 'scut' || c.k === 'drag' || c.k === 'baron') return;
      const isBuff = c.k === 'red' || c.k === 'blue';
      s += icon(c, isBuff ? (c.s === side ? .9 : .45) : .18);
    });
    camps.filter(c => c.k === 'scut' || c.k === 'drag' || c.k === 'baron').forEach(c => { s += icon(c, 1); });
    // Tours
    const ally = TOWERS.map(T), enemy = TOWERS.map(p => T(swap(p)));
    const tw = (p, col) => `<rect x="${p[0] - 1.5}" y="${p[1] - 1.5}" width="3" height="3" fill="${col}" stroke="#f0e6d2" stroke-width=".35"/>`;
    ally.forEach(p => { s += tw(p, '#2f7fe0'); });
    enemy.forEach(p => { s += tw(p, '#c8352e'); });
    // Points numérotés
    m.points.forEach((pt, i) => {
      const p = T(pt.pos);
      if (pt.type === 'retreat' && pt.path) {
        const pp = pt.path.map(T);
        for (let j = 0; j < pp.length - 1; j++) s += arrow(pp[j], pp[j + 1], '#9be39b', .9, j ? 0 : 2.5, j === pp.length - 2 ? 3 : 0, '1.6 1');
      }
      if (pt.type === 'tower') {
        s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="none" stroke="#e84057" stroke-width=".8" stroke-dasharray="1.4 .8"/>`;
        s += `<path d="M${p[0] - 1.3} ${p[1] - 1.3}l2.6 2.6M${p[0] + 1.3} ${p[1] - 1.3}l-2.6 2.6" stroke="#fff" stroke-width=".6"/>`;
      }
      if (pt.type === 'ward') s += `<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#f0d26e" stroke="#463714" stroke-width=".3"/>`;
      if (pt.type === 'stand') s += `<circle cx="${p[0]}" cy="${p[1]}" r="1.4" fill="#f0e6d2"/>`;
      const off = pt.type === 'tower' ? 5 : 3.4;
      s += numBadge(p[0] + off * .75, p[1] - off * .75, i + 1, NUMFILL[pt.type] || '#f0e6d2');
    });
    return s;
  }

  function draw(svg, side, tpl) {
    svg.innerHTML = tpl.map.kind === 'jungle' ? drawJungle(side, tpl) : drawLane(side, tpl);
  }

  // Éléments de légende : points numérotés puis objectifs
  function legendPoints(tpl, guide) {
    const notes = guide?.mapNotes || {};
    if (tpl.map.kind === 'jungle') {
      return tpl.map.camps.map((c, i) => ({ n: i + 1, type: 'stand', color: C[tpl.map.path[i]].c, title: c.title, time: c.time, text: c.text, short: c.short, note: notes[i + 1] }));
    }
    return tpl.map.points.map((p, i) => ({ n: i + 1, type: p.type, tag: TYPE[p.type], title: p.title, time: p.time, text: p.text, short: p.short, note: notes[i + 1] }));
  }
  function legendObjectives(tpl, timers) {
    const byId = Object.fromEntries(timers.list.map(t => [t.id, t]));
    const skip = tpl.map.kind === 'jungle' ? ['buffs', 'scut'] : [];
    return OBJ.filter(o => !skip.includes(o.id) && tpl.objectives[o.id]).map(o => {
      const t = byId[o.id] || {};
      const back = !t.respawn ? '' : /min/.test(t.respawn) ? `revient ${t.respawn} après` : t.respawn;
      return { id: o.id, icon: C[o.icon], name: o.name, spawn: t.spawn, back, text: tpl.objectives[o.id].do, short: tpl.objectives[o.id].short };
    });
  }
  const iconsLegend = () => Object.values(C).map(m => ({ c: m.c, t: m.t, n: m.n }));

  return { draw, legendPoints, legendObjectives, iconsLegend, TYPE };
})();
