# Launch checklist (steps that need Adam's accounts)

1. **Sanity**: `cd studio && npx sanity init --env` (or create project at sanity.io/manage), then `npm run deploy` (hostname `kcc`). Create an Editor/Write API token. Run `SANITY_PROJECT_ID=.. SANITY_WRITE_TOKEN=.. npm run seed` in `studio/`. Add CORS origins (preview + domain). Add the publish webhook to `https://<host>/api/rebuild` with a secret.
2. **GitHub**: Actions variables `SANITY_PROJECT_ID`, `SITE_URL`, `TURNSTILE_SITEKEY`. Secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
3. **Worker secrets** (`npx wrangler secret put NAME`): `SANITY_WRITE_TOKEN`, `SANITY_WEBHOOK_SECRET`, `GITHUB_DISPATCH_TOKEN` (fine-grained, Contents: write... repository_dispatch needs Contents write), `TURNSTILE_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`. Set vars in `wrangler.jsonc` (`SANITY_PROJECT_ID`, `LEAD_FROM_EMAIL`, `GOOGLE_LOCATION` = `accounts/<id>/locations/<id>`, `GOOGLE_REVIEWS_URL`).
4. **Email**: Cloudflare Email Routing on, verify KCCgradingseptic@gmail.com as destination.
5. **Turnstile**: create widget, put sitekey in wrangler vars/GitHub var and secret in Worker.
6. **Google Business Profile API**: request access from a Google Cloud project owned by Adam (approval up to 14 days). Until approved, paste reviews manually in the studio.
7. **Logos**: drop `logo-oval.png` and `logo-badge.png` into `logos/`, run `npm run logos`, then swap the SVG placeholders in `src/layouts/Base.astro`.
8. **Domain**: attach apex + www as Custom Domains, redirect www to apex, update `SITE_URL`, `public/robots.txt` sitemap line, and submit sitemap in Search Console.
9. **Cron**: `0 11 * * *` UTC = 6 am Eastern (7 am during daylight time). Adjust if desired.
