#!/usr/bin/env node
// Data and theme test: JSON files parse, i18n/data shapes hold, every page carries the light theme.
//   node tests/data.mjs
// Exit code 1 if any check fails.

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const check = (ok, msg) => { if (ok) console.log(`✓ ${msg}`); else { console.log(`✗ ${msg}`); failures.push(msg); } };

// 1. Every JSON file in data/ and i18n/ parses.
const json = {};
for (const dir of ['data', 'i18n']) {
  for (const f of readdirSync(join(ROOT, dir)).filter(n => n.endsWith('.json'))) {
    try { json[`${dir}/${f}`] = JSON.parse(readFileSync(join(ROOT, dir, f), 'utf8')); check(true, `${dir}/${f} parses`); }
    catch (e) { check(false, `${dir}/${f} parses (${e.message})`); }
  }
}

// 2. Nature Go: every species has an id, and ids are unique.
const nature = json['data/nature-go.json'];
if (nature) {
  const ids = (nature.especes || []).map(e => e.id);
  check(ids.length > 0 && ids.every(Boolean), 'nature-go.json: every species has an id');
  check(new Set(ids).size === ids.length, 'nature-go.json: species ids are unique');
}

// 3. Plant images: every entry carries its credit (nothing invented).
const imgs = json['data/plantes-images.json'];
if (imgs) {
  const bad = Object.entries(imgs.images || {}).filter(([, v]) => !v.fichier || !v.auteur || !v.licence || !v.source);
  check(bad.length === 0, `plantes-images.json: every image has file, author, licence, source${bad.length ? ' (' + bad.map(b => b[0]).join(', ') + ')' : ''}`);
}

// 3b. Plant images: every declared file exists in assets/plantes/.
if (imgs) {
  const gone = Object.entries(imgs.images || {}).filter(([, v]) => v.fichier && !existsSync(join(ROOT, 'assets', 'plantes', v.fichier)));
  check(gone.length === 0, `plantes-images.json: every declared file exists in assets/plantes/${gone.length ? ' (missing: ' + gone.map(g => g[0]).join(', ') + ')' : ''}`);
}

// 3c. jalons.json parses and is an object or array.
{
  let ok = false;
  try { const j = JSON.parse(readFileSync(join(ROOT, 'jalons.json'), 'utf8')); ok = j !== null && typeof j === 'object'; } catch { /* invalid */ }
  check(ok, 'jalons.json: valid JSON');
}

// 4. Every page declares the default light theme.
const pages = readdirSync(ROOT).filter(f => f.endsWith('.html'));
const noTheme = pages.filter(f => !/<html[^>]*data-theme="clair"/.test(readFileSync(join(ROOT, f), 'utf8')));
check(noTheme.length === 0, `data-theme="clair" on all ${pages.length} pages${noTheme.length ? ' (missing: ' + noTheme.join(', ') + ')' : ''}`);

if (failures.length) { console.log(`\n✗ data: ${failures.length} failure(s)`); process.exit(1); }
console.log('\n✓ data: all checks passed');
