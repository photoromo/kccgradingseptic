# Launch checklist (steps that need Adam's accounts)

1. **Sanity**: `cd studio && npx sanity init --env` (or create project at sanity.io/manage), (the studio is hosted on Cloudflare, not sanity.studio: see Studio hosting below). Create an Editor/Write API token. Run `SANITY_PROJECT_ID=.. SANITY_WRITE_TOKEN=.. npm run seed` in `studio/`. Add CORS origins (preview + domain). Add the publish webhook to `https://<host>/api/rebuild` with a secret.
2. **GitHub**: Actions variables `SANITY_PROJECT_ID`, `SITE_URL`, `TURNSTILE_SITEKEY`. Secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
3. **Worker secrets** (`npx wrangler secret put NAME`): `SANITY_WRITE_TOKEN`, `SANITY_WEBHOOK_SECRET`, `GITHUB_DISPATCH_TOKEN` (fine-grained, Contents: write... repository_dispatch needs Contents write), `TURNSTILE_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`. Set vars in `wrangler.jsonc` (`SANITY_PROJECT_ID`, `LEAD_FROM_EMAIL`, `GOOGLE_LOCATION` = `accounts/<id>/locations/<id>`, `GOOGLE_REVIEWS_URL`).
4. **Email**: Cloudflare Email Routing on, verify KCCgradingseptic@gmail.com as destination.
5. **Turnstile**: create widget, put sitekey in wrangler vars/GitHub var and secret in Worker.
6. **Google Business Profile API**: request access from a Google Cloud project owned by Adam (approval up to 14 days). Until approved, paste reviews manually in the studio.
7. **Logos**: drop `logo-oval.png` and `logo-badge.png` into `logos/`, run `npm run logos`, then swap the SVG placeholders in `src/layouts/Base.astro`.
8. **Domain**: attach apex + www as Custom Domains, redirect www to apex, update `SITE_URL`, `public/robots.txt` sitemap line, and submit sitemap in Search Console.
9. **Cron**: `0 11 * * *` UTC = 6 am Eastern (7 am during daylight time). Adjust if desired.

## Invoices
- Studio: Invoices list, Invoice tab (PDF, PNG, email). Run `cd studio && npm install` after pulling (adds jspdf, html-to-image).
- Email sending uses Resend (resend.com, free tier is plenty): add and verify the domain, create an API key, then `npx wrangler secret put RESEND_API_KEY`. Set `INVOICE_FROM_EMAIL` in `wrangler.jsonc` (must be on the verified domain).
- Add a second Sanity webhook (sanity.io/manage > API > Webhooks): URL `https://<host>/api/invoice-email`, dataset production, trigger on Create and Update, filter `_type == "invoice" && defined(sendRequest)`, projection `{_id}`, a secret. Save that secret with `npx wrangler secret put INVOICE_WEBHOOK_SECRET`.
- Edit the existing publish webhook (`/api/rebuild`) filter to `_type != "invoice" && _type != "lead"` so invoices never trigger site rebuilds.
- Without Resend set up, Download PDF and Download picture still work; send them by hand.

## Studio hosting (Cloudflare, free)
- `.github/workflows/deploy-studio.yml` builds the studio and deploys it as the `kcc-studio` Worker whenever `studio/**` changes on main. It uses the same GitHub variables and Cloudflare secrets as the site.
- Once the domain is chosen: uncomment the `routes` line in `studio/wrangler.jsonc` (`studio.<domain>`), set `STUDIO_URL` in the root `wrangler.jsonc`, and add `https://studio.<domain>` to the Sanity CORS origins with credentials allowed.
