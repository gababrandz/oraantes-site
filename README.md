# oraantes-site

Landing site for the OraAntes app (Gaba Brands LLC). Target domain: https://oraantes.com

- Plain static HTML, CSS and JS. No build step. Serve the repo root as is.
- `/` = Spanish (lead page), `/en/` = English twin. Change one, mirror the other in the same commit.
- Legal pages: `/privacidad` `/privacy` `/terminos` `/terms` `/soporte` `/support`.
  They came from gababrandz/gababrands-site `oraantes/` on 2026-11-30 (main 024c505). From now on this repo is their home.
- Waitlist form: `assets/site.js` POSTs to `https://oraantes-helper-production.up.railway.app/v1/waitlist`
  (server repo gababrandz/oraantes). Keep the body fields as they are:
  email, firstName, language, platform, consent, website (honeypot), fillMs, utmSource, utmMedium, utmCampaign.
  The server allows the origins oraantes.com and www.oraantes.com (CORS).
- `_headers`: security headers + noindex on any *.pages.dev host. `_redirects`: old or guessed paths.
- Seasonal line in the hero (Advent, Guadalupe, Christmas) shows only inside its dates (see `assets/site.js`).
- Art: public domain images from the app (`assets/art/CREDITS.txt` in gababrandz/oraantes).
- Do not link to gababrands.com. The owner line (Gaba Brands LLC) and contact@gababrands.com stay.
