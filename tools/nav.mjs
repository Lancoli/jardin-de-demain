#!/usr/bin/env node
// Shared site header: writes the same <header> (brand + menus) into every page, marking the current page.
//   node tools/nav.mjs          rewrite the headers
//   node tools/nav.mjs --check  exit 1 if a page's header is out of date
// The tree lives in MENU below; a page is reached from exactly one place in it.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = ['404.html', 'jardins-vivants.html', 'nature-go.html']; // 404: absolute paths; the others: standalone prototypes

export const MENU = [
  { key: 'nav.calendriers', label: 'Calendriers', items: [
    ['calendrier-recoltes.html', 'common.36', 'Calendrier des récoltes'],
    ['calendrier-semis.html', 'nav.semis', 'Calendrier des semis'],
  ] },
  { key: 'nav.fiches', label: 'Fiches', items: [
    ['arbres-secheresse.html', 'nav.arbres', 'Arbres résistants à la sécheresse'],
    ['fiche-olivier.html', 'nav.olivier', 'Olivier', true],
    ['fiche-amandier.html', 'nav.amandier', 'Amandier', true],
    ['fiche-figuier.html', 'nav.figuier', 'Figuier', true],
    ['fiche-grenadier.html', 'nav.grenadier', 'Grenadier', true],
    ['fiche-jujubier.html', 'nav.jujubier', 'Jujubier', true],
    ['plantes-nurses.html', 'common.65', 'Plantes nurses'],
    ['pharmacopee.html', 'common.9', 'Pharmacopée'],
    ['pinede.html', 'nav.pinede', 'La pinède'],
  ] },
  { key: 'nav.methodo', label: 'Méthodologie', items: [
    ['temps-au-jardin.html', 'common.6', 'Temps au jardin'],
    ['recuperation-eau.html', 'common.72', "Récupération d'eau de pluie"],
    ['semis-arbres.html', 'common.69', 'Semer ses arbres'],
    ['guide-paillage.html', 'common.62', 'Guide du paillage'],
    ['associations-plantes.html', 'common.35', 'Associations de plantes'],
    ['calculateur-survie-alimentaire.html', 'nav.calcul', 'Suivi nutritionnel'],
  ] },
];

function header(page) {
  const li = ([href, key, label, sub]) =>
    `<li${sub ? ' class="menu-sub"' : ''}><a href="${href}" data-i18n="${key}"${href === page ? ' aria-current="page"' : ''}>${label}</a></li>`;
  const groups = MENU.map((g) => {
    const here = g.items.some(([h]) => h === page);
    return `      <li><details class="menu-group"><summary${here ? ' class="is-here"' : ''} data-i18n="${g.key}">${g.label}</summary>
        <ul>${g.items.map(li).join('')}</ul></details></li>`;
  }).join('\n');
  return `<!-- nav:debut -->
  <header class="site-header">
    <a class="brand" href="index.html"${page === 'index.html' ? ' aria-current="page"' : ''}><span class="brand-mark" aria-hidden="true"></span><span data-i18n="common.2">Jardin de demain</span></a>
    <nav class="menu" aria-label="Navigation principale" data-i18n-attr="aria-label:nav.label">
      <ul>
${groups}
      </ul>
    </nav>
  </header>
  <script src="js/nav.js" defer></script>
  <!-- nav:fin -->`;
}

const check = process.argv.includes('--check');
let stale = 0;
for (const f of readdirSync(ROOT).filter((f) => f.endsWith('.html') && !SKIP.includes(f))) {
  const path = join(ROOT, f);
  const html = readFileSync(path, 'utf8');
  const block = header(f);
  let next;
  if (html.includes('<!-- nav:debut -->')) next = html.replace(/<!-- nav:debut -->[\s\S]*?<!-- nav:fin -->/, block);
  else next = html.replace(/<header[\s\S]*?<\/header>/, block); // first run: replace the page's own header
  if (!next.includes('css/nav.css')) next = next.replace('</head>', '  <link rel="stylesheet" href="css/nav.css" />\n</head>');
  if (next !== html) { stale++; if (!check) writeFileSync(path, next); console.log(`${check ? '✗' : '✓'} ${f}`); }
}
if (check && stale) { console.error(`✗ nav: ${stale} page(s) out of date, run node tools/nav.mjs`); process.exit(1); }
console.log(`✓ nav: ${check ? 'up to date' : `${stale} page(s) written`}`);
