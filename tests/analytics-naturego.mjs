#!/usr/bin/env node
// Test: js/analytics.js (nothing sent without an id, no cookie) and the pure helpers of js/nature-go.js (weekInfo, esc).
//   node tests/analytics-naturego.mjs
// Exit code 1 if a check fails.

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
let failed = 0;
const check = (ok, label) => { console.log(`${ok ? '✓' : '✗'} ${label}`); if (!ok) failed++; };

// --- analytics.js: the ID is empty in the repo, so no script may be injected, whatever the browser says
const run = (src, nav = {}) => {
  const added = [];
  const ctx = { navigator: nav, window: {}, location: { href: 'https://example.org/' }, URL,
    document: { createElement: () => ({ dataset: {} }), head: { appendChild: (e) => added.push(e) }, cookie: '' } };
  vm.runInContext(src, vm.createContext(ctx));
  return { added, ctx };
};
const src = read('js/analytics.js');
check(run(src).added.length === 0, 'analytics: empty website id, nothing injected');
check(!/document\.cookie\s*=/.test(src) && !/localStorage/.test(src), 'analytics: no cookie, nothing stored in the browser');
const withId = src.replace("const ID = '';", "const ID = 'abc';");
const ok = run(withId);
check(ok.added.length === 1 && ok.added[0].src === '/u/script.js' && ok.added[0].dataset.websiteId === 'abc',
  'analytics: with an id, one same-origin script is injected');
check(ok.added[0].dataset.hostUrl === 'https://example.org/u', 'analytics: host url is the same origin');
check(run(withId, { doNotTrack: '1' }).added.length === 0, 'analytics: Do Not Track honoured');
check(run(withId, { globalPrivacyControl: true }).added.length === 0, 'analytics: Global Privacy Control honoured');

// --- nature-go.js: pure helpers extracted from the source
const ng = read('js/nature-go.js');
const grab = (re) => { const m = ng.match(re); if (!m) throw new Error('source not found: ' + re); return m[0]; };
const code = grab(/const esc = .*;/) + '\n' + grab(/function weekInfo\(d\) \{[\s\S]*?\n\}/) + '\n;this.out = { esc, weekInfo };';
const sb = {}; vm.createContext(sb); vm.runInContext(code, sb);
const { esc, weekInfo } = sb.out;
check(esc('<a href="x">&</a>') === '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;', 'nature-go: esc escapes & < > "');
check(esc(5) === '5', 'nature-go: esc accepts a non-string');
const w = (y, m, d) => weekInfo(new Date(y, m - 1, d));
check(w(2026, 1, 1).n === 1 && w(2026, 1, 1).month === 1, 'nature-go: 1 Jan 2026 (Thursday) is week 1, January');
check(w(2025, 12, 29).n === 1 && w(2025, 12, 29).month === 1, 'nature-go: 29 Dec 2025 belongs to week 1 of 2026, month of its Thursday (January)');
check(w(2026, 12, 31).n === 53 && w(2026, 12, 31).month === 12, 'nature-go: 31 Dec 2026 is week 53, December');
check(w(2026, 3, 1).month === 2, 'nature-go: Sunday 1 Mar 2026 belongs to a week whose Thursday is in February');
check(w(2026, 6, 15).n === 25, 'nature-go: 15 Jun 2026 is week 25');

if (failed) { console.log(`\n✗ analytics-naturego: ${failed} check(s) failed`); process.exit(1); }
console.log('\n✓ analytics-naturego: all checks passed');
