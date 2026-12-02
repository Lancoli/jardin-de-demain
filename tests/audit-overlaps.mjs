// Overlap audit (--strict) on every page at 3 widths, through a local static server.
// Needs the Hal/ browser (playwright-core + Edge): run apart, like e2e (`npm run audit`).
import http from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = join(dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html;charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const server = http.createServer((q, r) => {
  let p = join(APP, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(APP) || !existsSync(p)) { r.writeHead(404); return r.end(); }
  if (statSync(p).isDirectory()) p = join(p, 'index.html');
  r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
  r.end(readFileSync(p));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;
const pages = readdirSync(APP).filter((f) => f.endsWith('.html') && f !== '404.html');
// Async spawn: the server must answer while the audit runs.
const child = spawn(process.execPath, [join(APP, '..', 'tools', 'audit-static.mjs'), ...pages.map((f) => base + f), '--strict'], { stdio: 'inherit' });
child.on('exit', (code) => { server.close(); process.exit(code ?? 1); });
