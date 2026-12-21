// Met à jour toutes les données du guide à partir des sources officielles et communautaires.
// Usage : node scripts/update-data.mjs        (depuis le dossier du projet)
// Options : --force-images   re-télécharge toutes les images même si elles existent déjà
//
// Sources :
//  - Data Dragon (Riot) : liste des champions, sorts FR, objets FR, sorts d'invocateur, images.
//  - Meraki Analytics   : champ « positions » de chaque champion (rôles courants).
//  - data/roles-override.json : corrections manuelles (prioritaires sur Meraki).
//  - CommunityDragon    : icônes des postes, icônes de la mini-carte (camps, objectifs), pièce d'or.
// Images Data Dragon : icônes carrées, splash arts et images de chargement (skin de base),
// passifs, sorts, sorts d'invocateur, objets, carte de la Faille (map11.png).
// Aucune dépendance : Node 18+ suffit (fetch intégré).

import { mkdir, writeFile, readFile, access, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(ROOT, 'data');
const IMG = join(ROOT, 'img');
const DD = 'https://ddragon.leagueoflegends.com';
const CDRAGON = 'https://raw.communitydragon.org/latest';
// Chemins vérifiés sur raw.communitydragon.org (listings /json/latest/...).
const CDRAGON_FILES = {
  'img/position': ['top', 'jungle', 'middle', 'bottom', 'utility'].flatMap(p => [
    `plugins/rcp-fe-lol-static-assets/global/default/svg/position-${p}.svg`,
    `plugins/rcp-fe-lol-static-assets/global/default/svg/position-${p}-light.svg`]),
  'img/minimap': ['red', 'blue', 'camp', 'smallcamp', 'dragon', 'dragon_elder', 'grub', 'riftherald', 'baron', 'tower', 'inhibitor', 'nexus', 'minimap_ward_green_full', 'minimap_ward_pink_friendly']
    .map(n => `game/assets/ux/minimap/icons/${n}.png`),
  'img/ui': ['game/assets/ux/floatingtext/goldicon.png']
};
const MERAKI = 'https://cdn.merakianalytics.com/riot/lol/resources/latest/en-US/champions.json';
const FORCE = process.argv.includes('--force-images');
const LANG = 'fr_FR';

const ROLE_MAP = { TOP: 'top', JUNGLE: 'jungle', MIDDLE: 'mid', BOTTOM: 'adc', SUPPORT: 'support', UTILITY: 'support' };

const exists = p => access(p).then(() => true, () => false);
const json = async url => { const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); };
const save = async (p, obj) => { await mkdir(dirname(p), { recursive: true }); await writeFile(p, JSON.stringify(obj, null, 1) + '\n', 'utf8'); };

// Nettoie les descriptions Data Dragon (balises HTML maison de Riot).
const clean = s => String(s || '')
  .replace(/<br\s*\/?>/gi, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/\{\{[^}]*\}\}/g, '?')
  .replace(/\s+/g, ' ')
  .trim();

// Télécharge des fichiers en parallèle (par paquets) en sautant ceux déjà présents.
async function downloadAll(list, conc = 16) {
  let done = 0, skipped = 0, failed = 0, i = 0;
  async function worker() {
    while (i < list.length) {
      const { url, dest } = list[i++];
      if (!FORCE && await exists(dest)) { skipped++; continue; }
      try {
        const r = await fetch(url);
        if (!r.ok) throw new Error(r.status);
        await mkdir(dirname(dest), { recursive: true });
        await writeFile(dest, Buffer.from(await r.arrayBuffer()));
        done++;
      } catch (e) { failed++; console.warn('  image ratée :', url, e.message); }
    }
  }
  await Promise.all(Array.from({ length: conc }, worker));
  return { done, skipped, failed };
}

async function main() {
  console.log('1/6 Version de Data Dragon…');
  const versions = await json(`${DD}/api/versions.json`);
  const v = versions[0];
  const [maj, min] = v.split('.').map(Number);
  const patch = `${maj + 10}.${min}`; // Data Dragon 16.24 = patch 26.24 en jeu
  let previous = null;
  try { previous = JSON.parse(await readFile(join(DATA, 'meta.json'), 'utf8')).ddragon; } catch {}
  const versionChanged = previous && previous !== v;
  console.log(`   Data Dragon ${v} (patch ${patch})${previous ? `, avant : ${previous}` : ''}`);

  console.log('2/6 Liste des champions (fr_FR)…');
  const list = await json(`${DD}/cdn/${v}/data/${LANG}/champion.json`);
  const ids = Object.keys(list.data).sort();

  console.log(`3/6 Sorts des ${ids.length} champions…`);
  const images = [];
  const img = (folder, file) => ({ url: `${DD}/cdn/${v}/img/${folder}/${file}`, dest: join(IMG, folder, file) });
  let k = 0;
  async function champWorker() {
    while (k < ids.length) {
      const id = ids[k++];
      const c = (await json(`${DD}/cdn/${v}/data/${LANG}/champion/${id}.json`)).data[id];
      const out = {
        id, key: c.key, name: c.name, title: c.title, tags: c.tags, partype: c.partype,
        splash: `img/splash/${id}_0.jpg`, loading: `img/loading/${id}_0.jpg`,
        passive: { name: c.passive.name, desc: clean(c.passive.description), img: 'img/passive/' + c.passive.image.full },
        spells: c.spells.map((s, i) => ({
          key: 'AZER'[i], id: s.id, name: s.name, desc: clean(s.description),
          cooldown: s.cooldownBurn, cost: s.costBurn, img: 'img/spell/' + s.image.full
        }))
      };
      images.push({ url: `${DD}/cdn/img/champion/splash/${id}_0.jpg`, dest: join(IMG, 'splash', `${id}_0.jpg`) },
        { url: `${DD}/cdn/img/champion/loading/${id}_0.jpg`, dest: join(IMG, 'loading', `${id}_0.jpg`) });
      images.push(img('champion', c.image.full), img('passive', c.passive.image.full), ...c.spells.map(s => img('spell', s.image.full)));
      await save(join(DATA, 'ddragon', `${id}.json`), out);
    }
  }
  await Promise.all(Array.from({ length: 12 }, champWorker));

  console.log('4/6 Objets et sorts d\'invocateur…');
  const items = await json(`${DD}/cdn/${v}/data/${LANG}/item.json`);
  const itemsOut = {};
  for (const [iid, it] of Object.entries(items.data)) {
    if (Number(iid) >= 10000 || !it.maps?.['11'] || it.gold?.purchasable === false || it.inStore === false) continue;
    itemsOut[iid] = { name: it.name, text: clean(it.plaintext), gold: it.gold.total, img: 'img/item/' + it.image.full };
    images.push(img('item', it.image.full));
  }
  await save(join(DATA, 'items.json'), itemsOut);
  const summ = await json(`${DD}/cdn/${v}/data/${LANG}/summoner.json`);
  const summOut = {};
  for (const s of Object.values(summ.data)) {
    if (!s.modes.includes('CLASSIC')) continue;
    summOut[s.id] = { name: s.name, desc: clean(s.description), cooldown: s.cooldownBurn, img: 'img/spell/' + s.image.full };
    images.push(img('spell', s.image.full));
  }
  await save(join(DATA, 'summoners.json'), summOut);
  images.push(img('map', 'map11.png'));
  for (const [folder, paths] of Object.entries(CDRAGON_FILES))
    for (const p of paths) images.push({ url: `${CDRAGON}/${p}`, dest: join(ROOT, folder, p.split('/').pop()) });

  console.log('5/6 Rôles (Meraki Analytics + roles-override.json)…');
  let meraki = {};
  try { meraki = await json(MERAKI); } catch (e) { console.warn('   Meraki indisponible :', e.message); }
  let override = {};
  try { override = JSON.parse(await readFile(join(DATA, 'roles-override.json'), 'utf8')); } catch {}
  const guides = new Set((await readdir(join(DATA, 'guides')).catch(() => [])).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)));
  const index = [], noRole = [];
  for (const id of ids) {
    const c = list.data[id];
    let roles = (meraki[id]?.positions || []).map(p => ROLE_MAP[p]).filter(Boolean);
    let source = roles.length ? 'meraki' : '';
    if (Array.isArray(override[id])) { roles = override[id]; source = 'override'; }
    roles = [...new Set(roles)];
    if (!roles.length) { noRole.push(id); roles = ['mid']; source = 'defaut'; }
    index.push({ id, name: c.name, title: c.title, difficulty: c.info?.difficulty, region: meraki[id]?.faction || '', tags: c.tags, img: 'img/champion/' + c.image.full,
      splash: `img/splash/${id}_0.jpg`, loading: `img/loading/${id}_0.jpg`, roles, rolesSource: source, guide: guides.has(id) });
  }
  index.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  await save(join(DATA, 'champions.json'), index);
  if (noRole.length) console.warn(`   ⚠ Sans rôle (ajoute-les dans roles-override.json) : ${noRole.join(', ')}`);

  console.log(`6/6 Images (${images.length})…`);
  const r = await downloadAll(images);
  console.log(`   ${r.done} téléchargées, ${r.skipped} déjà présentes, ${r.failed} ratées`);
  if (versionChanged && !FORCE) console.log('   Astuce : nouvelle version, relance avec --force-images si des icônes ont changé.');

  const today = new Date().toISOString().slice(0, 10);
  await save(join(DATA, 'meta.json'), {
    ddragon: v, patch, updated: today, champions: ids.length,
    sources: {
      ddragon: `${DD}/cdn/${v}/data/${LANG}/`,
      roles: 'Meraki Analytics (champ positions) + data/roles-override.json',
      regions: 'Meraki Analytics (champ faction)',
      icons: `${CDRAGON} (icônes de postes et de mini-carte)`,
      timers: 'data/timers.json (vérifiés à la main)'
    }
  });
  console.log(`\nTerminé : ${ids.length} champions, patch ${patch}.`);
  const missing = ids.filter(id => !guides.has(id));
  console.log(`Guides rédigés : ${guides.size}/${ids.length}.${missing.length && guides.size ? ' Sans guide : ' + missing.slice(0, 15).join(', ') + (missing.length > 15 ? '…' : '') : ''}`);
  console.log('Pense à vérifier data/timers.json et les objets des guides (ils changent à chaque patch).');
}

main().catch(e => { console.error('Erreur :', e); process.exit(1); });
