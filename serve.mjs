// Tiny static server for local preview: node serve.mjs [port] [lan]
// With "lan" it listens on every network address, so a phone or a laptop on the same Wi-Fi can open it too.
// The page loads ES modules, which browsers block on file://, so open it over http.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { networkInterfaces } from 'node:os';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.argv[2]) || 5173;
const lan = process.argv.includes("lan");
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = normalize(join(root, p));
    if (!file.startsWith(root)) { res.writeHead(403).end('Forbidden'); return; }
    const s = await stat(file);
    if (!s.isFile()) throw new Error('not a file');
    const type = types[extname(file).toLowerCase()] || 'application/octet-stream';
    const buf = await readFile(file), range = /^bytes=(d*)-(d*)$/.exec(req.headers.range || '');
    /* audio needs byte ranges, so the browser can seek (to loop a track) and know its length */
    if (range && (range[1] || range[2])) {
      let start = range[1] ? Number(range[1]) : Math.max(0, buf.length - Number(range[2])), end = range[1] && range[2] ? Number(range[2]) : buf.length - 1;
      end = Math.min(end, buf.length - 1);
      if (start > end) { res.writeHead(416, { 'Content-Range': 'bytes */' + buf.length }).end(); return; }
      res.writeHead(206, { 'Content-Type': type, 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.length, 'Content-Length': end - start + 1 });
      res.end(buf.subarray(start, end + 1)); return;
    }
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes', 'Content-Length': buf.length });
    res.end(buf);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
  }
}).listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
  console.log('Embyss: http://127.0.0.1:' + port + '/');
  if (lan) for (const list of Object.values(networkInterfaces())) for (const n of list || []) if (n.family === 'IPv4' && !n.internal) console.log('On the same Wi-Fi: http://' + n.address + ':' + port + '/');
});
