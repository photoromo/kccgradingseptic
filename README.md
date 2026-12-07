# KCC Grading and Septic website

Astro static site + one Cloudflare Worker (`worker/`) + Sanity Studio (`studio/`). See `OWNER-GUIDE.md` for Adam's instructions and `LAUNCH.md` for the setup checklist.

```bash
npm install --legacy-peer-deps
npm run dev        # site at localhost:4321, uses seed content until SANITY_PROJECT_ID is set
npm run build
npm run deploy     # build + wrangler deploy
```

Without `SANITY_PROJECT_ID` the site builds from `src/data/seed.ts` (placeholder content).
