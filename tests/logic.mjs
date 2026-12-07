#!/usr/bin/env node
// Pure logic test: js/recoltes-data.js (harvest data) and js/i18n.js (t, pick, locale) run in a sandbox.
//   node tests/logic.mjs
// Exit code 1 if a check fails.

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
let failed = 0;
const check = (ok, label) => { console.log(`${ok ? '✓' : '✗'} ${label}`); if (!ok) failed++; };

// --- recoltes-data.js: top-level const, read back through the sandbox
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(read('js/recoltes-data.js') + '\n;this.out = { icons, calendar, seasonLabels };', sandbox);
const { icons, calendar, seasonLabels } = sandbox.out;

const months = Object.keys(calendar).map(Number);
check(months.length === 12 && months.every((m, i) => m === i + 1), 'recoltes-data: 12 months, numbered 1 to 12');
check(Object.values(calendar).every((m) => m.nom && m.saison in seasonLabels), 'recoltes-data: every month has a name and a known season');
check(Object.values(calendar).every((m) => m.recoltes.length > 0 && m.recoltes.every((r) => r.nom && typeof r.note === 'string')),
  'recoltes-data: every month has harvests, each with a name and a note');
check(Object.values(calendar).every((m) => new Set(m.recoltes.map((r) => r.nom)).size === m.recoltes.length),
  'recoltes-data: no duplicate harvest within a month');
const noIcon = [...new Set(Object.values(calendar).flatMap((m) => m.recoltes.filter((r) => !r.note.startsWith('sauvage')).map((r) => r.nom)))].filter((n) => !icons[n]);
check(noIcon.length === 0, `recoltes-data: every cultivated harvest has an icon${noIcon.length ? ' (missing: ' + noIcon.join(', ') + ')' : ''}`);

// --- i18n.js: browser stubs, then t / pick / locale
const load = (search) => {
  const win = {};
  const doc = { readyState: 'complete', currentScript: { src: '' }, querySelectorAll: () => [], documentElement: { dataset: {} },
    getElementById: () => null, addEventListener() {}, dispatchEvent() {} };
  const ctx = { window: win, document: doc, location: { search }, localStorage: { getItem: () => null, setItem() {} },
    URLSearchParams, CustomEvent: class {}, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve({ 'a.b': 'Hello {n}' }) }),
    console: { warn() {} } };
  vm.createContext(ctx);
  vm.runInContext(read('js/i18n.js'), ctx);
  return win.i18n;
};
const fr = load('');
check(fr.lang === 'fr' && fr.locale() === 'fr-FR', 'i18n: French by default');
check(fr.t('x.missing') === 'x.missing', 'i18n: a missing key returns the key');
check(fr.pick({ fr: 'Bonjour', en: 'Hello' }) === 'Bonjour' && fr.pick('plain') === 'plain' && fr.pick(null) === '', 'i18n: pick (language, plain string, null)');
check(fr.pick({ en: 'only' }) === '', 'i18n: pick without French or current language gives an empty string');
const en = load('?lang=en');
check(en.lang === 'en' && en.locale() === 'en-GB', 'i18n: ?lang=en switches to English');
check(load('?lang=de').lang === 'fr', 'i18n: unsupported language falls back to French');
await en.ready;
check(en.t('a.b', { n: 3 }) === 'Hello 3' && en.t('a.b', {}) === 'Hello {n}', 'i18n: t() fills {vars}, leaves unknown ones');

// --- plantae-api.js: offline fallback and yield without invented data
const loadApi = (search, url, fetchImpl) => {
  const win = { PLANTAE_API_URL: url };
  const ctx = { window: win, location: { search }, URLSearchParams, AbortController, setTimeout, clearTimeout, fetch: fetchImpl };
  vm.createContext(ctx);
  vm.runInContext(read('js/plantae-api.js'), ctx);
  return win.PlantaeAPI;
};
const noFetch = () => { throw new Error('no request expected'); };
check(loadApi('', undefined, noFetch).base() === null, 'plantae-api: not configured, no base URL');
check(loadApi('?plantae=http://x.test///', undefined, noFetch).base() === 'http://x.test', 'plantae-api: ?plantae= wins, trailing slashes removed');
const offline = await loadApi('', undefined, noFetch).liste();
check(offline.hors_ligne === true && offline.plantes.length === 0, 'plantae-api: unconfigured list falls back offline');
const empty = (await loadApi('', undefined, noFetch).fiche('a')).rendement;
check(empty.source === 'donnée non sourcée' && empty.quantite_kg === null && empty.kcal_100g === null, 'plantae-api: missing yield stays "donnée non sourcée"');
const okFetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({ data: { production: { yield: { quantity: 4, type: 'fruit' }, economics: { calories_per_100g: 52 } } } }) });
const full = await loadApi('', 'http://x.test', okFetch).fiche('pomme');
check(full.hors_ligne === false && full.rendement.quantite_kg === 4 && full.rendement.kcal_100g === 52 && full.rendement.source === 'Plantae', 'plantae-api: sheet yield read from production');
const bad = await loadApi('', 'http://x.test', () => Promise.resolve({ ok: false, status: 500 })).liste();
check(bad.hors_ligne === true, 'plantae-api: HTTP error falls back offline');

if (failed) { console.log(`\n✗ logic: ${failed} check(s) failed`); process.exit(1); }
console.log('\n✓ logic: all checks passed');
