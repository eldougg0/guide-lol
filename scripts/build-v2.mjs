// Fiches v2 (Débutant + Avancé) : valide les fichiers redaction/v2/<Id>.mjs et les fusionne
// dans data/guides/<Id>.json (clé roles.<rôle>.v2).
// Usage : node scripts/build-v2.mjs            (valide + écrit)
//         node scripts/build-v2.mjs --check    (valide seulement)
//
// Format d'un fichier redaction/v2/<Id>.mjs :
//   export default { id: 'Malphite', roles: { top: {
//     identity: { deb, adv },                       // 2-3 phrases : ce qu'il fait + comment il gagne
//     spells: { P|A|Z|E|R: { deb: [usage, piège], adv: [usage, piège], kw: [compact débutant, compact avancé] } },
//     links: { deb, adv },                          // interactions entre les sorts
//     combos: [{ n: 'nom', k: 'FL R Z E AA', deb, adv }],   // le 1er = combo principal (mode compact)
//     plan: { deb: [[quand, texte]...], adv: [[quand, texte]...] },
//     route: { path: ['red','krug',...,'gank:top'], deb, adv },   // jungle (optionnel)
//     waves: [[situation, texte]...]   (laners, avancé)  |  pathing: [[situation, texte]...] (jungle, avancé)
//     spikes: { strong, weak, list: [[quand, texte, idObjet?]...] },               // avancé
//     matchups: { hard: [[IdChampion, texte] x5], easy: [[IdChampion, texte] x5] }, // avancé
//     synergy: [[IdChampion, texte]...],                                            // avancé
//     builds: [[situation, [idsObjets], raison]...],                                // avancé
//     teamfight: 'texte',                                                           // avancé
//     mistakes: { deb: [[titre, texte]...], adv: [...] },
//     enemy: { deb: [[ce qu'il fait, ta parade]...], adv: [...] },
//     compact: { deb: { early: [], mid: [], late: [], keys: [3] }, adv: { ... } }   // 3 à 6 mots par ligne
//   } } };
// Balises dans les textes : <kbd>A</kbd> touche · [[terme]] ou [[texte|terme]] mot du lexique (infobulle)
//   {i:3031} objet (icône + nom) · {c:Jinx} champion (icône + nom) · «Nom» nom officiel d'un sort/objet/rune.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'data'), SRC = join(ROOT, 'redaction', 'v2');
const CHECK = process.argv.includes('--check');
const rd = async f => JSON.parse(await readFile(f, 'utf8'));
const meta = await rd(join(DATA, 'meta.json'));
const champs = await rd(join(DATA, 'champions.json'));
const items = await rd(join(DATA, 'items.json'));
const summs = await rd(join(DATA, 'summoners.json'));
const common = await rd(join(DATA, 'common.json'));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const LEX = new Set();
for (const [, t, alias] of common.lexique) { LEX.add(norm(t)); String(alias || '').split(/,\s*/).filter(Boolean).forEach(a => LEX.add(norm(a))); }
const RUNES = ['Conquérant', 'Poigne de l\'immortel', 'Comète arcanique', 'Électrocution', 'Premier coup', 'Attaque soutenue', 'Invocation : Aery', 'Gardien', 'Après-coup', 'Moisson noire', 'Tempo mortel', 'Jeu de jambes', 'Prédateur', 'Rythme meurtrier', 'Grêle de lames', 'Sort amélioré : Glace'];
const KNOWN_GLOBAL = new Set([...Object.values(items).map(i => norm(i.name)), ...Object.values(summs).map(s => norm(s.name)), ...RUNES.map(norm)]);
const CHAMP = Object.fromEntries(champs.map(c => [c.id, c]));
const ROLES = ['top', 'jungle', 'mid', 'adc', 'support'];
const CAMPS = ['red', 'blue', 'krug', 'rap', 'wolf', 'gromp', 'scut', 'gank:top', 'gank:mid', 'gank:bot', 'drag', 'baron'];
const TOKENS = /^(A|Z|E|R|AA|FL|D|F|P)$/;

const errors = [], warns = [];
const words = s => String(s).replace(/<[^>]+>/g, '').replace(/\[\[(?:([^\]|]+)\|)?([^\]]+)\]\]/g, (m, a, b) => a || b).replace(/\{[ic]:[^}]+\}/g, 'X').trim().split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length;

function checkText(where, s, ctx) {
  if (typeof s !== 'string' || !s.trim()) { errors.push(`${where} : texte vide`); return; }
  for (const m of s.matchAll(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g)) if (!LEX.has(norm(m[1]))) errors.push(`${where} : « ${m[1]} » absent du lexique`);
  for (const m of s.matchAll(/\{i:(\d+)\}/g)) if (!items[m[1]]) errors.push(`${where} : objet ${m[1]} inconnu`);
  for (const m of s.matchAll(/\{c:([A-Za-z]+)\}/g)) if (!CHAMP[m[1]]) errors.push(`${where} : champion ${m[1]} inconnu`);
  for (const m of s.matchAll(/«\s*([^»]+?)\s*»/g)) { const n = norm(m[1]); if (!ctx.names.has(n) && !KNOWN_GLOBAL.has(n) && !ctx.descs.includes(n)) errors.push(`${where} : nom « ${m[1]} » introuvable (sort, objet ou rune)`); }
  if (/(^|[^\w{:'’-])[QW](?=$|[^\w'’])/.test(s.replace(/<[^>]+>/g, ' '))) errors.push(`${where} : touche Q ou W (clavier QWERTY) : écris A ou Z (AZERTY)`);
  if (ctx.mode === 'deb' && /\[\[/.test(s)) warns.push(`${where} : lien de lexique en mode Débutant (explique plutôt le mot)`);
  if ((s.match(/<b>/g) || []).length !== (s.match(/<\/b>/g) || []).length) errors.push(`${where} : balise <b> mal fermée`);
}

function validate(id, role, g, dd, guideBuild) {
  const W = `${id}/${role}`;
  const names = new Set([norm(dd.passive.name), ...dd.spells.map(s => norm(s.name)), norm(dd.name)]);
  const descs = norm([dd.passive.desc, ...dd.spells.map(s => s.desc)].join(" "));
  const t = (where, s, mode) => checkText(`${W} ${where}`, s, { names, descs, mode });
  const pair = (where, o) => { if (!o) return errors.push(`${W} ${where} : manquant`); t(where + '.deb', o.deb, 'deb'); t(where + '.adv', o.adv, 'adv'); };
  pair('identity', g.identity);
  for (const k of ['P', 'A', 'Z', 'E', 'R']) {
    const s = g.spells?.[k];
    if (!s) { errors.push(`${W} sort ${k} manquant`); continue; }
    s.deb?.forEach((x, i) => t(`sort ${k} deb[${i}]`, x, 'deb'));
    s.adv?.forEach((x, i) => t(`sort ${k} adv[${i}]`, x, 'adv'));
    if (s.deb?.length !== 2 || s.adv?.length !== 2) errors.push(`${W} sort ${k} : il faut [usage, piège] en deb et en adv`);
    if (!s.kw || s.kw.length !== 2) errors.push(`${W} sort ${k} : kw [débutant, avancé] manquant`);
    else s.kw.forEach(x => { const n = words(x); if (n < 2 || n > 6) errors.push(`${W} sort ${k} kw « ${x} » : ${n} mots (2 à 6)`); });
  }
  pair('links', g.links);
  if (!g.combos?.length) errors.push(`${W} combos manquants`);
  g.combos?.forEach((c, i) => {
    c.k.split(/\s+/).forEach(tok => { if (!TOKENS.test(tok)) errors.push(`${W} combo ${i} : touche « ${tok} » inconnue`); });
    t(`combo ${i} deb`, c.deb, 'deb'); t(`combo ${i} adv`, c.adv, 'adv');
  });
  for (const m of ['deb', 'adv']) {
    if (!g.plan?.[m]?.length) errors.push(`${W} plan.${m} manquant`);
    g.plan?.[m]?.forEach(([q, x], i) => { t(`plan.${m}[${i}] quand`, q, m); t(`plan.${m}[${i}]`, x, m); });
    if ((g.mistakes?.[m]?.length || 0) < 3) errors.push(`${W} mistakes.${m} : au moins 3`);
    g.mistakes?.[m]?.forEach(([a, b], i) => { t(`erreur.${m}[${i}] titre`, a, m); t(`erreur.${m}[${i}]`, b, m); });
    if ((g.enemy?.[m]?.length || 0) < 2) errors.push(`${W} enemy.${m} : au moins 2`);
    g.enemy?.[m]?.forEach(([a, b], i) => { t(`ennemi.${m}[${i}] quoi`, a, m); t(`ennemi.${m}[${i}] parade`, b, m); });
    const cp = g.compact?.[m];
    if (!cp) { errors.push(`${W} compact.${m} manquant`); continue; }
    for (const ph of ['early', 'mid', 'late', 'keys']) {
      if (!cp[ph]?.length) errors.push(`${W} compact.${m}.${ph} manquant`);
      cp[ph]?.forEach(x => { const n = words(x); if (n < 2 || n > 6) errors.push(`${W} compact.${m}.${ph} « ${x} » : ${n} mots (2 à 6)`); t(`compact.${m}.${ph}`, x, 'adv'); });
    }
    if (cp.keys?.length !== 3) errors.push(`${W} compact.${m}.keys : exactement 3 rappels`);
  }
  if (role === 'jungle') {
    if (g.route) {
      g.route.path.forEach(k => { if (!CAMPS.includes(k)) errors.push(`${W} route : camp « ${k} » inconnu`); });
      pair('route', g.route);
    }
    if (!g.pathing?.length) errors.push(`${W} pathing (avancé) manquant`);
    g.pathing?.forEach(([a, b], i) => { t(`pathing[${i}]`, a, 'adv'); t(`pathing[${i}]`, b, 'adv'); });
  } else {
    if (!g.waves?.length) errors.push(`${W} waves (avancé) manquant`);
    g.waves?.forEach(([a, b], i) => { t(`waves[${i}]`, a, 'adv'); t(`waves[${i}]`, b, 'adv'); });
  }
  if (!g.spikes) errors.push(`${W} spikes manquant`);
  else { t('spikes.strong', g.spikes.strong, 'adv'); t('spikes.weak', g.spikes.weak, 'adv'); g.spikes.list.forEach(([q, x, it], i) => { t(`spike[${i}]`, x, 'adv'); if (it && !items[it]) errors.push(`${W} spike ${i} : objet ${it} inconnu`); const n = words(q); if (n > 4) errors.push(`${W} spike ${i} « ${q} » trop long`); }); }
  for (const side of ['hard', 'easy']) {
    const l = g.matchups?.[side] || [];
    if (l.length !== 5) errors.push(`${W} matchups.${side} : ${l.length} au lieu de 5`);
    l.forEach(([c, x]) => {
      if (!CHAMP[c]) errors.push(`${W} matchup ${c} inconnu`);
      else if (c === id) errors.push(`${W} matchup contre lui-même`);
      else if (role !== 'jungle' || true) { if (!CHAMP[c].roles.includes(role)) warns.push(`${W} matchup ${c} : ne joue pas ${role} d'après champions.json`); }
      t(`matchup ${c}`, x, 'adv');
    });
  }
  const mu = [...(g.matchups?.hard || []), ...(g.matchups?.easy || [])].map(x => x[0]);
  if (new Set(mu).size !== mu.length) errors.push(`${W} matchups : doublon`);
  if (!g.synergy?.length) errors.push(`${W} synergy manquant`);
  g.synergy?.forEach(([c, x]) => { if (!CHAMP[c]) errors.push(`${W} synergie ${c} inconnu`); t(`synergie ${c}`, x, 'adv'); });
  if ((g.builds?.length || 0) < 4) errors.push(`${W} builds : au moins 4 situations`);
  g.builds?.forEach(([s]) => { if (/^standard/i.test(s)) errors.push(`${W} builds : pas de ligne « Standard » (le build principal est celui de la boutique)`); });
  const core = new Set(Object.values(guideBuild || {}).flat().filter(x => typeof x === 'number'));
  g.spikes?.list?.forEach(([q, , it]) => { if (it && !core.has(it)) errors.push(`${W} spike « ${q} » : l'objet ${it} n'est pas dans le build de la boutique`); });
  g.builds?.forEach(([s, ids, why], i) => { t(`build[${i}] situation`, s, 'adv'); t(`build[${i}] raison`, why, 'adv'); ids.forEach(x => { if (!items[x]) errors.push(`${W} build ${i} : objet ${x} inconnu`); }); });
  t('teamfight', g.teamfight, 'adv');
}

// Ressemblance entre fiches : groupes de 4 mots partagés (nom du champion masqué)
function shingles(g, dd) {
  const all = JSON.stringify([g.identity, g.spells, g.links, g.plan, g.mistakes, g.enemy, g.teamfight, g.spikes])
    .replace(/<[^>]+>|\\"|[{}[\]",:]/g, ' ').toLowerCase().split(new RegExp(norm(dd.name), 'g')).join(' X ');
  const w = all.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(x => x.length > 2);
  const set = new Set();
  for (let i = 0; i + 3 < w.length; i++) set.add(w.slice(i, i + 4).join(' '));
  return set;
}

const files = (await readdir(SRC).catch(() => [])).filter(f => f.endsWith('.mjs'));
const docs = [];
for (const f of files) {
  const mod = (await import(pathToFileURL(join(SRC, f)).href)).default;
  const dd = await rd(join(DATA, 'ddragon', mod.id + '.json'));
  if (!CHAMP[mod.id]) { errors.push(`${f} : id ${mod.id} inconnu`); continue; }
  for (const [role, g] of Object.entries(mod.roles)) {
    if (!ROLES.includes(role)) { errors.push(`${mod.id} : rôle ${role} inconnu`); continue; }
    if (!CHAMP[mod.id].roles.includes(role)) warns.push(`${mod.id} : rôle ${role} absent de champions.json`);
    const gfile = await rd(join(DATA, 'guides', mod.id + '.json')).catch(() => null);
    validate(mod.id, role, g, dd, gfile?.roles?.[role]?.build);
    docs.push({ id: mod.id, role, g, sh: shingles(g, dd) });
  }
}
const sim = [];
for (let i = 0; i < docs.length; i++) for (let j = i + 1; j < docs.length; j++) {
  const a = docs[i].sh, b = docs[j].sh; let inter = 0; for (const x of a) if (b.has(x)) inter++;
  const jac = inter / (a.size + b.size - inter || 1);
  sim.push([jac, `${docs[i].id}/${docs[i].role}`, `${docs[j].id}/${docs[j].role}`, docs[i].id === docs[j].id]);
}
sim.sort((a, b) => b[0] - a[0]);
// Même champion, rôles différents : le kit est le même, on tolère plus de recoupements (0,30).
const tooClose = sim.filter(s => s[0] > (s[3] ? 0.30 : 0.12));
tooClose.forEach(([j, a, b]) => errors.push(`Fiches trop proches : ${a} ↔ ${b} (${j.toFixed(3)})`));

warns.forEach(w => console.log('⚠ ' + w));
if (errors.length) { errors.forEach(e => console.log('✘ ' + e)); console.log(`\n${errors.length} erreur(s).`); process.exit(1); }
console.log(`Fiches v2 : ${docs.length} (champion + rôle) dans ${files.length} fichier(s). Aucune erreur.`);
const simX = sim.filter(s => !s[3]);
if (simX.length) console.log(`Ressemblance max entre champions : ${simX[0][0].toFixed(3)} (${simX[0][1]} ↔ ${simX[0][2]})`);
if (!CHECK) {
  for (const f of files) {
    const mod = (await import(pathToFileURL(join(SRC, f)).href)).default;
    const p = join(DATA, 'guides', mod.id + '.json');
    const guide = await rd(p);
    for (const [role, g] of Object.entries(mod.roles)) {
      guide.roles[role] = guide.roles[role] || {};
      guide.roles[role].v2 = { ...g, patch: meta.patch };
    }
    guide.v2updated = new Date().toISOString().slice(0, 10);
    await writeFile(p, JSON.stringify(guide, null, 1) + '\n');
  }
  console.log('Écrit dans data/guides/.');
}
