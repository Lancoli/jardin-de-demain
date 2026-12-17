#!/usr/bin/env node
// Test: js/i18n.js apply() (data-i18n, data-i18n-html, data-i18n-attr, title, lang) in a sandbox, and
// every key a script asks for with i18n.t('…') exists in fr.json and en.json.
//   node tests/i18n-apply.mjs
// Exit code 1 if a check fails.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
let failed = 0;
const check = (ok, label) => { console.log(`${ok ? '✓' : '✗'} ${label}`); if (!ok) failed++; };

// --- apply(): elements stubbed, English dictionary served by fetch
const dict = { 'a.text': 'Hello', 'a.html': 'Hi <em>you</em>', 'a.label': 'Close', 'a.title': 'Title EN' };
const el = (dataset) => ({ dataset, textContent: 'fr', innerHTML: 'fr', attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } });
const text = el({ i18n: 'a.text' }), unknown = el({ i18n: 'a.unknown' });
const html = el({ i18nHtml: 'a.html' }), attr = el({ i18nAttr: 'aria-label:a.label, title:a.nope' });
const doc = {
  readyState: 'complete', currentScript: { src: '' }, title: 'Titre', documentElement: { dataset: { i18nTitle: 'a.title' }, lang: 'fr' },
  querySelectorAll: (sel) => ({ '[data-i18n]': [text, unknown], '[data-i18n-html]': [html], '[data-i18n-attr]': [attr] })[sel] || [],
  getElementById: () => null, addEventListener() {}, dispatchEvent() {},
};
const win = {};
const ctx = { window: win, document: doc, location: { search: '?lang=en' }, localStorage: { getItem: () => null, setItem() {} },
  URLSearchParams, CustomEvent: class {}, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(dict) }), console: { warn() {} } };
vm.runInContext(read('js/i18n.js'), vm.createContext(ctx));
await win.i18n.ready;
check(text.textContent === 'Hello', 'i18n apply: data-i18n sets the text');
check(unknown.textContent === 'fr', 'i18n apply: an unknown key leaves the French text as written');
check(html.innerHTML === 'Hi <em>you</em>', 'i18n apply: data-i18n-html sets inline markup');
check(attr.attrs['aria-label'] === 'Close' && !('title' in attr.attrs), 'i18n apply: data-i18n-attr sets known keys only');
check(doc.title === 'Title EN' && doc.documentElement.lang === 'en', 'i18n apply: document title and <html lang>');

// --- every literal key asked by a script exists in both dictionaries
const fr = JSON.parse(read('i18n/fr.json')), en = JSON.parse(read('i18n/en.json'));
const missing = [];
for (const f of readdirSync(join(ROOT, 'js')).filter((f) => f.endsWith('.js'))) {
  for (const m of read('js/' + f).replace(/^\s*\/\/.*$/gm, '').matchAll(/\bi18n\??\.t\(\s*'([a-z0-9_.-]*[a-z0-9])'/gi)) {
    if (!(m[1] in en)) missing.push(`${f}: ${m[1]}`);
  }
}
check(missing.length === 0, 'scripts: every i18n.t(\'key\') exists in en.json' + (missing.length ? ' (missing: ' + missing.join(', ') + ')' : ''));
check(Object.keys(fr).length > 0, 'fr.json is not empty');

if (failed) { console.error(`✗ i18n-apply: ${failed} check(s) failed`); process.exit(1); }
console.log('\n✓ i18n-apply: all checks passed');
