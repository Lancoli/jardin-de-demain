#!/usr/bin/env node
// Link verification test: ensure all script, style, and resource links in HTML files point to existing files.
// Tests that every <script src>, <link href>, <img src>, <a href> reference resolves to a file on disk.
//   node tests/links.mjs
// Exit code 1 if any broken link is found. Used by npm test to ensure complete deployments.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
const ROOT = join(ICI, '..');

const failures = [];

// Extract links from HTML
function extractLinks(html, filePath) {
  const links = [];

  // <script src="...">
  const scriptRegex = /<script[^>]+src=["']([^"']+)["']/gi;
  let match;
  while ((match = scriptRegex.exec(html)) !== null) {
    links.push({ type: 'script', url: match[1], source: filePath });
  }

  // <link href="...">
  const linkRegex = /<link[^>]+href=["']([^"']+)["']/gi;
  while ((match = linkRegex.exec(html)) !== null) {
    links.push({ type: 'link', url: match[1], source: filePath });
  }

  // <img src="...">
  const imgRegex = /<img[^>]+src=["']([^"']+)["']/gi;
  while ((match = imgRegex.exec(html)) !== null) {
    links.push({ type: 'img', url: match[1], source: filePath });
  }

  // <a href="..."> (internal links only)
  const aRegex = /<a[^>]+href=["']([^"']+)["']/gi;
  while ((match = aRegex.exec(html)) !== null) {
    const url = match[1];
    if (!isExternal(url) && !url.startsWith('#') && url.endsWith('.html')) {
      links.push({ type: 'link', url, source: filePath });
    }
  }

  return links;
}

// Check if a link is external or inline
function isExternal(url) {
  return url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//') || url.startsWith('data:');
}

// Resolve a relative URL to a file path
function resolveLink(url, fromFile) {
  if (isExternal(url)) return null; // skip external links
  if (url.startsWith('#')) return null; // skip anchors
  if (url.includes('?')) url = url.split('?')[0]; // remove query string
  if (url.includes('#')) url = url.split('#')[0]; // remove fragment

  // URLs starting with / are relative to ROOT; the deployment prefix (/JardinDeDemain/, used by 404.html) is removed
  if (url.startsWith('/')) {
    return join(ROOT, url.replace(/^\/JardinDeDemain\//, '/'));
  }

  // Otherwise relative to the HTML file's directory
  return resolve(dirname(fromFile), url);
}

// Find all HTML files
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
  const links = extractLinks(html, htmlFile);

  for (const link of links) {
    const filePath = resolveLink(link.url, htmlFile);
    if (!filePath) continue; // external or anchor

    totalChecked++;
    if (!existsSync(filePath)) {
      failures.push(`${link.type} link broken: ${link.url}\n  in ${htmlFile}\n  expected at ${filePath}`);
      console.log(`✗ ${link.type} ${link.url} (missing)`);
    } else {
      console.log(`✓ ${link.type} ${link.url}`);
    }
  }
}

// Report results
if (failures.length) {
  console.log('\nBroken links:');
  for (const f of failures) {
    console.log(`\n${f}`);
  }
  console.log(`\n✗ links: ${failures.length} broken link(s) out of ${totalChecked} checked`);
  process.exit(1);
}

console.log(`\n✓ links: all ${totalChecked} links resolve to existing files`);
