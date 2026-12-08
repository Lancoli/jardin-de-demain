#!/usr/bin/env node
// Calculator (js/calculateur-survie-alimentaire.js) data and pure functions, and js/theme.js, run in a sandbox.
//   node tests/calculateur.mjs
// Exit code 1 if a check fails.

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
let failed = 0;
const check = (ok, label) => { console.log(`${ok ? '✓' : '✗'} ${label}`); if (!ok) failed++; };

// --- calculator: slice the data block and the pure functions out of the script (the rest needs a DOM)
const src = read('js/calculateur-survie-alimentaire.js');
const cut = (from, to) => {
  const a = src.indexOf(from), b = src.indexOf(to, a);
  if (a < 0 || b < 0) { check(false, `calculateur: markers "${from}" / "${to}" found`); process.exit(1); }
  return src.slice(a, b);
};
const data = cut('const foods=', '/* =========================================================\n   Langue');
const ctx = { tt: (k, fr) => fr, window: {} };
vm.createContext(ctx);
vm.runInContext(data + '\n' + 'const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));\n' + cut('const zero=', 'let S;').replace('const needs=()=>{const k=PROFILES[S.profile].k', 'const needs=()=>{const k=PROFILES["actif"].k')
  + '\n;this.out={foods,recipes,PROFILES,NEEDS,NUTS,GAUGES,EXCESS,GOAL,TOO_MUCH,C_REST,C_OK,C_OVER,needs,nutrOf,recipeTotals,statusOf};', ctx);
const { foods, recipes, PROFILES, NEEDS, NUTS, GAUGES, GOAL, TOO_MUCH, needs, nutrOf, recipeTotals, statusOf } = ctx.out;

check(Object.values(foods).every((f) => NUTS.every((n) => typeof f[n] === 'number' && f[n] >= 0)), 'calculateur: every food has non-negative values for each nutrient');
check(Object.values(foods).every((f) => f.price > 0 && f.unitWeight > 0 && f.storage > 0 && ['g', 'ml'].includes(f.unit)), 'calculateur: every food has a price, unit weight, storage time and unit');
check(Object.values(recipes).every((r) => r.inputs.length > 0 && r.inputs.every(([id, q]) => id in foods && q > 0)), 'calculateur: recipe ingredients exist and have a positive quantity');
check(Object.values(recipes).every((r) => r.yield > 0 && r.portions > 0 && r.steps.length > 0), 'calculateur: every recipe has a yield, portions and steps');
check(GAUGES.every((g) => NUTS.includes(g.id) && g.id in NEEDS) && new Set(GAUGES.map((g) => g.id)).size === NUTS.length, 'calculateur: one gauge per nutrient, each with a daily need');
check(Object.values(PROFILES).every((p) => p.k > 0), 'calculateur: profile coefficients are positive');

check(Math.abs(needs().kcal - NEEDS.kcal) < 1e-9, 'calculateur: "actif" profile = standard needs');
check(Math.abs(nutrOf('RIZ', 200).kcal - 710) < 1e-9, 'calculateur: nutrOf scales per 100 g (200 g of rice = 710 kcal)');
const pain = recipeTotals(recipes.PAIN);
check(Math.abs(pain.cost - (1000 / 1000 * 1.2 + 600 / 10000 * 0.05 + 20 / 500 * 0.6 + 10 / 42 * 0.6)) < 1e-9, 'calculateur: recipe cost = sum of quantity / unit weight × price');
check(pain.total.w >= 0 && Math.abs(pain.per.kcal * recipes.PAIN.portions - pain.total.kcal) < 1e-6, 'calculateur: per-portion values × portions = totals, water never negative');
check(statusOf('c', 0.9).key === 'ok' && statusOf('c', 0.2).key === 'verylow' && statusOf('c', 0.5).key === 'low', 'calculateur: statusOf thresholds (ok / low / verylow)');
check(statusOf('kcal', TOO_MUCH + 0.1).key === 'over' && statusOf('w', TOO_MUCH + 0.1).key === 'ok', 'calculateur: only kcal, fat and carbs can be "over"');
check(GOAL < TOO_MUCH, 'calculateur: goal threshold below the excess threshold');

// --- theme.js
const makeTheme = ({ preset, saved, dark }) => {
  const el = { dataset: preset ? { theme: preset } : {} };
  const store = saved ? { theme: saved } : {};
  const win = {};
  const t = { window: win, matchMedia: () => ({ matches: !!dark }), localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } },
    document: { documentElement: el, readyState: 'complete', getElementById: () => null, addEventListener() {}, dispatchEvent() {} }, CustomEvent: class {} };
  t.window = t; vm.createContext(t); vm.runInContext(read('js/theme.js'), t);
  return { el, store, theme: t.theme };
};
check(makeTheme({ preset: 'clair', saved: 'sombre', dark: true }).el.dataset.theme === 'clair', 'theme: data-theme written in the page wins');
check(makeTheme({ saved: 'sombre' }).el.dataset.theme === 'sombre', 'theme: saved choice applied when the page has none');
check(makeTheme({ dark: true }).el.dataset.theme === 'sombre' && makeTheme({}).el.dataset.theme === 'clair', 'theme: falls back to the system preference, light by default');
const tg = makeTheme({ preset: 'clair' }); tg.theme.toggle();
check(tg.el.dataset.theme === 'sombre' && tg.store.theme === 'sombre' && tg.theme.current === 'sombre', 'theme: toggle switches and saves the choice');

console.log(failed ? `\n✗ calculateur: ${failed} check(s) failed` : '\n✓ calculateur: all checks passed');
process.exit(failed ? 1 : 0);
