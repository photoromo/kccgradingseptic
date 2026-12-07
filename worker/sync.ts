import type { Env } from './index';
import { listReviews, listMedia } from './google';
import { mutate, query, uploadImage } from './sanity';

/** Daily sync. Rules: new 4-5 star => Showing, 1-3 => Hidden. Existing reviews keep Adam's status. Deleted on Google => deleted here. */
export async function syncReviews(env: Env) {
  if (!env.GOOGLE_REFRESH_TOKEN || !env.GOOGLE_LOCATION) { console.log('Google sync skipped: not configured'); return; }
  const { reviews, averageRating, totalReviewCount } = await listReviews(env);
  const muts: unknown[] = [];
  for (const r of reviews) {
    const _id = `review-${r.id}`;
    muts.push({ createIfNotExists: { _id, _type: 'review', googleId: r.id, status: r.stars >= 4 ? 'Showing' : 'Hidden', pinned: false } });
    muts.push({ patch: { id: _id, set: { authorName: r.author, authorPhotoUrl: r.photo ?? '', stars: r.stars, text: r.text, date: r.date, reviewUrl: env.GOOGLE_REVIEWS_URL ?? '' } } });
  }
  // Deleted on Google => delete in studio (only synced ones, never manual entries; only if listing is non-empty or total says zero).
  const existing: { _id: string; googleId?: string }[] = await query(env, `*[_type=="review" && defined(googleId) && !(_id in path("drafts.**"))]{_id,googleId}`);
  const live = new Set(reviews.map((r) => r.id));
  if (reviews.length > 0 || totalReviewCount === 0) for (const e of existing) if (e.googleId && !live.has(e.googleId)) muts.push({ delete: { id: e._id } });
  if (averageRating != null) muts.push({ patch: { id: 'siteSettings', set: { googleRating: averageRating, googleReviewCount: totalReviewCount ?? reviews.length } } });
  for (let i = 0; i < muts.length; i += 200) await mutate(env, muts.slice(i, i + 200));
  console.log(`Synced ${reviews.length} reviews`);
}

export async function syncPhotos(env: Env) {
  if (!env.GOOGLE_REFRESH_TOKEN || !env.GOOGLE_LOCATION) return;
  const media = await listMedia(env);
  const known: string[] = await query(env, `*[_type=="inboxPhoto"].googleId`);
  const fresh = media.filter((m) => !known.includes(m.id)).slice(0, 20); // cap per run
  for (const m of fresh) {
    const res = await fetch(m.url);
    if (!res.ok) continue;
    const assetId = await uploadImage(env, await res.arrayBuffer(), res.headers.get('content-type') ?? 'image/jpeg', `gbp-${m.id}.jpg`);
    await mutate(env, [{ createIfNotExists: { _id: `inbox-${m.id}`, _type: 'inboxPhoto', googleId: m.id, source: 'Google Business Profile', status: 'New', image: { _type: 'image', asset: { _type: 'reference', _ref: assetId } } } }]);
  }
}
