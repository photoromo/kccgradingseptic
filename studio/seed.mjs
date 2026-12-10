// Seeds the studio with content from the brief. Run once:
//   SANITY_PROJECT_ID=xxx SANITY_DATASET=production SANITY_WRITE_TOKEN=xxx npm run seed
import { counties, serviceGroups, projects, siteSettings, reviews } from '../src/data/seed.ts';
import { serviceMedia } from '../src/data/serviceMedia.ts';
const { SANITY_PROJECT_ID: pid, SANITY_DATASET: ds = 'production', SANITY_WRITE_TOKEN: token } = process.env;
if (!pid || !token) { console.error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN'); process.exit(1); }
const slug = (s) => ({ _type: 'slug', current: s });
const muts = [];
import { readFileSync } from 'node:fs';
const root = new URL('../public', import.meta.url).pathname;
const cache = {};
// Uploads a site photo (path like /images/jobs/x.jpg) to Sanity once and returns an image field value.
async function imageRef(path) {
  if (!path) return undefined;
  if (!cache[path]) {
    const r = await fetch(`https://${pid}.api.sanity.io/v2025-01-01/assets/images/${ds}?filename=${encodeURIComponent(path.split('/').pop())}`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'image/jpeg' }, body: readFileSync(root + path) });
    if (!r.ok) throw new Error(`upload ${path} failed ${r.status}`);
    cache[path] = (await r.json()).document._id;
  }
  return { _type: 'image', asset: { _type: 'reference', _ref: cache[path] } };
}
const key = (i) => 'k' + i;
muts.push({ createOrReplace: { _id: 'siteSettings', _type: 'siteSettings', ...Object.fromEntries(Object.entries(siteSettings).filter(([k, v]) => v !== null && v !== '' && k !== 'heroImage' && k !== 'aboutImage')), heroImage: await imageRef(siteSettings.heroImage), aboutImage: await imageRef(siteSettings.aboutImage) } });
for (const [i, g] of serviceGroups.entries()) muts.push({ createOrReplace: { _id: `service-${g.slug}`, _type: 'serviceGroup', name: g.name, slug: slug(g.slug), order: i, icon: g.icon, shortLine: g.shortLine, longDescription: g.longDescription, services: g.services, tiles: await Promise.all(g.services.map(async (n, k) => ({ _key: `t${k}`, _type: 'tile', name: n, blurb: serviceMedia[n]?.blurb, photo: { ...(await imageRef(serviceMedia[n]?.photo)), alt: serviceMedia[n]?.alt } }))), faqs: g.faqs.map((f, k) => ({ _key: `f${k}`, ...f })) } });
counties.forEach((c) => muts.push({ createIfNotExists: { _id: `county-${c.slug}`, _type: 'county', name: c.name, slug: slug(c.slug), intro: c.intro, towns: c.towns } }));
for (const p of projects) muts.push({ createOrReplace: { _id: `project-${p.slug}`, _type: 'project', title: p.title, slug: slug(p.slug), date: p.date, county: { _type: 'reference', _ref: `county-${p.county.toLowerCase()}-county` }, services: p.services.map((s, k) => ({ _key: `s${k}`, _type: 'reference', _ref: `service-${s}` })), story: p.story, featured: p.featured, ...(p.customLocation ? { customLocation: p.customLocation } : {}), cover: await imageRef(p.cover), gallery: await Promise.all((p.gallery ?? []).map(async (g, i) => ({ ...(await imageRef(g.url)), _key: key(i), caption: g.caption, ...(g.tag ? { tag: g.tag } : {}) }))) } });
for (const r of reviews) muts.push({ createOrReplace: { _id: `review-${r.id}`, _type: 'review', source: r.source, authorName: r.author, text: r.text, status: r.status, pinned: !!r.pinned, ...(r.projectSlug ? { project: { _type: 'reference', _ref: `project-${r.projectSlug}` } } : {}), ...(r.photo ? { photo: await imageRef(r.photo) } : {}) } });
// ONLY=services limits the run to the service groups (safe to run after the owner has started editing other content).
if (process.env.ONLY === 'services') { const keep = muts.filter((m) => Object.values(m)[0]._type === 'serviceGroup'); muts.length = 0; muts.push(...keep); }
// Publish directly (ids without drafts. prefix are published documents).
const r = await fetch(`https://${pid}.api.sanity.io/v2025-01-01/data/mutate/${ds}`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ mutations: muts }) });
console.log(r.status, (await r.text()).slice(0, 300));
