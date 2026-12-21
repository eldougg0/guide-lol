// Télécharge les polices Cinzel et Inter Tight (Google Fonts, licence OFL) dans fonts/
// et écrit css/fonts.css pour que la page garde son style hors ligne.
// Usage : node scripts/fetch-fonts.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CSS_URL = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Inter+Tight:wght@400;500;600;700;800&display=swap';
// Un navigateur récent reçoit des fichiers woff2.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const res = await fetch(CSS_URL, { headers: { 'User-Agent': UA } });
if (!res.ok) throw new Error(`Google Fonts : HTTP ${res.status}`);
let css = await res.text();

await mkdir(join(ROOT, 'fonts'), { recursive: true });
const urls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]))];
let i = 0;
for (const url of urls) {
  const name = `f${String(++i).padStart(2, '0')}.woff2`;
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`${url} : HTTP ${r.status}`);
  await writeFile(join(ROOT, 'fonts', name), Buffer.from(await r.arrayBuffer()));
  css = css.split(url).join(`../fonts/${name}`);
}
await writeFile(join(ROOT, 'css', 'fonts.css'), `/* Généré par scripts/fetch-fonts.mjs — polices Cinzel et Inter Tight (SIL Open Font License) */\n${css}`);
console.log(`${urls.length} fichier(s) de police enregistrés dans fonts/, css/fonts.css écrit.`);
