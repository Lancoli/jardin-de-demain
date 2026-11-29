# Jardin de demain — app rules

Guides to garden for a changing climate (see [README.md](README.md)). Shared rules: [../CLAUDE.md](../CLAUDE.md).

## Own rules

- **Low-cost approach**: every guide must be doable without expensive equipment, in a private garden.
- **Invent nothing in botany**: a sowing date, a companion planting or a medicinal property comes from a cited
  source. When in doubt, write less.
- **Tree and header**: `index.html` is the client landing (services, method, contact). Every other page is reached
  from the shared header written by `node tools/nav.mjs` (menus Calendriers / Fiches / Méthodologie; the tree is the
  `MENU` constant exported by `tools/nav.mjs` itself, not a separate file); never edit a header by hand between `<!-- nav:debut -->` and `<!-- nav:fin -->`. A new page = one line in
  `MENU`, then rerun the tool (`--check` runs in `npm test`).
- **`jardins-vivants.html`**: standalone design exploration, kept on purpose; excluded from the header (`SKIP` in
  `tools/nav.mjs`), linked only from `pharmacopee.html`. Not part of the menu tree.
- **Background**: `js/particules.js` (pollen, petals, leaves with depth of field) is loaded by `index.html` only for now.
- **Styles live in `css/`**: one `css/<page>.css` per page (`css/legal.css` for the legal pages), all on the shared
  `css/tokens.css` (oklch colours from `--hue`). Measured by `node tools/design-lint.mjs JardinDeDemain` (from the root).
- `tools/replace-css-vars.mjs`, `tools/finish-css-vars.mjs`, `tools/migrate-to-oklch.mjs`: one-off migration scripts,
  kept for reference. `tools/generate-grain.mjs` regenerates `assets/textures/paper-grain.png`.
- **Languages**: code, comments and docs in English. The pages are written in French (no-JS fallback, indexed);
  `i18n/fr.json` + `i18n/en.json` carry the same keys (`<page>.<n>`, `common.<n>`), applied by `js/i18n.js`
  (`data-i18n`, `data-i18n-html`, `data-i18n-attr`; fr default, `?lang=en` or the footer switch). A new visitor
  sentence gets a key in both files; `node tests/i18n.mjs` must pass. Text built by the inline scripts (calendars,
  calculator results, plant lists) is still French only. Translate gardening facts faithfully, never add any.
- The page data keys (`nom`, `saison`, `usages`…) stay French until that step: they mirror ids used in the HTML.

## Check

`npm test` (i18n, links, pages, tools, smoke; `node tests/e2e.mjs` separately) ·
`node tools/jalons.mjs JardinDeDemain` · `lancer liens JardinDeDemain` (from the root).
