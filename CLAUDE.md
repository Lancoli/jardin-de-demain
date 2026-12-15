# Jardin de demain — app rules

Guides to garden for a changing climate (see [README.md](README.md)). Shared rules: [../CLAUDE.md](../CLAUDE.md).

## Own rules

- **Low-cost approach**: every guide must be doable without expensive equipment, in a private garden.
- **Nursery showcase and pricing** (01/12/2026): Jardin de demain is a landscaping and nursery showcase, an extension of Plantae / Naturalis (it may merge into it). Plants carry indicative prices by format (fruit trees, edible shrubs, drought-resistant shrubs, xerophytes…) so quotes can be pre-filled; the price model lives in Plantae (`../naturalis/plantae/docs/NURSERY_PRICING.md`). Every price shown has a source and a date: never invent one. Large quantities, few trips, planting up to 3 days on site.
- **Invent nothing in botany**: a sowing date, a companion planting or a medicinal property comes from a cited
  source. When in doubt, write less.
- **Tree and header**: `index.html` is the client landing (services, method, contact). Every other page is reached
  from the shared header written by `node tools/nav.mjs` (menus Calendriers / Fiches / Méthodologie; the tree is the
  `MENU` constant exported by `tools/nav.mjs` itself, not a separate file); never edit a header by hand between `<!-- nav:debut -->` and `<!-- nav:fin -->`. A new page = one line in
  `MENU`, then rerun the tool (`--check` runs in `npm test`).
- **`jardins-vivants.html`**: standalone design exploration, kept on purpose; excluded from the header (`SKIP` in
  `tools/nav.mjs`), linked only from `pharmacopee.html`. Not part of the menu tree.
- **Background**: `js/particules.js` (pollen, petals, leaves with depth of field) is loaded by `index.html` only for now. `js/stepper.js` (landing as a stepper, one section at a time) is also `index.html` only; `js/recoltes-data.js` feeds the harvest calendar and the landing.
- `_archive/`: the old prototype page, kept for reference, not linked or served in the tree.
- **Themes**: All pages must have `data-theme="clair"` on the `<html>` tag for the light theme by default. Dark/light
  switching is handled by `js/theme.js` (loaded before `js/i18n.js`), which stores the user's preference in localStorage
  and provides a toggle via the footer button `<button id="theme-switch">`. The button text updates dynamically to show
  the theme you'll switch TO. Theme colors are defined in `css/tokens.css` with `:root` (dark) and `:root[data-theme="clair"]`
  (light). `js/particules.js` adapts its palette to the active theme.
- **Styles live in `css/`**: `css/base.css` (shared base, see `docs/style-reduction.md`) then one `css/<page>.css` per page (`css/fiche.css` for the five tree sheets; `css/nav.css` is the shared header, `css/legal.css` the footer line shared by every page: privacy link and language switch), all on the shared
  `css/tokens.css` (oklch colours from `--hue`). Measured by `node tools/design-lint.mjs JardinDeDemain` (from the root).
- `tools/replace-css-vars.mjs`, `tools/finish-css-vars.mjs`, `tools/migrate-to-oklch.mjs`: one-off migration scripts,
  kept for reference. `tools/generate-grain.mjs` regenerates `assets/textures/paper-grain.png`.
- **Languages**: code, comments and docs in English. The pages are written in French (no-JS fallback, indexed);
  `i18n/fr.json` + `i18n/en.json` carry the same keys (`<page>.<n>`, `common.<n>`), applied by `js/i18n.js`
  (`data-i18n`, `data-i18n-html`, `data-i18n-attr`; fr default, `?lang=en` or the footer switch). A new visitor
  sentence gets a key in both files; `node tests/i18n.mjs` must pass. Text built by scripts (calendars, calculators, plant lists, sheets) is translated too: French stays in the code as fallback, English comes from `i18n/en.json` or `i18n.pick()`. Nothing is French only. Translate gardening facts faithfully, never add any.
- The page data keys (`nom`, `saison`, `usages`…) stay French until that step: they mirror ids used in the HTML.

## Check

`npm test` (nav, seo, i18n, links, pages, tools, scripts, smoke; `node tests/e2e.mjs` and `npm run audit` (overlaps, `--strict`, all pages at 3 widths) separately) ·
`node tools/jalons.mjs JardinDeDemain` · `lancer liens JardinDeDemain` (from the root).
