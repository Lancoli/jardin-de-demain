#!/usr/bin/env node
// Generates sitemap.xml and robots.txt with ABSOLUTE URLs from a single value, siteUrl.
// siteUrl is never written in the repo. Sources, in order: env SITE_URL, `SITE_URL=` line of .env,
// "siteUrl" field of site.local.json (the last two are git-ignored).
// No siteUrl: clear failure (exit 1), nothing is written, nothing is invented.
// Usage: node tools/seo-generate.mjs [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Reads siteUrl from env, .env, then site.local.json. Returns '' when absent. */
export function lireSiteUrl(dossier = racine, env = process.env) {
  if (env.SITE_URL) return env.SITE_URL.trim();
  try {
    const m = fs.readFileSync(path.join(dossier, '.env'), 'utf8').match(/^\s*SITE_URL\s*=\s*(.+?)\s*$/m);
    if (m) return m[1].replace(/^["']|["']$/g, '');
  } catch { /* no .env */ }
  try {
    const j = JSON.parse(fs.readFileSync(path.join(dossier, 'site.local.json'), 'utf8'));
    if (j.siteUrl) return String(j.siteUrl).trim();
  } catch { /* no site.local.json */ }
  return '';
}

/** Validates siteUrl: absolute http(s) URL, with an optional path prefix. Returns it without a trailing slash. */
export function normaliser(siteUrl) {
  if (!siteUrl) throw new Error('siteUrl is missing: set SITE_URL, or a SITE_URL= line in .env, or {"siteUrl": "..."} in site.local.json');
  let u;
  try { u = new URL(siteUrl); } catch { throw new Error(`siteUrl is not an absolute URL: ${siteUrl}`); }
  if (!/^https?:$/.test(u.protocol)) throw new Error(`siteUrl must be http(s): ${siteUrl}`);
  return (u.origin + u.pathname).replace(/\/+$/, '');
}

/** Builds both files. `pages` = [{ fichier, priorite }]. */
export function construire(siteUrl, pages) {
  const base = normaliser(siteUrl);
  const urls = pages.map((p) => `  <url>\n    <loc>${base}/${p.fichier}</loc>\n    <priority>${p.priorite}</priority>\n  </url>`);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
  return { sitemap, robots };
}

/** Public pages (like seo-check) with the priority already in sitemap.xml (0.5 for a new page). */
export function listerPages(dossier = racine) {
  let prio = new Map();
  try {
    const sm = fs.readFileSync(path.join(dossier, 'sitemap.xml'), 'utf8');
    for (const m of sm.matchAll(/<loc>([^<]*)<\/loc>\s*<priority>([^<]*)<\/priority>/g)) prio.set(m[1].split('/').pop(), m[2]);
  } catch { /* first generation */ }
  const fichiers = fs.readdirSync(dossier).filter((f) => f.endsWith('.html') && f !== '404.html').sort();
  const ordre = [...prio.keys()].filter((f) => fichiers.includes(f));
  const reste = fichiers.filter((f) => !ordre.includes(f));
  return [...ordre, ...reste].map((fichier) => ({ fichier, priorite: prio.get(fichier) || '0.5' }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const { sitemap, robots } = construire(lireSiteUrl(), listerPages());
    if (process.argv.includes('--dry')) console.log(sitemap + '\n' + robots);
    else {
      fs.writeFileSync(path.join(racine, 'sitemap.xml'), sitemap);
      fs.writeFileSync(path.join(racine, 'robots.txt'), robots);
      console.log('sitemap.xml and robots.txt generated with absolute URLs');
    }
  } catch (e) {
    console.error('seo-generate: ' + e.message);
    process.exit(1);
  }
}
