#!/usr/bin/env node
// Test of tools/seo-generate.mjs: siteUrl present (absolute URLs) and absent (clear failure, nothing written).
//   node tests/seo-generate.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { construire, lireSiteUrl, listerPages, normaliser } from '../tools/seo-generate.mjs';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = [{ fichier: 'index.html', priorite: '1.0' }, { fichier: 'pinede.html', priorite: '0.5' }];

// Present: absolute URLs, Sitemap line absolute, trailing slash tolerated, path prefix kept.
const { sitemap, robots } = construire('https://exemple.test/jardin/', pages);
assert.match(sitemap, /<loc>https:\/\/exemple\.test\/jardin\/index\.html<\/loc>/);
assert.match(robots, /^Sitemap: https:\/\/exemple\.test\/jardin\/sitemap\.xml$/m);
assert.ok(![...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].some((m) => !/^https?:\/\//.test(m[1])));

// Absent or invalid: clear error.
assert.throws(() => normaliser(''), /siteUrl is missing/);
assert.throws(() => construire('/JardinDeDemain', pages), /not an absolute URL/);
assert.throws(() => normaliser('ftp://x.test'), /http\(s\)/);

// Reading: env, then .env, then site.local.json; empty when nothing.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-'));
assert.equal(lireSiteUrl(tmp, {}), '');
fs.writeFileSync(path.join(tmp, 'site.local.json'), '{"siteUrl":"https://a.test"}');
assert.equal(lireSiteUrl(tmp, {}), 'https://a.test');
fs.writeFileSync(path.join(tmp, '.env'), 'SITE_URL="https://b.test"\n');
assert.equal(lireSiteUrl(tmp, {}), 'https://b.test');
assert.equal(lireSiteUrl(tmp, { SITE_URL: 'https://c.test' }), 'https://c.test');
fs.rmSync(tmp, { recursive: true, force: true });

// Every public page is listed.
assert.ok(listerPages(racine).some((p) => p.fichier === 'index.html'));

// CLI without siteUrl: exit 1, files untouched.
const avant = fs.readFileSync(path.join(racine, 'sitemap.xml'), 'utf8');
const env = { ...process.env }; delete env.SITE_URL;
const r = spawnSync('node', [path.join(racine, 'tools/seo-generate.mjs'), '--dry'], { env, cwd: os.tmpdir(), encoding: 'utf8' });
if (!fs.existsSync(path.join(racine, '.env')) && !fs.existsSync(path.join(racine, 'site.local.json'))) {
  assert.equal(r.status, 1);
  assert.match(r.stderr, /siteUrl is missing/);
}
assert.equal(fs.readFileSync(path.join(racine, 'sitemap.xml'), 'utf8'), avant);
console.log('seo-generate ok');
