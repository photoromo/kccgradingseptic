// llms.txt: a plain text summary of the business for AI search tools (https://llmstxt.org).
// Built from the same Sanity content as the site, so it updates whenever Adam publishes.
import { getSettings, getServices, getCounties, getProjects, getReviews } from '../lib/sanity';
import { SITE, PHONE_DISPLAY, EMAIL, BUSINESS, TAGLINE, placeLabel } from '../lib/site';

export async function GET() {
  const [s, services, counties, projects, reviews] = await Promise.all([getSettings(), getServices(), getCounties(), getProjects(), getReviews()]);
  const u = (p: string) => new URL(p, SITE).href;
  const lines: string[] = [];
  lines.push(`# ${BUSINESS}`, '');
  lines.push(`> Owner operated septic installation, grading and land clearing company serving Stephens County, Georgia and the surrounding counties of northeast Georgia. Adam Patterson, the owner, is a state certified septic installer with 15 years of septic work and more than 20 years running heavy equipment. Licensed and insured. Free estimates: call ${PHONE_DISPLAY}.`, '');
  lines.push('## Why customers hire KCC', '');
  lines.push('- The owner does the work: the person who walks your property and prices the job is the person who runs the machine.');
  lines.push('- State certified septic installer, licensed and insured.');
  lines.push('- Free estimates. Adam visits the property and gives a price before any work starts.');
  lines.push('- The company owns its equipment (mini excavator, track skid steer with brush cutter, truck and trailer).');
  lines.push('- The site is cleaned up when the job is finished.');
  lines.push(`- Slogan: "${TAGLINE}"`, '');
  lines.push('## Contact', '');
  lines.push(`- Phone: ${PHONE_DISPLAY} (call or text)`);
  lines.push(`- Email: ${EMAIL}`);
  lines.push(`- Free estimate form: ${u('/contact/#estimate')}`);
  if (s.hours) lines.push(`- Hours: ${s.hours}`);
  if (s.googleProfile) lines.push(`- Google Business Profile: ${s.googleProfile}`);
  if (s.facebook) lines.push(`- Facebook: ${s.facebook}`);
  lines.push('- Service area business: work is done at the customer\'s property.', '');
  lines.push('## Services', '');
  for (const g of services) {
    lines.push(`### [${g.name}](${u(`/services/${g.slug}/`)})`, '');
    if (g.longDescription) lines.push(g.longDescription, '');
    for (const t of g.tiles || []) lines.push(`- ${t.name}${t.blurb ? `: ${t.blurb}` : ''}`);
    lines.push('');
  }
  lines.push('## Service area', '');
  lines.push(`Serving Stephens County, Georgia and the surrounding area, ${counties.length} counties in northeast Georgia: [all counties](${u('/service-area/')}).`, '');
  for (const c of counties) lines.push(`- [${c.name} County, GA](${u(`/service-area/${c.slug}/`)})${c.towns?.length ? `: ${c.towns.join(', ')}` : ''}`);
  lines.push('');
  if (reviews.length) {
    lines.push('## What customers say', '');
    for (const r of reviews) lines.push(`> "${String(r.text).trim()}"`, `> ${r.author}${r.source ? ` (${r.source === 'Google' ? 'Google review' : 'customer testimonial'})` : ''}`, '');
  }
  lines.push('## Recent projects', '');
  for (const p of projects) lines.push(`- [${p.title}](${u(`/projects/${p.slug}/`)}), ${placeLabel(p)}${p.story ? `: ${String(p.story).trim()}` : ''}`);
  lines.push('');
  lines.push('## Optional', '');
  lines.push(`- [All projects](${u('/projects/')})`, `- [All services](${u('/services/')})`, `- [Privacy](${u('/privacy/')})`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
