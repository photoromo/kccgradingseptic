# Launch checklist (static site, no Worker)

The site is fully static: Astro builds to `dist/`, GitHub Actions deploys it to Cloudflare as plain files. The studio (`studio/`) is hosted by Sanity at https://kccgradingseptic.sanity.studio; `deploy-studio.yml` runs `sanity deploy` with the `SANITY_DEPLOY_TOKEN` secret.

1. **Sanity** (sanity.io): create a project, project ID is `lwyp8m04` (organization `ouzflvqjv`), create an Editor API token (for the seed script only). Add CORS origin with credentials: `https://kccgradingseptic.com` (the hosted studio at kccgradingseptic.sanity.studio is allowed automatically). Run `SANITY_PROJECT_ID=.. SANITY_WRITE_TOKEN=.. npm run seed` in `studio/`.
2. **Web3Forms** (web3forms.com): get a free access key for KCCgradingseptic@gmail.com. The key is public by design.
3. **GitHub**: Actions variables `SANITY_PROJECT_ID`, `SITE_URL` (`https://kccgradingseptic.com`), `WEB3FORMS_KEY`. Secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `SANITY_DEPLOY_TOKEN` (Sanity deploy token for the studio). Merge to `main` to deploy the site and the studio.
4. **Publish webhook** (rebuilds the site when Adam hits Publish): Sanity manage > API > Webhooks. URL `https://api.github.com/repos/photoromo/kccgradingseptic/dispatches`, dataset production, trigger on Create, Update, Delete, filter `_type != "invoice"`, projection `{"event_type": "sanity-publish"}`, HTTP header `Authorization: Bearer <GitHub token>` (fine-grained token, this repo only, Contents: read and write) and `Accept: application/vnd.github+json`.
5. **Domain**: `wrangler.jsonc` attaches the apex and www. In Cloudflare add a Redirect Rule from `www` to the apex. Submit `https://kccgradingseptic.com/sitemap-index.xml` in Search Console.
6. **Checks**: submit the estimate form (email arrives, redirect to /thank-you), make a test invoice and share it, tap the call button on iPhone and Android, run Lighthouse.

Invoices: Studio > Invoices > Invoice tab. Download PDF or PNG, or Share or email (phone share sheet with the PDF attached, or a prefilled email on a computer).
Reviews from Google are not synced. Add them by hand under Reviews (source Google or Direct); the rating and review count in Site settings are typed by hand too.

The old Cloudflare studio Worker (kcc-studio, studio.kccgradingseptic.com) is no longer deployed; delete it in Cloudflare if it still exists.
