// Servidor estático sin dependencias. Railway define PORT.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, 'public');
// Versión = huella de los archivos públicos: cambia sola en cada deploy con cambios.
const hash = crypto.createHash('sha256');
for (const f of fs.readdirSync(root, { recursive: true }).sort()) { const p = path.join(root, f); if (fs.statSync(p).isFile()) hash.update(f).update(fs.readFileSync(p)); }
const version = hash.digest('hex').slice(0, 12);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400).end(); return; }
  if (url === '/health') { res.writeHead(200).end('ok'); return; }
  const file = path.join(root, url === '/' ? 'index.html' : url);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('No encontrado'); return; }
    if (url === '/sw.js') data = data.toString().replace('__VERSION__', version);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' }).end(data);
  });
}).listen(process.env.PORT || 3000, () => console.log('Poliladron en el puerto', process.env.PORT || 3000));
