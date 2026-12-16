#!/usr/bin/env node
// Pages structure test: verify that all HTML pages are well-formed and contain required elements.
// Tests that each page has DOCTYPE, title, meta charset, no unclosed tags, data-theme="clair" and theme.js before i18n.js.
//   node tests/pages.mjs
// Exit code 1 if any page fails validation. Used by npm test to ensure page quality.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
const ROOT = join(ICI, '..');

const failures = [];

// Find all HTML files except prototypes in archive
const htmlFiles = readdirSync(ROOT)
  .filter(f => f.endsWith('.html') && !f.includes('prototype-v0'))
  .map(f => join(ROOT, f));

let totalChecked = 0;

// Check each HTML file
for (const htmlFile of htmlFiles) {
  if (!existsSync(htmlFile)) {
    console.log(`⚠ Skipping ${htmlFile} (not found)`);
    continue;
  }

  const html = readFileSync(htmlFile, 'utf8');
  const fileName = htmlFile.split(/[/\\]/).pop();
  const pageFailures = [];

  totalChecked++;

  // Check for DOCTYPE
  if (!html.includes('<!DOCTYPE html>')) {
    pageFailures.push('Missing DOCTYPE declaration');
  }

  // Check for meta charset
  if (!html.includes('charset="UTF-8"') && !html.includes("charset='UTF-8'")) {
    pageFailures.push('Missing meta charset declaration');
  }

  // Check for title
  if (!html.match(/<title(\s[^>]*)?>[^<]+<\/title>/)) {
    pageFailures.push('Missing or empty title tag');
  }

  // Check for viewport meta
  if (!html.includes('viewport')) {
    pageFailures.push('Missing viewport meta tag');
  }

  // Check for language attribute
  if (!html.match(/<html[^>]+lang=/)) {
    pageFailures.push('Missing lang attribute on html tag');
  }

  // Check for unclosed script tags
  const scriptOpenings = (html.match(/<script/g) || []).length;
  const scriptClosings = (html.match(/<\/script>/g) || []).length;
  if (scriptOpenings !== scriptClosings) {
    pageFailures.push(`Mismatched script tags: ${scriptOpenings} opening, ${scriptClosings} closing`);
  }

  // Check for unclosed style tags
  const styleOpenings = (html.match(/<style/g) || []).length;
  const styleClosings = (html.match(/<\/style>/g) || []).length;
  if (styleOpenings !== styleClosings) {
    pageFailures.push(`Mismatched style tags: ${styleOpenings} opening, ${styleClosings} closing`);
  }

  // Theme rule (CLAUDE.md): light theme by default, theme.js loaded before i18n.js
  if (!/<html[^>]+data-theme="clair"/.test(html)) {
    pageFailures.push('Missing data-theme="clair" on html tag');
  }
  const iTheme = html.indexOf('js/theme.js');
  const iI18n = html.indexOf('js/i18n.js');
  if (iI18n !== -1 && (iTheme === -1 || iTheme > iI18n)) {
    pageFailures.push('js/theme.js must be loaded before js/i18n.js');
  }

  // Report
  if (pageFailures.length) {
    console.log(`✗ ${fileName}`);
    for (const failure of pageFailures) {
      console.log(`  - ${failure}`);
      failures.push(`${fileName}: ${failure}`);
    }
  } else {
    console.log(`✓ ${fileName}`);
  }
}

// Final report
if (failures.length) {
  console.log(`\n✗ pages: ${failures.length} validation error(s) across ${htmlFiles.length} pages`);
  process.exit(1);
}

console.log(`\n✓ pages: all ${totalChecked} pages are well-formed`);
