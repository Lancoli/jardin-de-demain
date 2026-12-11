#!/usr/bin/env node
// Test: js/aquarelle.js (SVG filters injected once, ids used by the CSS) and js/particules.js
// (without a canvas context the script stops quietly).
//   node tests/effets.mjs
// Exit code 1 if a check fails.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
let failed = 0;
const check = (ok, label) => { console.log(`${ok ? '✓' : '✗'} ${label}`); if (!ok) failed++; };

// --- aquarelle.js
const run = (src, ctx) => vm.runInContext(src, vm.createContext(ctx));
const aq = read('js/aquarelle.js');
const injected = [];
const doc = { getElementById: () => null, body: { insertAdjacentHTML: (_pos, html) => injected.push(html) } };
run(aq, { document: doc });
check(injected.length === 1 && injected[0].includes('id="aquarelle"'), 'aquarelle: filter injected when absent');
const again = [];
run(aq, { document: { getElementById: () => ({}), body: { insertAdjacentHTML: (_p, h) => again.push(h) } } });
check(again.length === 0, 'aquarelle: nothing injected twice');
const ids = [...injected[0].matchAll(/<filter id="([^"]+)"/g)].map((m) => m[1]);
check(ids.length === new Set(ids).size, 'aquarelle: filter ids are unique');
const css = readdirSync(join(ROOT, 'css')).map((f) => read('css/' + f)).join('\n');
const used = [...css.matchAll(/url\(#([\w-]+)\)/g)].map((m) => m[1]);
const missing = used.filter((u) => !ids.includes(u));
check(missing.length === 0, 'aquarelle: every filter referenced by the CSS exists' + (missing.length ? ' (missing: ' + [...new Set(missing)] + ')' : ''));

// --- particules.js
const mk = (getContext) => {
  const appended = [];
  const canvas = { style: {}, setAttribute(k, v) { this[k] = v; }, getContext };
  const ctx = {
    matchMedia: () => ({ matches: true }), // reduced motion: one still frame
    document: { createElement: () => canvas, documentElement: { dataset: { theme: 'clair' } }, body: { appendChild: (e) => appended.push(e) },
      addEventListener() {}, hidden: false },
    addEventListener() {}, requestAnimationFrame() { return 0; }, cancelAnimationFrame() {}, innerWidth: 800, innerHeight: 600, devicePixelRatio: 1,
  };
  ctx.window = ctx;
  return { ctx, canvas, appended };
};
let threw = false;
try { const a = mk(() => null); run(read('js/particules.js'), a.ctx); check(a.appended.length === 0, 'particules: no canvas context, nothing added to the page'); }
catch (e) { threw = true; console.log(e.message); }
check(!threw, 'particules: no canvas context, no error');

if (failed) { console.log(`\n✗ effets: ${failed} check(s) failed`); process.exit(1); }
console.log('\n✓ effets: all checks passed');
