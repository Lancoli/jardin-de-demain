# Operations — monitoring, analytics, backup

Jardin de demain is a static site served by the portfolio's nginx container at `/JardinDeDemain/`.

## Monitoring

What runs today, and what it covers:

| Probe | What | How often | Where the alert goes |
|---|---|---|---|
| Docker healthcheck of the `web` container (root `docker-compose.yml`) | nginx answers (`/Lancoli/`, same server and same files) | every 30 s, 3 retries | container marked `unhealthy` in `docker ps` / Hal |
| `tools/ci.mjs` (root) | `GET /JardinDeDemain/` (`sante` in `deploiement.json`) must answer 200 | every CI run | `docker/ci-dernier.json`, shown in Hal |
| `node tools/jalons.mjs JardinDeDemain` | every page opens with 0 console error, 0 broken link, readable at 375 px, Lighthouse budget | on demand and in the quality loop | Hal milestones page |
| `node tests/e2e.mjs` | critical path: home, language, tree sheet, harvest calendar, calculator, privacy page | with the milestones check | same |

Limits, said plainly: these probes run on the owner's machine. There is no external probe and no alert sent to
the owner (email, phone) yet; that needs the public address (N2 `en-ligne`). Then: an external HTTP probe on
the public `/JardinDeDemain/` address every 5 minutes, alert by email to the owner after 2 failures in a row.

## Analytics

`js/analytics.js` loads the self-hosted Umami from `/u` (same origin), with no cookie; Do Not Track and Global
Privacy Control are honoured. Its site id is **empty**: nothing is sent until the site is created in Umami and its
id written in `js/analytics.js`. The root nginx also needs a `/u` proxy to Umami.

## Backup and restore

The site holds no data: pages, guides and `data/plantes-images.json` are all in the git repository (GitHub,
private). Restore = clone the repository and serve the folder. Visitors' language choice lives in their own browser.
