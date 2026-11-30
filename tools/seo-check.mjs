// Basic SEO check: title <= 60, meta description <= 155, Open Graph, lang, a single h1, img alt,
// sitemap.xml (no duplicate, one entry per public page) and robots.txt.
// Usage: node tools/seo-check.mjs   (exit 1 if any point fails)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html') && f !== '404.html').sort();
const errors = [];
const titles = new Map();
const descs = new Map();

for (const f of pages) {
  const s = fs.readFileSync(path.join(root, f), 'utf8');
  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (s.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1];
  if (!title) errors.push(`${f}: missing title`);
  else {
    if (title.length > 60) errors.push(`${f}: title is ${title.length} chars (> 60)`);
    if (titles.has(title)) errors.push(`${f}: same title as ${titles.get(title)}`);
    titles.set(title, f);
  }
  if (!desc) errors.push(`${f}: missing meta description`);
  else {
    if (desc.length > 155) errors.push(`${f}: description is ${desc.length} chars (> 155)`);
    if (descs.has(desc)) errors.push(`${f}: same description as ${descs.get(desc)}`);
    descs.set(desc, f);
  }
  for (const k of ['title', 'description', 'image']) {
    if (!new RegExp(`property="og:${k}"`).test(s)) errors.push(`${f}: missing og:${k}`);
  }
  if (!/<html[^>]*\slang="/.test(s)) errors.push(`${f}: missing lang attribute`);
  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${f}: ${h1} h1 tags (1 expected)`);
  for (const img of s.match(/<img\b[^>]*>/g) || []) {
    if (!/\salt=/.test(img)) errors.push(`${f}: image without alt ${img.slice(0, 60)}`);
  }
}

const sm = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
const seen = new Set();
for (const l of locs) {
  if (seen.has(l)) errors.push(`sitemap.xml: duplicate ${l}`);
  seen.add(l);
}
for (const f of pages) {
  if (!locs.some((l) => l.endsWith('/' + f))) errors.push(`sitemap.xml: ${f} missing`);
}
const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
if (!/^Sitemap:/m.test(robots)) errors.push('robots.txt: missing Sitemap line');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`SEO ok: ${pages.length} pages, ${locs.length} sitemap entries`);
