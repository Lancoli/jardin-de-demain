#!/usr/bin/env node
// Smoke test for Jardin de demain
// Verifies that the app serves its main page and contains expected content.
// This is a quick sanity check that the app is in a deployable state.
//   node tests/smoke.mjs
// Exit code 1 if any check fails.

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
const ROOT = join(ICI, '..');

console.log('🌱 Jardin de demain — Smoke test\n');

let errors = 0;

// Test 1: index.html exists
process.stdout.write('  1. index.html exists... ');
const indexPath = join(ROOT, 'index.html');
if (existsSync(indexPath)) {
  console.log('✓');
} else {
  console.log('✗');
  console.log('    Error: index.html not found');
  errors++;
}

// Test 2: index.html contains required elements
if (existsSync(indexPath)) {
  process.stdout.write('  2. index.html has required content... ');
  const html = readFileSync(indexPath, 'utf8');
  const checks = [];

  // Check for DOCTYPE
  if (!html.includes('<!DOCTYPE html>')) {
    checks.push('Missing DOCTYPE declaration');
  }

  // Check for title (the <title> may carry a data-i18n attribute)
  if (!/<title[^>]*>Jardin de demain/.test(html)) {
    checks.push('Missing or incorrect title');
  }

  // Check for brand mark (key visual element)
  if (!html.includes('brand-mark')) {
    checks.push('Missing brand mark element');
  }

  // Check for tools grid (main content)
  if (!html.includes('service-grid')) {
    checks.push('Missing services grid');
  }

  if (checks.length === 0) {
    console.log('✓');
  } else {
    console.log('✗');
    for (const check of checks) {
      console.log(`    Error: ${check}`);
    }
    errors += checks.length;
  }
}

// Test 3: All linked HTML pages exist
process.stdout.write('  3. All guide pages exist... ');
const pages = [
  'calendrier-semis.html',
  'calendrier-recoltes.html',
  'associations-plantes.html',
  'guide-paillage.html',
  'pinede.html',
  'arbres-secheresse.html',
  'semis-arbres.html',
  'plantes-nurses.html',
  'pharmacopee.html',
  'jardins-vivants.html',
  'temps-au-jardin.html',
  'index.html'
];

const missing = [];
for (const page of pages) {
  const pagePath = join(ROOT, page);
  if (!existsSync(pagePath)) {
    missing.push(page);
  }
}

if (missing.length === 0) {
  console.log('✓');
} else {
  console.log('✗');
  for (const page of missing) {
    console.log(`    Error: Missing page ${page}`);
  }
  errors += missing.length;
}

// Test 4: Assets directory exists
process.stdout.write('  4. Assets directory exists... ');
const assetsPath = join(ROOT, 'assets');
if (existsSync(assetsPath)) {
  console.log('✓');
} else {
  console.log('⚠');
  console.log('    Warning: assets/ directory not found (optional)');
}

// Test 5: Tools directory exists with scripts
process.stdout.write('  5. Tools directory exists... ');
const toolsPath = join(ROOT, 'tools');
if (existsSync(toolsPath)) {
  console.log('✓');
} else {
  console.log('✗');
  console.log('    Error: tools/ directory not found');
  errors++;
}

// Final result
console.log('');
if (errors === 0) {
  console.log('✓ All smoke tests passed!');
  process.exit(0);
} else {
  console.log(`✗ ${errors} smoke test(s) failed`);
  process.exit(1);
}
