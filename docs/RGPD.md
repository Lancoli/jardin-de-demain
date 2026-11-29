# GDPR — personal data

Jardin de demain is a static site: no account, no cookie, no advertising, nothing loaded from another domain.
The "Temps au jardin" calculator has a `<form>`, but it runs in the browser: nothing typed is sent.
The visitor-facing version of this page is `confidentialite.html`, linked from every footer.

| Data | Where | Why | Kept |
|---|---|---|---|
| Language choice (`lang`) | browser `localStorage`, never sent | remember fr / en | until the visitor clears the site data |
| Calculator values | the page only, never stored or sent | compute garden time | until the page is closed |
| Anonymous visit statistics | self-hosted Umami (`js/analytics.js`), same server | know which guides are read | as long as the Umami database; **off while the site id is empty** |
| "Dire à Claude" feedback | Supabase (`retours/`) | the owner's notes on his own site | only from a browser the owner activated with his token, never a visitor |
| Server logs (IP, address, date, browser) | nginx | operation and security | server log rotation |

- **Umami**: no cookie, nothing stored in the browser, anonymous session computed server side. Do Not Track and
  Global Privacy Control are honoured (nothing is sent). Exempt from consent under CNIL guidance as long as it stays
  anonymous and is not cross-referenced, so no banner.
- **Third parties**: none. No Google Fonts (the pages use system fonts), no embed, no CDN.
- **Erasure**: nothing to erase on the site side for a visitor; the language choice is erased with the site data
  in the browser. Server logs and Umami data are erased on request by the person responsible for the site.

## To fill in by the owner

- Legal identity of the person responsible for the site and a contact address for access / erasure requests:
  to be written in `confidentialite.html` ("Vos droits") at the public launch. Not invented here.
- Host (name, address) once the public hosting is chosen.
