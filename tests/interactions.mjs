#!/usr/bin/env node
// Behaviour test: js/nav.js (menus) and js/stepper.js (landing stepper) run in a sandbox with DOM stubs.
//   node tests/interactions.mjs
// Exit code 1 if a check fails.

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
let failed = 0;
const check = (ok, label) => { console.log(`${ok ? '✓' : '✗'} ${label}`); if (!ok) failed++; };

// Minimal event target: addEventListener / fire.
const target = (props = {}) => {
  const handlers = {};
  return Object.assign({
    addEventListener(type, fn) { (handlers[type] ||= []).push(fn); },
    fire(type, ev = {}) { (handlers[type] || []).forEach((fn) => fn(ev)); },
  }, props);
};

// --- nav.js: one menu group open at a time, Escape closes
{
  const mk = () => { const g = target({ open: false, focused: false }); g.querySelector = () => ({ focus() { g.focused = true; } }); return g; };
  const [a, b] = [mk(), mk()];
  const doc = target({ readyState: 'complete', querySelectorAll: () => [a, b] });
  vm.runInContext(read('js/nav.js'), vm.createContext({ document: doc }));

  a.open = true; a.fire('toggle');
  b.open = true; b.fire('toggle');
  check(!a.open && b.open, 'nav: opening a group closes the others');
  doc.fire('click', { target: { closest: () => null } });
  check(!a.open && !b.open, 'nav: a click outside closes every group');
  a.open = true;
  doc.fire('click', { target: { closest: () => a } });
  check(a.open, 'nav: a click inside a group keeps it open');
  doc.fire('keydown', { key: 'Escape' });
  check(!a.open && a.focused, 'nav: Escape closes the open group and focuses its summary');
}

// --- stepper.js: one section visible, hash, previous / next, arrow keys
{
  const ids = ['accueil', 'services', 'contact'];
  const steps = ids.map((id) => ({ id, hidden: false }));
  const prev = target({ hidden: false }), next = target({ hidden: false, disabled: false });
  const pager = { hidden: true, querySelector: (s) => (s.includes('prev') ? prev : next) };
  const main = { classList: { add() { this.on = true; } } };
  const pushed = [];
  const location = { hash: '' };
  const win = target({ scrollTo() {} });
  const doc = target({
    readyState: 'complete',
    getElementById: (id) => (id === 'contenu' ? main : id === 'stepper-pager' ? pager : null),
    querySelectorAll: () => steps,
  });
  const history = { pushState: (_s, _t, h) => { pushed.push(h); location.hash = h; } };
  vm.runInContext(read('js/stepper.js'), vm.createContext({ document: doc, window: win, location, history }));
  const visible = () => steps.filter((s) => !s.hidden).map((s) => s.id).join();

  check(main.classList.on && !pager.hidden, 'stepper: enabled, pager shown');
  check(visible() === 'accueil' && prev.hidden && next.hidden, 'stepper: starts on the first step, no previous button');
  doc.fire('keydown', { key: 'ArrowRight', target: { closest: () => null } });
  check(visible() === 'services' && !prev.hidden && !next.hidden, 'stepper: ArrowRight goes to the next step');
  check(pushed.at(-1) === '#services', 'stepper: the open step is written in the URL');
  next.fire('click');
  check(visible() === 'contact' && next.disabled, 'stepper: the last step disables "next"');
  next.fire('click');
  check(visible() === 'contact', 'stepper: never goes past the last step');
  prev.fire('click');
  check(visible() === 'services', 'stepper: "previous" goes back');
  doc.fire('keydown', { key: 'ArrowLeft', target: { closest: () => ({}) } });
  check(visible() === 'services', 'stepper: arrow keys ignored inside a form field');
  let prevented = false;
  doc.fire('click', { target: { closest: () => ({ getAttribute: () => '#accueil' }) }, preventDefault() { prevented = true; } });
  check(prevented && visible() === 'accueil', 'stepper: an internal link to a step goes through the stepper');
  location.hash = '#contact'; win.fire('popstate');
  check(visible() === 'contact', 'stepper: back/forward (popstate) follows the hash');
}

if (failed) { console.log(`\n✗ interactions: ${failed} check(s) failed`); process.exit(1); }
console.log('\n✓ interactions: all checks passed');
