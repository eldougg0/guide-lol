// Petit serveur local sans dépendance pour ouvrir LoL Anything.
// Usage : node serve.mjs   puis ouvre http://127.0.0.1:8000
// Pour l'iPhone (même Wi-Fi) : iPhone.bat, qui lance ce serveur avec HOST=0.0.0.0 et affiche l'adresse à taper.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8000;
const HOST = process.env.HOST || '127.0.0.1';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.endsWith('/')) path += 'index.html';
  const file = normalize(join(ROOT, path));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Guide-Dossier': encodeURIComponent(ROOT) });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Introuvable');
  }
});

// Adresses de ce PC sur le réseau local (Wi-Fi ou câble), à taper sur le téléphone
const reseau = () => Object.values(networkInterfaces()).flat()
  .filter(i => i && i.family === 'IPv4' && !i.internal && !i.address.startsWith('169.254.'))
  .map(i => i.address);

let port = PORT;
server.on('error', e => {
  if (e.code === 'EADDRINUSE' && HOST !== '127.0.0.1' && port < PORT + 10) { port++; server.listen(port, HOST); }
  else { console.error('Impossible de démarrer le serveur :', e.message); process.exit(1); }
});
server.on('listening', () => {
  if (HOST === '127.0.0.1') return console.log(`LoL Anything prêt : http://127.0.0.1:${port}  (Ctrl+C pour arrêter)`);
  const ips = reseau();
  console.log('\n  LoL Anything est prêt pour ton téléphone.\n');
  if (!ips.length) console.log('  Aucun réseau trouvé : vérifie que le PC est connecté au Wi-Fi ou à la box.');
  else {
    console.log('  Sur ton iPhone (connecté au même Wi-Fi que ce PC), ouvre Safari et tape :\n');
    for (const ip of ips) console.log(`      http://${ip}:${port}`);
    if (ips.length > 1) console.log('\n  (plusieurs adresses : celle qui commence par 192.168. est en général la bonne)');
  }
  console.log('\n  Laisse cette fenêtre ouverte tant que tu utilises le guide. Ferme-la pour arrêter.\n');
});
server.listen(port, HOST);
