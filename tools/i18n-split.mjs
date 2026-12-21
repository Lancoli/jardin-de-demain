#!/usr/bin/env node
// Splits i18n/<lang>.json (source of truth) into i18n/<lang>/<part>.json so a page downloads only
// the shared part (common, nav, lang, theme) plus its own prefixes. Run after editing a dictionary.
//   node tools/i18n-split.mjs           writes the parts      node tools/i18n-split.mjs --check   fails if they are stale
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SHARED = ['common', 'nav', 'lang', 'theme']; // one file, loaded by every page
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const part = (key) => { const p = key.split('.')[0]; return SHARED.includes(p) ? 'common' : p; };

export function split(lang) {
  const dict = JSON.parse(readFileSync(join(root, 'i18n', `${lang}.json`), 'utf8'));
  const parts = {};
  for (const [k, v] of Object.entries(dict)) (parts[part(k)] ||= {})[k] = v;
  return parts;
}
const render = (o) => JSON.stringify(o) + '\n';

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  let stale = 0;
  for (const lang of ['fr', 'en']) {
    const dir = join(root, 'i18n', lang), parts = split(lang);
    if (!check) { mkdirSync(dir, { recursive: true }); }
    const have = existsSync(dir) ? readdirSync(dir) : [];
    for (const f of have) if (!(f.replace(/\.json$/, '') in parts)) { if (check) { stale++; console.error(`✗ ${lang}/${f} is orphaned`); } else rmSync(join(dir, f)); }
    for (const [name, obj] of Object.entries(parts)) {
      const file = join(dir, `${name}.json`), txt = render(obj);
      if (check) { if (!existsSync(file) || readFileSync(file, 'utf8') !== txt) { stale++; console.error(`✗ i18n/${lang}/${name}.json is stale`); } }
      else writeFileSync(file, txt);
    }
  }
  if (check) { if (stale) { console.error('→ node tools/i18n-split.mjs'); process.exit(1); } console.log('✓ i18n parts in sync'); }
  else console.log('✓ i18n parts written');
}
