#!/usr/bin/env node
// Browser scripts test: every js/*.js file must have valid syntax.
//   node tests/scripts.mjs
// Exit code 1 if any script fails `node --check`.

import { readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const JS = join(dirname(fileURLToPath(import.meta.url)), '..', 'js');
const files = readdirSync(JS).filter(f => f.endsWith('.js'));
const failures = [];

for (const f of files) {
  const r = spawnSync(process.execPath, ['--check', join(JS, f)], { encoding: 'utf8' });
  if (r.status !== 0) {
    console.log(`✗ ${f}\n  ${r.stderr.trim()}`);
    failures.push(f);
  } else {
    console.log(`✓ ${f}`);
  }
}

if (failures.length) {
  console.log(`\n✗ scripts: ${failures.length} syntax error(s) in ${files.length} scripts`);
  process.exit(1);
}
console.log(`\n✓ scripts: all ${files.length} browser scripts have valid syntax`);
