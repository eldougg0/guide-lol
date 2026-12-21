// Construit les données du Lore (data/lore/) à partir des textes rédigés dans redaction/lore/.
// Usage : node scripts/build-lore.mjs           vérifie puis écrit data/lore/
//         node scripts/build-lore.mjs --check   vérifie seulement (code de sortie 1 en cas d'erreur)
//
// Vérifications : termes du lexique et champions cités existent, aucune relation à sens unique
// ni de types incompatibles, aucun lien vers une page qui n'existe pas, factions cohérentes,
// toutes les régions complètes ont tous leurs champions.

import { mkdir, writeFile, readFile, rm, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'redaction', 'lore');
const OUT = join(ROOT, 'data', 'lore');
const CHECK = process.argv.includes('--check');
const U = 'https://universe.leagueoflegends.com/fr_FR';

const imp = f => import(pathToFileURL(join(SRC, f)).href);
// Fichiers sources : monde, factions et lexique communs, puis un fichier par lot de champions
// (champions-<région>.mjs) et un fichier par région détaillée (region-<id>.mjs).
const files = (await readdir(SRC)).sort();
const [monde, fac, lex, arc, bdm, lorm, carm] = await Promise.all(['monde.mjs', 'factions.mjs', 'lexique.mjs', 'arcane.mjs', 'bd.mjs', 'lor.mjs', 'carte.mjs'].map(imp));
// Legends of Runeterra (lor.mjs) et lieux de la carte officielle (carte.mjs).
const LOR = lorm.default, LOR_SRC = lorm.sources, CARTE = carm.default, CARTE_URL = carm.url;
// Bandes dessinées officielles du site Univers (bd.mjs), rattachées à chaque champion qui y figure.
const BD = bdm.default;
// Section « Dans la série Arcane » : une autre continuité, présentée à part (arcane.mjs).
const ARC = arc.default, ARC_SRC = arc.sources;
const champFiles = await Promise.all(files.filter(f => /^champions-.+\.mjs$/.test(f)).map(imp));
const regionFiles = await Promise.all(files.filter(f => /^region-.+\.mjs$/.test(f)).map(async f => ({ f, m: await imp(f) })));
const champsAll = JSON.parse(await readFile(join(ROOT, 'data', 'champions.json'), 'utf8'));
const meta = JSON.parse(await readFile(join(ROOT, 'data', 'meta.json'), 'utf8'));
const byId = Object.fromEntries(champsAll.map(c => [c.id, c]));

const CH = {};
for (const m of champFiles) for (const [id, c] of Object.entries(m.default)) { if (CH[id]) throw new Error(`Champion ${id} défini deux fois`); CH[id] = c; }
const REG = structuredClone(monde.regions), FAC = { ...fac.default }, LEX = { ...lex.default }, CATS = lex.categories;
const EVT = [...monde.evenements], EPO = monde.epoques, ACC = monde.accueil;
for (const { f, m } of regionFiles) {
  const r = m.region;
  if (!r?.id || !REG[r.id]) throw new Error(`${f} : région inconnue`);
  Object.assign(REG[r.id], r); delete REG[r.id].id;
  for (const [k, v] of Object.entries(m.factions || {})) { if (FAC[k]) throw new Error(`${f} : faction ${k} déjà définie`); FAC[k] = v; }
  for (const [k, v] of Object.entries(m.lexique || {})) { if (LEX[k]) throw new Error(`${f} : terme ${k} déjà défini`); LEX[k] = v; }
  for (const e of m.evenements || []) {
    // apres : identifiant de l'événement après lequel placer celui-ci (sinon à la fin de son époque)
    // avant : identifiant de l'événement avant lequel le placer
    const ref = e.apres || e.avant;
    let i = ref ? EVT.findIndex(x => x.id === ref) + (e.apres ? 1 : 0) : -1;
    if (ref && EVT.findIndex(x => x.id === ref) < 0) throw new Error(`${f} : événement ${e.id} placé par rapport à un événement inconnu « ${ref} »`);
    if (i < 0) { const last = EVT.map(x => x.epoque).lastIndexOf(e.epoque); i = last >= 0 ? last + 1 : EVT.length; }
    const { apres, avant, ...ev } = e; EVT.splice(i, 0, ev);
  }
}
// Région effective : celle de la page Lore, sinon celle de data/champions.json (vide = sans région).
const regionOf = id => CH[id]?.region || byId[id]?.region || 'unaffiliated';
const TYPES = { allie: 'Allié', rival: 'Rival', famille: 'Famille', amoureux: 'Amoureux', mentor: 'Mentor', ennemi: 'Ennemi' };
const HOSTILE = new Set(['rival', 'ennemi']);

const errors = [], warns = [];
const err = (where, msg) => errors.push(`${where} : ${msg}`);
const warn = (where, msg) => warns.push(`${where} : ${msg}`);

/* ---------- Pages qui existent ---------- */
const regionPage = id => REG[id]?.complete ? `#/lore/region/${id}` : null;
const factionPage = id => FAC[id] ? `#/lore/faction/${id}` : null;
const champPage = id => CH[id] ? `#/lore/champion/${id}` : null;
const eventIds = new Set(EVT.map(e => e.id));
// Page associée à un terme du lexique : région complète, faction, événement de la frise, sinon sa fiche du lexique.
const lexPage = id => regionPage(id) || factionPage(id) || (eventIds.has(id) ? `#/lore/chronologie?ev=${id}` : null) || `#/lore/lexique?t=${id}`;

/* ---------- Vérification du balisage ---------- */
// [[terme]] / [[terme|texte]] et {{Id}} / {{Id|texte}}
function checkText(where, s) {
  if (typeof s !== 'string') { err(where, 'texte manquant'); return; }
  if (!s.trim()) err(where, 'texte vide');
  for (const m of s.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) if (!LEX[m[1]]) err(where, `terme de lexique inconnu « ${m[1]} »`);
  for (const m of s.matchAll(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g)) if (!byId[m[1]]) err(where, `champion inconnu « ${m[1]} »`);
  const rest = s.replace(/\[\[[^\]]+\]\]/g, '').replace(/\{\{[^}]+\}\}/g, '');
  if (/\[\[|\]\]|\{\{|\}\}/.test(rest)) err(where, 'balise mal fermée');
  if (/<[a-z]/i.test(rest)) err(where, 'HTML interdit dans le texte source');
}
const checkDA = (where, o) => { if (!o || typeof o !== 'object') return err(where, 'objet {deb, adv} manquant'); checkText(where + '.deb', o.deb); checkText(where + '.adv', o.adv); };

/* ---------- Lexique ---------- */
for (const [id, t] of Object.entries(LEX)) {
  if (!CATS[t.cat]) err(`lexique.${id}`, `catégorie inconnue « ${t.cat} »`);
  if (!t.terme || !t.def) err(`lexique.${id}`, 'terme ou définition manquant');
  if (t.def && t.def.length > 220) warn(`lexique.${id}`, 'définition longue (plus de 220 caractères)');
  checkText(`lexique.${id}.def`, t.def);
}

/* ---------- Régions ---------- */
for (const [id, r] of Object.entries(REG)) {
  if (!r.nom || !/^#[0-9A-F]{6}$/i.test(r.couleur || '')) err(`region.${id}`, 'nom ou couleur invalide');
  if (!r.complete) continue;
  ['histoire', 'culture', 'gouvernement', 'croyances', 'magie'].forEach(k => checkDA(`region.${id}.${k}`, r[k]));
  r.lieux.forEach((l, i) => { if (!LEX[l.lex]) err(`region.${id}.lieux[${i}]`, `lieu absent du lexique « ${l.lex} »`); checkText(`region.${id}.lieux[${i}]`, l.desc); });
  r.factions.forEach(f => { if (!FAC[f]) err(`region.${id}`, `faction inconnue « ${f} »`); else if (FAC[f].region !== id) err(`region.${id}`, `la faction ${f} n'est pas rattachée à cette région`); });
  r.relations.forEach((x, i) => { if (!REG[x.region]) err(`region.${id}.relations[${i}]`, `région inconnue « ${x.region} »`); checkText(`region.${id}.relations[${i}].deb`, x.deb); checkText(`region.${id}.relations[${i}].adv`, x.adv); });
  (r.flous || []).forEach((f, i) => checkText(`region.${id}.flous[${i}]`, f));
  // Tous les champions de la région doivent avoir leur page
  const want = champsAll.filter(c => regionOf(c.id) === id).map(c => c.id);
  for (const cid of want) if (!CH[cid]) err(`region.${id}`, `le champion ${cid} n'a pas de page Lore`);
}

/* ---------- Factions ---------- */
for (const [id, f] of Object.entries(FAC)) {
  if (!REG[f.region]) err(`faction.${id}`, `région inconnue « ${f.region} »`);
  checkDA(`faction.${id}.qui`, f.qui); checkDA(`faction.${id}.buts`, f.buts);
  for (const m of f.membres) { if (!CH[m]) err(`faction.${id}`, `membre sans page Lore « ${m} »`); else if (CH[m].faction !== id) err(`faction.${id}`, `${m} est listé comme membre mais sa fiche indique la faction « ${CH[m].faction} »`); }
  for (const m of f.membresAssocies || []) if (!CH[m]) err(`faction.${id}`, `membre associé sans page Lore « ${m} »`);
  for (const p of f.pnj || []) if (!LEX[p]) err(`faction.${id}`, `personnage absent du lexique « ${p} »`);
  for (const x of f.relations || []) { if (!FAC[x.faction]) err(`faction.${id}`, `faction liée inconnue « ${x.faction} »`); checkText(`faction.${id}.relations`, x.texte); }
}

for (const id of Object.keys(ARC)) if (!CH[id]) err(`arcane.${id}`, 'pas de page Lore pour ce champion');

BD.forEach((x, i) => {
  const w = `bd[${i}]`;
  if (!/^[a-z0-9/-]+$/.test(x.chemin || '')) err(w, 'chemin invalide');
  if (!x.titre) err(w, 'titre manquant');
  checkDA(`${w}.resume`, x.resume);
  (x.champions || []).forEach(id => { if (!CH[id]) err(w, `champion sans page Lore « ${id} »`); });
});

for (const [id, l] of Object.entries(LOR)) {
  if (!CH[id]) err(`lor.${id}`, 'pas de page Lore pour ce champion');
  if (!existsSync(join(ROOT, 'img', 'lor', `${l.code}.webp`))) err(`lor.${id}`, `image img/lor/${l.code}.webp manquante`);
}
const carteIds = new Set();
CARTE.forEach((l, i) => {
  const w = `carte[${i}] ${l.id}`;
  if (carteIds.has(l.id)) err(w, 'identifiant en double'); carteIds.add(l.id);
  if (!REG[l.region]?.complete) err(w, `région inconnue ou incomplète « ${l.region} »`);
  if (!l.nom) err(w, 'nom manquant');
  checkText(`${w}.texte`, l.texte); if (l.note) checkText(`${w}.note`, l.note);
  (l.champions || []).forEach(id => { if (!CH[id]) err(w, `champion sans page Lore « ${id} »`); });
});

/* ---------- Champions ---------- */
const relKey = (a, b) => `${a}>${b}`;
const relMap = new Map();
for (const [id, c] of Object.entries(CH)) {
  const w = `champion.${id}`;
  if (!byId[id]) { err(w, 'identifiant absent de data/champions.json'); continue; }
  if (!REG[c.region]) err(w, `région inconnue « ${c.region} »`);
  if (byId[id].region && byId[id].region !== c.region) err(w, `région « ${c.region} » différente de data/champions.json (« ${byId[id].region} »)`);
  if (!byId[id].region && !c.regionSource) err(w, 'région vide dans data/champions.json : indique regionSource (source de la région)');
  if (c.faction && !FAC[c.faction]) err(w, `faction inconnue « ${c.faction} »`);
  if (c.faction && FAC[c.faction] && !FAC[c.faction].membres.includes(id)) err(w, `absent de la liste des membres de ${c.faction}`);
  if (!c.slug) err(w, 'slug Univers manquant');
  checkDA(`${w}.resume`, c.resume);
  ['origines', 'evenements', 'aujourdhui'].forEach(k => checkDA(`${w}.bio.${k}`, c.bio?.[k]));
  (c.nouvelles || []).forEach((n, i) => { if (!/^[a-z0-9-]+$/.test(n.slug || '')) err(`${w}.nouvelles[${i}]`, 'slug invalide'); if (!n.titre) err(`${w}.nouvelles[${i}]`, 'titre manquant'); checkText(`${w}.nouvelles[${i}].resume`, n.resume); });
  (c.flous || []).forEach((f, i) => checkText(`${w}.flous[${i}]`, f));
  (c.univers || []).forEach(u => { if (!byId[u]) err(w, `champion lié par Univers inconnu « ${u} »`); });
  if (ARC[id]) {
    checkDA(`arcane.${id}`, ARC[id]);
    (ARC[id].liens || []).forEach((l, i) => { if (!byId[l.id]) err(`arcane.${id}.liens[${i}]`, `champion inconnu « ${l.id} »`); checkText(`arcane.${id}.liens[${i}]`, l.phrase); });
  }
  const seen = new Set();
  for (const r of c.relations || []) {
    if (!TYPES[r.type]) err(w, `type de relation inconnu « ${r.type} »`);
    if (!byId[r.id]) { err(w, `relation vers un champion inconnu « ${r.id} »`); continue; }
    if (r.id === id) err(w, 'relation avec soi-même');
    if (seen.has(r.id)) err(w, `relation en double avec ${r.id}`);
    seen.add(r.id);
    checkText(`${w}.relations.${r.id}`, r.phrase);
    if (!CH[r.id] && !r.hors) err(w, `relation vers ${r.id}, qui n'a pas encore de page : ajoute hors: true`);
    if (CH[r.id] && r.hors) err(w, `relation vers ${r.id} marquée hors alors que sa page existe`);
    relMap.set(relKey(id, r.id), r);
  }
}
// Symétrie : chaque relation entre deux pages existantes doit exister dans les deux sens, avec le même type.
for (const [k, r] of relMap) {
  const [a, b] = k.split('>');
  if (!CH[b]) continue;
  const back = relMap.get(relKey(b, a));
  if (!back) { err(`relation ${a} → ${b}`, `sens inverse manquant dans la fiche de ${b}`); continue; }
  if (back.type !== r.type) {
    const inc = HOSTILE.has(r.type) !== HOSTILE.has(back.type) ? ' (incompatibles : hostile d\'un côté, amical de l\'autre)' : '';
    err(`relation ${a} ↔ ${b}`, `types différents : ${r.type} / ${back.type}${inc}`);
  }
  if (!!back.incertain !== !!r.incertain) err(`relation ${a} ↔ ${b}`, 'marquée incertaine d\'un seul côté');
}

/* ---------- Chronologie et accueil ---------- */
const epoIds = new Set(EPO.map(e => e.id));
for (const e of EVT) {
  const w = `evenement.${e.id}`;
  if (!epoIds.has(e.epoque)) err(w, `époque inconnue « ${e.epoque} »`);
  e.regions.forEach(r => { if (!REG[r]) err(w, `région inconnue « ${r} »`); });
  e.champions.forEach(c => { if (!CH[c]) err(w, `champion sans page Lore « ${c} »`); });
  checkText(`${w}.deb`, e.deb); checkText(`${w}.adv`, e.adv);
}
checkDA('accueil.intro', ACC.intro);
ACC.concepts.forEach(c => { checkText(`accueil.${c.id}.deb`, c.deb); checkText(`accueil.${c.id}.adv`, c.adv); });
ACC.flous.forEach((f, i) => checkText(`accueil.flous[${i}]`, f));

/* ---------- Bilan ---------- */
console.log(`Lore : ${Object.keys(CH).length} champions, ${Object.values(REG).filter(r => r.complete).length} régions complètes, ${Object.keys(FAC).length} factions, ${relMap.size} liens, ${EVT.length} événements, ${Object.keys(LEX).length} termes.`);
warns.forEach(w => console.log('  avertissement : ' + w));
if (errors.length) {
  console.error(`\n${errors.length} erreur(s) :`);
  errors.forEach(e => console.error('  ✗ ' + e));
  process.exit(1);
}
console.log('Aucune erreur : liens, relations (dans les deux sens) et lexique cohérents.');

/* ---------- Données dérivées ---------- */
const relations = [];
const done = new Set();
for (const [k, r] of relMap) {
  const [a, b] = k.split('>');
  const pair = [a, b].sort().join('|');
  if (done.has(pair)) continue;
  done.add(pair);
  relations.push({ a, b, type: r.type, incertain: !!r.incertain, hors: !CH[b] });
}
const lexOut = Object.fromEntries(Object.entries(LEX).map(([id, t]) => [id, { ...t, page: lexPage(id) }]));
const champLite = id => !byId[id] ? { id, nom: id, titre: '', img: '', region: 'unaffiliated', page: false } : ({ id, nom: CH[id]?.nom || byId[id].name, titre: byId[id].title, img: byId[id].img, region: regionOf(id), page: !!CH[id] });

const champOut = {};
for (const [id, c] of Object.entries(CH)) {
  const cites = (c.univers || []).filter(u => !(c.relations || []).some(r => r.id === u)).map(champLite);
  const sources = [
    [`${U}/champion/${c.slug}/`, `Biographie officielle de ${byId[id].name} (Univers de League of Legends)`],
    [`https://ddragon.leagueoflegends.com/cdn/${meta.ddragon}/data/fr_FR/champion/${id}.json`, `Data Dragon ${meta.ddragon}, champ « lore » (fr_FR)`],
    ...(c.nouvelles || []).map(n => [`${U}/story/${n.slug}/`, `Nouvelle « ${n.titre} »${n.auteur ? ', ' + n.auteur : ''} (Univers)`]),
    ...(ARC[id] ? ARC_SRC : []),
    ...BD.filter(x => x.champions.includes(id)).map(x => [`${U}/comic/${x.chemin}/`, `BD « ${x.titre} » (Univers)`]),
    ...(LOR[id] ? LOR_SRC : []),
    ...(CARTE.some(l => l.champions.includes(id)) ? [[CARTE_URL, 'Carte interactive officielle de Runeterra']] : [])
  ];
  const lr = LOR[id], rnom = REG[c.region]?.nom || '';
  const norm = s => s.replace(/^(Le |La |Les |L')/, '').toLowerCase();
  const lorMeme = lr ? lr.regions.some(x => norm(x) === norm(rnom) || (x === 'Piltover & Zaun' && ['piltover', 'zaun'].includes(c.region))) : true;
  champOut[id] = {
    id, nom: c.nom || byId[id].name, titre: byId[id].title, img: byId[id].img, splash: byId[id].splash,
    region: c.region, faction: c.faction || null, courte: typeof c.courte === 'string' ? c.courte : !!c.courte, slug: c.slug,
    resume: c.resume, bio: c.bio,
    nouvelles: (c.nouvelles || []).map(n => ({ ...n, url: `${U}/story/${n.slug}/` })),
    relations: (c.relations || []).map(r => ({ ...r, cible: champLite(r.id) })),
    cites, flous: c.flous || [], sources,
    // Illustration de la carte : copie locale réduite (img/lor/<code>.webp) pour que le guide marche hors ligne.
    lor: lr ? { ...lr, img: `img/lor/${lr.code}.webp`, ecart: !lorMeme, regionJeu: rnom } : null,
    lieux: CARTE.filter(l => l.champions.includes(id)).map(l => ({ id: l.id, nom: l.nom, region: l.region })),
    bd: BD.filter(x => x.champions.includes(id)).map(x => ({ id: x.id, titre: x.titre, numeros: x.numeros, resume: x.resume, url: `${U}/comic/${x.chemin}/` })),
    arcane: ARC[id] ? { deb: ARC[id].deb, adv: ARC[id].adv, liens: (ARC[id].liens || []).map(l => ({ ...l, cible: champLite(l.id) })) } : null,
    universUrl: `${U}/champion/${c.slug}/`
  };
}

const index = {
  version: 1, built: new Date().toISOString().slice(0, 10), ddragon: meta.ddragon,
  types: TYPES, categories: CATS,
  regions: Object.fromEntries(Object.entries(REG).map(([id, r]) => [id, {
    id, nom: r.nom, couleur: r.couleur, complete: !!r.complete, accroche: r.accroche, carte: r.carte || null,
    url: r.univers ? `${U}/region/${r.univers}/` : null,
    champions: champsAll.filter(c => (CH[c.id]?.region || c.region || 'unaffiliated') === id).map(c => champLite(c.id))
  }])),
  factions: Object.fromEntries(Object.entries(FAC).map(([id, f]) => [id, { id, nom: f.nom, region: f.region, membres: f.membres, membresAssocies: f.membresAssocies || [] }])),
  champions: Object.fromEntries(Object.entries(champOut).map(([id, c]) => [id, {
    id, nom: c.nom, titre: c.titre, img: c.img, region: c.region, faction: c.faction, resume: c.resume,
    liens: c.relations.slice(0, 3).map(r => ({ id: r.id, type: r.type, incertain: !!r.incertain, page: r.cible.page, nom: r.cible.nom }))
  }])),
  noms: Object.fromEntries(champsAll.map(c => [c.id, { nom: c.name, img: c.img, region: regionOf(c.id) }]))
};

console.log(`Relations : ${relations.length} paires (${relations.filter(r => r.hors).length} vers des champions à venir).`);
if (CHECK) process.exit(0);

/* ---------- Écriture ---------- */
await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, 'champions'), { recursive: true });
await mkdir(join(OUT, 'factions'), { recursive: true });
const wj = (p, o) => writeFile(join(OUT, p), JSON.stringify(o));
const regionsOut = Object.fromEntries(Object.entries(REG).map(([id, r]) => {
  const lc = CARTE.filter(l => l.region === id);
  return [id, { ...r, id, url: r.univers ? `${U}/region/${r.univers}/` : null, lieuxCarte: lc, carteUrl: CARTE_URL,
    sources: [...(r.sources || []), ...(lc.length ? [[CARTE_URL, 'Carte interactive officielle de Runeterra']] : [])] }];
}));
await Promise.all([
  wj('index.json', index),
  wj('regions.json', regionsOut),
  wj('relations.json', relations),
  wj('events.json', { epoques: EPO, evenements: EVT }),
  wj('lexique.json', { categories: CATS, termes: lexOut }),
  wj('accueil.json', ACC),
  ...Object.entries(champOut).map(([id, c]) => wj(`champions/${id}.json`, c)),
  ...Object.entries(FAC).map(([id, f]) => wj(`factions/${id}.json`, { id, ...f }))
]);
console.log(`Écrit dans data/lore/ (${Object.keys(champOut).length + Object.keys(FAC).length + 6} fichiers).`);
