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

## Done (latest sessions)
Service tiles seeded into Sanity (ONLY=services) and editable. Old seed token gone. Heading order, titles (`pageTitle` in `src/lib/site.ts`) and descriptions fixed; project titles and stories rewritten in Sanity (titles under 40 chars, stories 126 to 155). Responsive cover on project pages. Live Lighthouse: project page mobile 98 to 99, everything else 100. Live link and JSON-LD check: 30 pages, 179 links and images, all OK. Studio no longer deploys to Cloudflare (studio/wrangler.jsonc and wrangler removed). Studio hints and soft length warnings on project title and story; Site settings fields explained; How do I tab covers service photos and reviews. Footer, Contact and Terms show the Google profile link once `googleProfile` is set in Site settings. Build reads Sanity with optional `SANITY_READ_TOKEN`, published perspective only. LISTINGS.md holds the NAP, categories and descriptions for every listing. GitHub default branch confirmed `main`. Cloudflare Always Use HTTPS is on (http:// returns 301 to https://). Dataset `production` is now Private; the build reads it with the Viewer token in GitHub secret `SANITY_READ_TOKEN` (verified: build log shows it set, live site has all content and images). Adam has accepted his Administrator invite.

Dec 18: desktop header has a Free estimate button. De-template pass: no stock icons, heading bars, How it works row, map caption or big slogan; county intros rewritten in Sanity (2 short paragraphs each, only claims the business has made), hero heading now "Septic, grading and land clearing in North Georgia." Slogan "Built on hard work. Driven by results." is Adam's: keep it (footer, JSON-LD). Services page reuses one photo for Tree and stump removal and Storm cleanup, and shows an excavator on a trailer for Pond cleanup: real photos from Adam would help.

Dec 19: Search Console 404s fixed: new /service-area/ index page (nav links to it), public/_redirects sends the old /projects/equipment-on-site-rabun-county/ and /sitemap.xml to their new addresses. If a project slug changes again, add a line to public/_redirects. /llms.txt is generated at build from Sanity (src/pages/llms.txt.ts); it states only facts the site backs up, no superlatives.

Warning: the full seed uses createOrReplace on projects, settings, reviews and service groups. Never run it again.

## Pending
1. Adam's Gmail filter so estimate emails do not go to spam (steps in OWNER-GUIDE.md).
2. Google Business Profile, then Bing, Apple, Yelp, BBB, Chamber using LISTINGS.md. Paste the Google profile link into Site settings > Google Business Profile link.
3. Cloudflare: delete the kcc-studio Worker and any `studio` DNS record if they exist. Sanity: delete the stale "Other" studio entry and the `https://studio.kccgradingseptic.com` CORS origin.
4. Sanity plan: the project shows a 30 day trial of a paid plan (history retention currently 90 days). Confirm it falls back to Free without charges. Free plan details could not be read from this session (sanity.io blocked); the project has the Viewer, Editor, Contributor, Developer and Administrator roles today.
5. From Adam: business hours (Site settings > Business hours), photo of him with a machine, real counties for sample projects (confirmed only: chicken house Franklin, well line Franklin, trash pit Banks), permission to show customers' properties and the person in the trash pit photo, more testimonials.
6. Test on Adam's phone: add a project, make and share an invoice, add the studio to his home screen.
7. Check Search Console about a month after launch (around mid January 2027).
8. Delete the `temp-edit` Sanity Editor token when the content edits are finished (kept on purpose for now; saved on the `kccgradingseptic` cloud environment).

## Gotchas
- Internal links must end with `/` (astro `trailingSlash: 'always'`). Cloudflare 307-redirects `/contact` to `/contact/`, and Search Console reports those as "Page with redirect".
- Use the cloud environment `kccgradingseptic` for this repo: it allows kccgradingseptic.com, cdn.sanity.io and static.cloudflareinsights.com so live checks and Lighthouse work (Chrome needs `--proxy-server=$HTTPS_PROXY`). It holds the temp-edit Sanity Editor key (see Pending 8); the Default environment holds a dead one (401).
- Local `npm run build` with real content: `SANITY_PROJECT_ID=lwyp8m04 SANITY_READ_TOKEN=proxy-injected` plus the Node proxy variables below. Works only while the environment holds a live Sanity key.
- Tailwind v4: unlayered CSS beats utilities. Component classes live in `@layer components`, link color in `@layer base`.
- Node scripts in the cloud session need `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt` to reach the network.
- The review preview artifact (claude.ai/artifact/TnpDN93GjBA74tMEz4HCo4) is stale; the live site replaces it.
- Studio custom subdomain registration with Sanity looped on "Connect this studio", so hosting moved to sanity.studio.
- Other docs in the repo: OWNER-GUIDE.md (for Adam), LAUNCH.md (setup notes, partly historical), README.md, LISTINGS.md.
