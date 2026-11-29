# Jardin de demain — app rules

Guides to garden for a changing climate (see [README.md](README.md)). Shared rules: [../CLAUDE.md](../CLAUDE.md).

## Own rules

- **Low-cost approach**: every guide must be doable without expensive equipment, in a private garden.
- **Invent nothing in botany**: a sowing date, a companion planting or a medicinal property comes from a cited
  source. When in doubt, write less.
- **Styles live in the pages** (no `css/`): the next design step is to move them to `css/` with tokens, so that
  `node tools/design-lint.mjs JardinDeDemain` can measure them.
- `tools/replace-css-vars.mjs` and `tools/finish-css-vars.mjs`: the tools of the CSS variable migration.
- **Languages**: code, comments and docs in English. The pages are written in French (no-JS fallback, indexed);
  `i18n/fr.json` + `i18n/en.json` carry the same keys (`<page>.<n>`, `common.<n>`), applied by `js/i18n.js`
  (`data-i18n`, `data-i18n-html`, `data-i18n-attr`; fr default, `?lang=en` or the footer switch). A new visitor
  sentence gets a key in both files; `node tests/i18n.mjs` must pass. Text built by the inline scripts (calendars,
  calculator results, plant lists) is still French only. Translate gardening facts faithfully, never add any.
- The page data keys (`nom`, `saison`, `usages`…) stay French until that step: they mirror ids used in the HTML.

## Check

`node tools/jalons.mjs JardinDeDemain` · `lancer liens JardinDeDemain` (from the root).
