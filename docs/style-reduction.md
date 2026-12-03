# Style reduction: one Jardin de demain look

> Owner's decision, 01/12/2026: list the differences between pages and reduce them toward three references.

## The references

1. **Style kept: the landing "Des jardins prêts pour demain"** (`index.html`): paper background, green titles with an
   italic green `<em>`, small uppercase green eyebrow, centred hero.
2. **The 404 "Cette page n'a pas germé"**: the hero with soft radial glows and a bottom rule. Kept as the page hero.
3. **Tiles: the jardins-vivants engine** (`css/jardins-vivants.css`, `.card` / `.vcard`): torn paper edges, watercolour
   fill. None of the other card styles convince; this engine is to be reworked, then applied to cards everywhere.

Jardin de demain stays distinct from the other portfolio sites (its own look; nothing borrowed from Lancoli or HAL).

## Step 1 — shared base (done 01/12/2026)

`css/base.css`, linked right after `tokens.css` on every page except `jardins-vivants.html`: box sizing, paper
background with glows, text colour, links, `.container` (1180 px), `.eyebrow`, `h1–h3` and their `em`.
140 duplicated rules removed from the page stylesheets (−727 lines). Visible effects: titles green everywhere,
eyebrows no longer neon lime, the same paper background on every page.

## Differences still open (measured 01/12/2026)

| Area | Today | Target |
|---|---|---|
| Hero | 4 variants: index (110/105 px, no rule), 404 and guides (96/64 px, glows + rule), fiches (48 px, no glow, lime chip), pharmacopée (two-column grid) | the 404 hero for every guide and fiche; index and pharmacopée keep their own layout |
| `h1` size | index `clamp(3.25rem, 8vw, 6.56rem)`, guides ~4.5rem, fiches `clamp(2.5rem, 7vw, 4rem)` | two sizes: landing, page |
| Cards | 12 card classes (`tool-card`, `tree-card`, `plant-card`, `month-card`, `property-card`, `mulch-card`, `species-card`, `notice-card`, `service-card`, `card`…), radius from `sm` to `2xl` | one tile component from the jardins-vivants engine, with variants |
| Badges | `.badge`, `.tag`, `.category-badge`, `.rating-badge`, lime `rgba(214,249,0,.2)` chips | one chip, green on paper |
| Section titles | some `h2` sit outside `.container` (guide-paillage "Paillis recommandés" starts at the page edge) | every section inside the container |
| Fiches | five identical stylesheets (`fiche-*.css`, 226 lines each) | one `css/fiche.css` |
| Raw colours | `rgba()` left in 13 page stylesheets (22 in jardins-vivants) | tokens only |

## Next steps, in order

1. ~~Five `fiche-*.css` → one `fiche.css`~~ done 01/12/2026 (the chip is now green on paper, not lime).
2. Hero: move the 404 hero into `base.css` as `.page-hero`, apply to guides and fiches.
3. (done 03/12: every card wears the paper tile from `css/tile.css`, derive with `--tile-fill` / `--tile-filter` or `.tile-green`) Tiles: extract the jardins-vivants card engine into `css/tile.css`, rework it, then migrate the 12 card classes one
   page at a time (screenshots at three widths for each).
4. One chip style; containers fixed; remaining `rgba()` to tokens.

## Owner's words (verbatim, 01/12/2026)

> […] skill. Différencier de jardin de demain. Que tu les compiles et qu'on attaque une réduction de ces styles pour unifier. Faire la plus jolie page. Et les styles retenus. Globalement, je te fais pas de surprise. C'est des jardins prêts pour demain qui sera retenu en style. Et après, au niveau des tiles, ça, je suis convaincu par aucune d'entre elles pour l'instant. Donc, à part celle de jardin vivant. Qui seront à retravailler. Mais du coup, on pourrait peut-être partir là-dessus, sur cet engine-là. L'engine de jardin vivant. Et l'appliquer après sur les cards un peu partout. J'aime aussi bien cette page n'a pas germé, ce style graphique là est bien. Voilà, tu peux attaquer. Le but, c'est vraiment lister les différences et les réduire pour tendre vers les exemples que je t'ai donnés.
