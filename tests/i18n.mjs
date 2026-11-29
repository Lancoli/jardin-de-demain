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
if (errors.length) { console.error(errors.slice(0, 20).join('\n')); console.error(`✗ i18n: ${errors.length} error(s)`); process.exit(1); }
console.log(`✓ i18n: ${Object.keys(fr).length} keys, fr = en, every page key known`);
