#!/usr/bin/env node
// i18n: fr.json and en.json carry the same keys, and every key a page uses exists in both.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..');
const fr = JSON.parse(readFileSync(join(dir, 'i18n', 'fr.json'), 'utf8'));
const en = JSON.parse(readFileSync(join(dir, 'i18n', 'en.json'), 'utf8'));
const errors = [];
for (const k of Object.keys(fr)) if (!(k in en)) errors.push(`en.json lacks ${k}`);
for (const k of Object.keys(en)) if (!(k in fr)) errors.push(`fr.json lacks ${k}`);
for (const f of readdirSync(dir).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(dir, f), 'utf8');
  for (const m of html.matchAll(/data-i18n(?:-html|-title)?="([^"]+)"|data-i18n-attr="[^":]+:([^"]+)"/g)) {
    const k = m[1] || m[2];
    if (!(k in fr) || !(k in en)) errors.push(`${f}: unknown key ${k}`);
  }
}
// the page parts (i18n/<lang>/<part>.json) hold every key the page uses: what the loader downloads is enough
const SHARED = ['common', 'nav', 'lang', 'theme'];
const partOf = (k) => { const p = k.split('.')[0]; return SHARED.includes(p) ? 'common' : p; };
const weights = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(dir, f), 'utf8');
  const keys = [...html.matchAll(/data-i18n(?:-html|-title)?="([^"]+)"|data-i18n-attr="[^":]+:([^"]+)"/g)].map((m) => m[1] || m[2]);
  const parts = new Set(['common', ...keys.map(partOf)]);
  let bytes = 0;
  for (const lang of ['fr', 'en']) {
    const got = {};
    for (const p of parts) { try { const t = readFileSync(join(dir, 'i18n', lang, p + '.json'), 'utf8'); if (lang === 'en') bytes += Buffer.byteLength(t); Object.assign(got, JSON.parse(t)); } catch { errors.push(`${f}: i18n/${lang}/${p}.json missing`); } }
    for (const k of keys) if (!(k in got)) errors.push(`${f}: ${k} absent from its ${lang} parts`);
  }
  weights.push([f, bytes]);
}
if (errors.length) { console.error(errors.slice(0, 20).join('\n')); console.error(`✗ i18n: ${errors.length} error(s)`); process.exit(1); }
console.log(`✓ i18n: ${Object.keys(fr).length} keys, fr = en, every page key known`);
const full = Buffer.byteLength(readFileSync(join(dir, 'i18n', 'en.json')));
console.log(`  en download per page: ${Math.max(...weights.map((w) => w[1]))} B at most, ${Math.min(...weights.map((w) => w[1]))} B at least (was ${full} B)`);
