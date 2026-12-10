import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import * as seed from '../data/seed';
import { serviceMedia, serviceId } from '../data/serviceMedia';
import type { County, ServiceGroup, Project, Review } from '../data/seed';

const projectId = import.meta.env.SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || process.env.SANITY_DATASET || 'production';

export const hasSanity = Boolean(projectId && projectId !== 'REPLACE_ME');
// A read token lets the build read a private dataset (invoices hold customer details). Published content only, never drafts.
const token = import.meta.env.SANITY_READ_TOKEN || process.env.SANITY_READ_TOKEN || undefined;
const client = hasSanity ? createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false, token, perspective: 'published' }) : null;
const builder = hasSanity ? imageUrlBuilder({ projectId: projectId!, dataset }) : null;

/** Build a responsive Sanity CDN URL (hotspot aware, auto WebP/AVIF). */
export function img(src: any, w = 800, h?: number): string | null {
  if (!src) return null;
  if (typeof src === 'string') return src;
  if (!builder) return null;
  let b = builder.image(src).width(w).auto('format').quality(75);
  if (h) b = b.height(h).fit('crop');
  return b.url();
}
export function imgSet(src: any, widths = [480, 800, 1200, 1600], h?: (w: number) => number) {
  if (!src) return null;
  if (typeof src === 'string') return { src, srcset: '' };
  return {
    src: img(src, 800, h?.(800))!,
    srcset: widths.map((w) => `${img(src, w, h?.(w))} ${w}w`).join(', '),
  };
}

const q = async <T>(query: string, fallback: T): Promise<T> => (client ? ((await client.fetch(query)) ?? fallback) : fallback);

export async function getSettings() {
  const s: any = await q(`*[_type=="siteSettings"][0]`, null);
  if (!s) return seed.siteSettings;
  return { ...seed.siteSettings, ...Object.fromEntries(Object.entries(s).filter(([, v]) => v != null && v !== '')), heroImage: s.heroImage ?? null, aboutImage: s.aboutImage ?? null };
}
export interface Tile { name: string; id: string; blurb: string; photo: string | null; alt: string; }
export async function getServices(): Promise<(ServiceGroup & { tiles: Tile[] })[]> {
  const r: any[] = await q(`*[_type=="serviceGroup"]|order(order asc){name,"slug":slug.current,icon,shortLine,longDescription,services,tiles,faqs}`, []);
  const groups: any[] = r.length ? r : seed.serviceGroups;
  return groups.map((g) => ({
    ...g,
    tiles: (g.tiles?.length ? g.tiles : (g.services ?? []).map((n: string) => ({ name: n, ...serviceMedia[n], photo: serviceMedia[n]?.photo }))).map((t: any): Tile => ({
      name: t.name, id: serviceId(t.name), blurb: t.blurb ?? '', alt: t.photo?.alt ?? t.alt ?? t.name,
      photo: typeof t.photo === 'string' ? t.photo : t.photo ? img(t.photo, 640, 480) : null,
    })),
  }));
}
export async function getCounties(): Promise<(County & { featured?: Project[] })[]> {
  const r: any[] = await q(`*[_type=="county"]|order(name asc){name,"slug":slug.current,intro,"towns":towns}`, []);
  return r.length ? r : seed.counties;
}
export async function getProjects(): Promise<(Project & { coverImg?: any; galleryImgs?: any[] })[]> {
  if (!client) return seed.projects;
  const r: any[] = await client.fetch(`*[_type=="project"]|order(date desc){title,"slug":slug.current,date,"county":county->name,customLocation,"services":services[]->slug.current,"story":story,featured,"coverImg":cover,"galleryImgs":gallery[]{...,caption,tag}}`);
  return r.length ? r : seed.projects;
}
export async function getReviews(): Promise<Review[]> {
  const r: any[] = await q(`*[_type=="review" && status=="Showing"]|order(pinned desc, date desc){"id":googleId,"author":authorName,"photo":authorPhotoUrl,stars,text,date,"url":reviewUrl,source,photo,"projectTitle":project->title,"projectSlug":project->slug.current,status,pinned}`, []);
  return r.length || hasSanity ? r : seed.reviews;
}
