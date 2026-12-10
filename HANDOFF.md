# KCC Grading and Septic: project handoff

Owner of the business: Adam Patterson (not tech savvy). Everything is managed by the user (project lead) under their own accounts. Adam has an Admin invite to Sanity and uses the studio mostly from his phone.

## Live
- Site: https://kccgradingseptic.com (www redirects to it, Cloudflare Redirect Rule). Static Astro 5 + Tailwind v4, deployed as Cloudflare static assets (no Worker code).
- Studio (editor for Adam): https://kccgradingseptic.sanity.studio (hosted by Sanity). Sanity project `lwyp8m04`, org `ouzflvqjv`, dataset `production`.
- Repo: github.com/photoromo/kccgradingseptic. Deploy branch is `main`. Working branches (`claude/beautiful-cray-1wtyjo`, later `claude/quirky-maxwell-wmpud4`) are kept identical to main. GitHub default branch should be `main` (user was asked to switch it; confirm).
- Phone 706-391-5814, email KCCgradingseptic@gmail.com, Facebook link in footer.

## How it works
- Content: Sanity (projects, reviews, invoices, service groups with photo tiles, counties, site settings). Build time fetch in `src/lib/sanity.ts`; falls back to `src/data/seed.ts` when `SANITY_PROJECT_ID` is unset. Service tiles now live in Sanity (`tiles` on each service group); `src/data/serviceMedia.ts` is only the fallback.
- Deploys (GitHub Actions): `.github/workflows/deploy.yml` builds and runs `wrangler deploy` on push to main, manual dispatch, or `repository_dispatch` `sanity-publish`. `deploy-studio.yml` runs `sanity deploy` (hosted studio) on changes under `studio/**`.
- Publish webhook (set up): Sanity webhook POSTs to GitHub `/repos/photoromo/kccgradingseptic/dispatches` with a fine-grained GitHub token (Contents read and write, one repo) in the Authorization header. Filter `_type != "invoice"`. Token has an expiry: if publishing stops updating the site, check that first.
- Estimate form: posts to Web3Forms (access key in `EstimateForm.astro`, public by design), emails go to Adam's Gmail. They landed in spam: fix is a Gmail filter (Never send to Spam) or contact.
- Invoices: studio Invoices list, Invoice tab (`studio/InvoiceView.tsx`): download PDF/PNG, Share/email (phone share sheet or mailto). PDF libs are loaded lazily.
- Config values: GitHub Actions variables `SANITY_PROJECT_ID`, `SITE_URL`; secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `SANITY_DEPLOY_TOKEN`. Domain is registered in Cloudflare.

## Done this session
Full site, studio, invoice tool, services photo tiles, static conversion, domain and deploys, Search Console sitemap submitted, speed fixes (PageSpeed mobile 98, desktop 99, other scores 100).

## Pending
(Done: service tiles seeded into Sanity with ONLY=services and confirmed live after a publish; old seed token already gone; temp-seed token deleted after use. Step 6 done: heading order fixed (/services, /projects), titles kept near 60 chars via `pageTitle` in `src/lib/site.ts`, project descriptions come from the story, responsive cover image on project pages. Live Lighthouse: project page mobile 98 to 99, desktop 100; county page 100 both; every other category 100. Warning: the full seed uses createOrReplace on projects, settings, reviews and service groups, so never run it again now that Adam edits content.)
3. Adam's Gmail filter so estimate emails do not go to spam.
4. Google Business Profile for Adam (a text was drafted: service area business, 11 counties, category Septic system service). When approved, add the profile link to the site.
5. Remove the unused Cloudflare studio Worker (`studio/wrangler.jsonc`, name kcc-studio, domain studio.kccgradingseptic.com) and the stale Sanity "Other" studio entry; update docs.
7. SEO list: reviews, consistent NAP, Bing Places, Apple Business Connect, Yelp, BBB, Chamber, fresh project posts, check Search Console after about a month.
8. Sanity project shows a 30 day trial of a paid plan: verify the Free plan limits and that Adam's role stays available.
9. From Adam: business hours, photo of him with a machine, real counties for sample projects (only the chicken house in Franklin, well line in Franklin and trash pit in Banks are confirmed), permission to show customers' properties and the person in the trash pit photo, more testimonials (Reviews, source Direct). Service area details were deferred by the user.
10. Test on Adam's phone: add a project photo, make and share an invoice, add the studio to his home screen.

## Gotchas
- Use the cloud environment `kccgradingseptic` for this repo: it allows kccgradingseptic.com, cdn.sanity.io and static.cloudflareinsights.com so live checks and Lighthouse work (Chrome needs `--proxy-server=$HTTPS_PROXY`). It holds no Sanity key; the Default environment still holds a dead one (401).
- Local `npm run build` with `SANITY_PROJECT_ID` fails in the cloud session with a 401: the session proxy injects a stale deleted token. Build without it (uses seed content) or let Actions build.
- Tailwind v4: unlayered CSS beats utilities. Component classes live in `@layer components`, link color in `@layer base`.
- Node scripts in the cloud session need `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt` to reach the network.
- The review preview artifact (claude.ai/artifact/TnpDN93GjBA74tMEz4HCo4) is stale; the live site replaces it.
- Studio custom subdomain registration with Sanity looped on "Connect this studio", so hosting moved to sanity.studio.
- Other docs in the repo: OWNER-GUIDE.md (for Adam), LAUNCH.md (setup notes, partly historical), README.md.
