// Seeds the studio with content from the brief. Run once:
//   SANITY_PROJECT_ID=xxx SANITY_DATASET=production SANITY_WRITE_TOKEN=xxx npm run seed
import { counties, serviceGroups, projects, siteSettings, reviews } from '../src/data/seed.ts';
const { SANITY_PROJECT_ID: pid, SANITY_DATASET: ds = 'production', SANITY_WRITE_TOKEN: token } = process.env;
if (!pid || !token) { console.error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN'); process.exit(1); }
const slug = (s) => ({ _type: 'slug', current: s });
const muts = [];
muts.push({ createIfNotExists: { _id: 'siteSettings', _type: 'siteSettings', ...Object.fromEntries(Object.entries(siteSettings).filter(([, v]) => v !== null && v !== '')) } });
serviceGroups.forEach((g, i) => muts.push({ createIfNotExists: { _id: `service-${g.slug}`, _type: 'serviceGroup', name: g.name, slug: slug(g.slug), order: i, icon: g.icon, shortLine: g.shortLine, longDescription: g.longDescription, services: g.services, faqs: g.faqs.map((f, k) => ({ _key: `f${k}`, ...f })) } }));
counties.forEach((c) => muts.push({ createIfNotExists: { _id: `county-${c.slug}`, _type: 'county', name: c.name, slug: slug(c.slug), intro: c.intro, towns: c.towns } }));
projects.forEach((p) => muts.push({ createIfNotExists: { _id: `project-${p.slug}`, _type: 'project', title: p.title, slug: slug(p.slug), date: p.date, county: { _type: 'reference', _ref: `county-${p.county.toLowerCase()}-county` }, services: p.services.map((s, k) => ({ _key: `s${k}`, _type: 'reference', _ref: `service-${s}` })), story: p.story, featured: p.featured } }));
reviews.forEach((r) => muts.push({ createIfNotExists: { _id: `review-${r.id}`, _type: 'review', source: r.source, authorName: r.author, text: r.text, status: r.status, pinned: !!r.pinned, ...(r.projectSlug ? { project: { _type: 'reference', _ref: `project-${r.projectSlug}` } } : {}) } }));
// Publish directly (ids without drafts. prefix are published documents).
const r = await fetch(`https://${pid}.api.sanity.io/v2025-01-01/data/mutate/${ds}`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ mutations: muts }) });
console.log(r.status, (await r.text()).slice(0, 300));
