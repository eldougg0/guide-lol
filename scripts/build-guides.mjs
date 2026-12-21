// Convertit des fichiers de rédaction compacts en data/guides/<Id>.json, puis valide tous les guides.
// Usage : node scripts/build-guides.mjs [fichier-source.mjs ...]
//         node scripts/build-guides.mjs --check      (valide seulement)
//
// Format compact d'un fichier source (module JS qui exporte un tableau) :
//   export default [
//     ["Ahri", "Ahri, la renarde à neuf queues", {
//       mid: {
//         i: "intro", h: "phrase d'accroche (optionnel)",
//         s: { P: ["ce que ça fait", "quand", "version courte"], A: [...], Z: [...], E: [...], R: [...] },
//         //   ou s: "top" pour reprendre les sorts d'un autre rôle, + sx: { A: [...] } pour en remplacer certains
//         o: "AEZAARAZAZRZZEEREE",     // 18 niveaux
//         ot: "texte de l'ordre (optionnel, sinon généré)",
//         su: ["SummonerFlash", "SummonerDot"],  // optionnel (sinon ceux du rôle)
//         sw: { SummonerDot: "quand" },           // optionnel
//         c: "combo", b: [[départ], [principaux], [bottes], [ensuite], "explication"], r: "runes",
//         x: ["titre", "intro", ["éviter"...], ["trop tard"...], "combat d'équipe"],
//         pn: { 1: "note étape" }, mn: { 1: "note point de carte" }
//       }
//     }]
//   ];
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'data');
const PATCH = JSON.parse(await readFile(join(DATA, 'meta.json'), 'utf8')).patch;
const TODAY = new Date().toISOString().slice(0, 10);
const NAMES = { A: 'A', Z: 'Z', E: 'E', R: 'R' };

function orderText(o) {
  const n = { A: 0, Z: 0, E: 0 }, maxed = [];
  for (const k of o) { if (k in n && ++n[k] === 5) maxed.push(k); }
  for (const k of 'AZE') if (!maxed.includes(k)) maxed.push(k);
  const kb = k => `<kbd>${k}</kbd>`;
  const first = o[0];
  let t = first !== maxed[0] && first !== 'R' ? `${kb(first)} au niveau 1, puis ` : '';
  t += `${kb(maxed[0])} en priorité, puis ${kb(maxed[1])}, puis ${kb(maxed[2])}, et ${kb('R')} dès que possible (niveaux 6, 11, 16).`;
  return t.charAt(0).toUpperCase() === '<' ? t : t;
}

function expand(id, tagline, roles) {
  const out = { id, patch: PATCH, updated: TODAY, tagline, roles: {} };
  for (const [role, g] of Object.entries(roles)) {
    let s = typeof g.s === 'string' ? { ...roles[g.s].s } : { ...g.s };
    if (g.sx) Object.assign(s, g.sx);
    const spells = {};
    for (const [k, v] of Object.entries(s)) spells[k] = { simple: v[0], when: v[1], short: v[2] };
    const r = { intro: g.i, spells, order: g.o, orderText: g.ot || (g.o ? orderText(g.o) : '') };
    if (g.h) r.hero = g.h;
    if (g.su) r.summoners = g.su;
    if (g.sw) r.summonersWhen = g.sw;
    if (g.mn) r.mapNotes = g.mn;
    if (g.pn) r.planNotes = g.pn;
    if (g.c) r.combo = g.c;
    if (g.b) r.build = { start: g.b[0], core: g.b[1], boots: g.b[2], extra: g.b[3] || [], text: g.b[4] };
    if (g.r) r.runes = g.r;
    if (g.x) r.outnumbered = { title: g.x[0], intro: g.x[1], avoid: g.x[2], late: g.x[3], teamfight: g.x[4] };
    out.roles[role] = r;
  }
  return out;
}

// Rôles où le R est disponible dès le niveau 1 (pas de règle 6/11/16)
const FREE_ORDER = new Set(['Jayce', 'Elise', 'Nidalee', 'Karma', 'Udyr', 'Aphelios', 'Hwei']);

async function validate() {
  const champs = JSON.parse(await readFile(join(DATA, 'champions.json'), 'utf8'));
  const items = JSON.parse(await readFile(join(DATA, 'items.json'), 'utf8'));
  const summs = JSON.parse(await readFile(join(DATA, 'summoners.json'), 'utf8'));
  const files = (await readdir(join(DATA, 'guides'))).filter(f => f.endsWith('.json'));
  const problems = [];
  let roleCount = 0;
  const have = new Set();
  for (const f of files) {
    const g = JSON.parse(await readFile(join(DATA, 'guides', f), 'utf8'));
    const c = champs.find(x => x.id === g.id);
    if (!c) { problems.push(`${f} : champion inconnu`); continue; }
    have.add(g.id);
    for (const [role, r] of Object.entries(g.roles)) {
      roleCount++;
      const p = m => problems.push(`${g.id} ${role} : ${m}`);
      if (!c.roles.includes(role)) p(`rôle absent de champions.json (${c.roles})`);
      for (const k of ['P', 'A', 'Z', 'E', 'R']) {
        const s = r.spells?.[k];
        if (!s?.simple || !s?.when || !s?.short) p(`sort ${k} incomplet`);
      }
      const o = r.order || '';
      if (!FREE_ORDER.has(g.id)) {
        if (o.length !== 18) p(`ordre de ${o.length} niveaux`);
        const cnt = ch => [...o].filter(x => x === ch).length;
        if (o.length === 18 && (o[5] !== 'R' || o[10] !== 'R' || o[15] !== 'R' || cnt('R') !== 3)) p('R pas aux niveaux 6/11/16');
        if (o.length === 18 && (cnt('A') !== 5 || cnt('Z') !== 5 || cnt('E') !== 5)) p(`répartition ${cnt('A')}/${cnt('Z')}/${cnt('E')}`);
      }
      const b = r.build;
      if (!b) p('pas de build');
      else for (const id of [...b.start, ...b.core, ...b.boots, ...(b.extra || [])]) if (!items[id]) p(`objet ${id} introuvable`);
      for (const s of r.summoners || []) if (!summs[s]) p(`sort d'invocateur ${s} inconnu`);
      if (!r.combo) p('pas de combo');
      if (!r.outnumbered) p('pas de section infériorité');
      if (role === 'jungle' && !r.mapNotes) p('pas de notes de carte (jungle)');
    }
  }
  // Met à jour l'indicateur « guide » dans champions.json
  let changed = 0;
  for (const c of champs) { const v = have.has(c.id); if (c.guide !== v) { c.guide = v; changed++; } }
  if (changed) await writeFile(join(DATA, 'champions.json'), JSON.stringify(champs, null, 1) + '\n');
  const total = champs.reduce((n, c) => n + c.roles.length, 0);
  const missing = champs.flatMap(c => c.roles.map(r => [c.id, r])).filter(([id, r]) => {
    return !files.includes(id + '.json');
  });
  console.log(`Guides : ${have.size}/${champs.length} champions, ${roleCount}/${total} rôles rédigés.`);
  if (problems.length) { console.log(`\n${problems.length} problème(s) :\n - ` + problems.join('\n - ')); process.exitCode = 1; }
  else console.log('Aucun problème.');
  return missing;
}

const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
for (const a of args) {
  const mod = await import(pathToFileURL(resolve(a)).href);
  for (const [id, tagline, roles] of mod.default) {
    const g = expand(id, tagline, roles);
    // fusionne avec un guide existant (ajout de rôles)
    let prev = null;
    try { prev = JSON.parse(await readFile(join(DATA, 'guides', id + '.json'), 'utf8')); } catch {}
    if (prev) g.roles = { ...prev.roles, ...g.roles };
    await writeFile(join(DATA, 'guides', id + '.json'), JSON.stringify(g, null, 1) + '\n');
  }
  console.log(`${a} : ${mod.default.length} champion(s) écrit(s).`);
}
await validate();
