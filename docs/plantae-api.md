# Plantae API (read only)

Used by the food calculator (still to be moved in, see the ticket #2152 follow-up) through `js/plantae-api.js`.
Plantae lives outside the portfolio (`../../naturalis/plantae`, Laravel) and is **never modified** from here.

- `GET {base}/plants`: list (`yield_quantity`, `yield_type`, `calories_per_100g`).
- `GET {base}/plants/{id}`: sheet, `production.yield.{quantity,type}` and `production.economics.calories_per_100g`.
- Base URL: `?plantae=<url>`, else `window.PLANTAE_API_URL`, else `http://localhost:8000/api`.
- Offline fallback: timeout 4 s or error → `{ hors_ligne: true }`, the page keeps its local data.
- Missing yield → `source: "donnée non sourcée"`, never an invented value.
