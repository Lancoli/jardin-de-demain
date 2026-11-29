#!/usr/bin/env node
// Critical path, end to end (milestone N3 "e2e"): home → English and back → a tree sheet from the drought ranking →
// the harvest calendar shows its 12 months → the "Garden time" calculator answers → the privacy page is linked.
// Served by a tiny http server from the portfolio folder (same /JardinDeDemain/ paths as nginx), so a console error
// or a missing file fails the run. Usage: node tests/e2e.mjs (exit 0 = pass).
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { join, extname, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { chromium } = createRequire(join(ROOT, 'Hal', 'package.json'))('playwright-core');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/JardinDeDemain/`;

let step = '';
const problems = [];
const browser = await chromium.launch({ channel: 'msedge' });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
  const ok = (c, msg) => { if (!c) throw new Error(msg); };

  step = 'home loads';
  await page.goto(base, { waitUntil: 'networkidle' });
  ok((await page.title()).includes('Jardin de demain'), 'title');

  step = 'language switch';
  await page.click('#lang-switch');
  await page.waitForFunction(() => document.documentElement.lang === 'en');
  ok((await page.locator('h1').textContent()).includes('Gardens ready for tomorrow'), 'h1 not translated');
  ok((await page.title()).includes('Home'), 'title not translated');
  await page.click('#lang-switch');
  await page.waitForFunction(() => document.documentElement.lang === 'fr');
  ok((await page.locator('h1').textContent()).includes('Des jardins prêts'), 'h1 not back in French');

  step = 'drought ranking → tree sheet';
  await page.click('.menu-group summary[data-i18n="nav.fiches"]'); // the shared menu (tools/nav.mjs)
  await page.click('.menu a[href="arbres-secheresse.html"]');
  await page.waitForLoadState('networkidle');
  await page.locator('main a[href="fiche-olivier.html"]').first().click();
  await page.waitForLoadState('networkidle');
  ok((await page.locator('h1').textContent()).includes('Olivier'), 'olive sheet');

  step = 'harvest calendar';
  await page.goto(base + 'calendrier-recoltes.html', { waitUntil: 'networkidle' });
  ok(await page.locator('#calendar .month-card').count() === 12, 'not 12 months');

  step = 'garden time calculator';
  await page.goto(base + 'temps-au-jardin.html', { waitUntil: 'networkidle' });
  await page.fill('#dehors', '10');
  await page.fill('#serre', '0');
  await page.locator('#dehors').dispatchEvent('input');
  await page.waitForFunction(() => document.getElementById('r-install').textContent.trim() === '10 h');
  ok((await page.locator('#r-annuel').textContent()).trim() === '20 h', 'yearly upkeep for 10 m² outdoors');

  step = 'privacy page';
  await page.click('a[href="confidentialite.html"]');
  await page.waitForLoadState('networkidle');
  ok((await page.locator('h1').textContent()).includes('Ce que le site sait de vous'), 'privacy page');

  step = 'console clean';
  ok(!problems.length, problems.slice(0, 3).join(' | '));
  console.log('✓ parcours critique : accueil, langue, fiche arbre, calendrier, calculateur, confidentialité (console propre)');
} catch (e) {
  console.log(`✗ ${step} : ${e.message.split('\n')[0]}`);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
