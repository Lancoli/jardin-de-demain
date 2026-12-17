# Tests — Jardin de demain

## Running tests

```bash
npm test
```

Runs the chain in sequence: nav check → SEO check → i18n → i18n-apply → links → pages → tools → scripts → data → logic → calculateur → interactions → analytics-naturego → effets → smoke. `e2e.mjs` (critical path, served from the portfolio
folder) runs separately: `node tests/e2e.mjs`. `i18n.mjs` checks that `fr.json` and `en.json` carry the same keys.

## Test suite

### calculateur.mjs

Runs the calculator's data and pure functions (`foods`, `recipes`, `recipeTotals`, `statusOf`…) and `js/theme.js` in a sandbox: data consistency, cost and nutrient maths, thresholds, theme choice and toggle.

### links.mjs

Verifies that all links in HTML files point to existing resources.

**Checks:**
- `<script src>` references resolve to existing files
- `<link href>` references resolve to existing files
- `<img src>` references resolve to existing files
- `<a href>` internal links point to existing pages

**Exit code:** `1` if any broken link is found.

### pages.mjs

Verifies that all HTML pages are well-formed.

**Checks:**
- DOCTYPE declaration present
- Meta charset UTF-8 present
- Title tag present and not empty
- Viewport meta tag present
- Language attribute on `<html>` tag
- No unclosed script or style tags

**Exit code:** `1` if any page fails validation.

### tools.mjs

Verifies that all tool scripts have valid syntax.

**Checks:**
- All `.mjs` files in `tools/` can be parsed without syntax errors

**Exit code:** `1` if any tool has syntax errors.

### data.mjs

Verifies the data files and the theme.

**Checks:**
- every JSON in `data/` and `i18n/` parses
- `nature-go.json`: species have unique ids
- `plantes-images.json`: every image carries file, author, licence and source
- every page has `data-theme="clair"`

**Exit code:** `1` if any check fails.

### logic.mjs

Runs the pure logic of the browser scripts in a sandbox (no browser).

**Checks:**
- `recoltes-data.js`: 12 months, known seasons, harvests with name and note, no duplicates, an icon for each cultivated harvest
- `i18n.js`: default language, `?lang=`, `t()` (missing key, variables), `pick()`, `locale()`

**Exit code:** `1` if any check fails.

### smoke.mjs

Quick sanity check that the app is in a deployable state.

**Checks:**
1. `index.html` exists
2. `index.html` contains required elements (DOCTYPE, title, brand mark, tools grid)
3. All linked guide pages exist (11 pages)
4. `assets/` directory exists (optional)
5. `tools/` directory exists

**Exit code:** `1` if any check fails.

## Used by

- CI pipeline runs `npm test` to verify app integrity
- Local verification before commits
- Automated checks in pre-push hooks

### analytics-naturego.mjs

Runs `js/analytics.js` in a sandbox (nothing injected while the website id is empty, no cookie, Do Not Track and Global Privacy Control honoured) and the pure helpers of `js/nature-go.js` (`weekInfo` ISO weeks, `esc`).

### effets.mjs

Runs `js/aquarelle.js` (SVG filters injected once, unique ids, every `url(#…)` used by the CSS exists) and `js/particules.js` (no canvas context: stops without error, nothing added to the page).

### i18n-apply.mjs

Runs `js/i18n.js` `apply()` in a sandbox (`data-i18n`, `data-i18n-html`, `data-i18n-attr`, title, `<html lang>`, unknown key keeps the French text) and checks that every `i18n.t('key')` literal in `js/` exists in `en.json`.
