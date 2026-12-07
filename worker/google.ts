import type { Env } from './index';

const STARS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

async function accessToken(env: Env): Promise<string> {
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: env.GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }),
  });
  if (!r.ok) throw new Error(`Google token refresh failed ${r.status}`);
  return ((await r.json()) as any).access_token;
}

export interface GReview { id: string; author: string; photo?: string; stars: number; text: string; date: string; }

/** accounts.locations.reviews.list, paged. location = "accounts/123/locations/456" */
export async function listReviews(env: Env) {
  const token = await accessToken(env);
  const out: GReview[] = []; let pageToken = ''; let avg: number | null = null; let total: number | null = null;
  do {
    const u = new URL(`https://mybusiness.googleapis.com/v4/${env.GOOGLE_LOCATION}/reviews`);
    u.searchParams.set('pageSize', '50'); if (pageToken) u.searchParams.set('pageToken', pageToken);
    const r = await fetch(u, { headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) throw new Error(`reviews.list failed ${r.status}: ${await r.text()}`);
    const j: any = await r.json();
    avg = j.averageRating ?? avg; total = j.totalReviewCount ?? total;
    for (const v of j.reviews ?? []) out.push({
      id: v.reviewId, author: v.reviewer?.displayName ?? 'Google user', photo: v.reviewer?.profilePhotoUrl,
      stars: STARS[v.starRating] ?? 0, text: v.comment ?? '', date: v.updateTime ?? v.createTime,
    });
    pageToken = j.nextPageToken ?? '';
  } while (pageToken);
  return { reviews: out, averageRating: avg, totalReviewCount: total };
}

/** accounts.locations.media.list: the owner's own Business Profile photos. */
export async function listMedia(env: Env): Promise<{ id: string; url: string }[]> {
  const token = await accessToken(env);
  const out: { id: string; url: string }[] = []; let pageToken = '';
  do {
    const u = new URL(`https://mybusiness.googleapis.com/v4/${env.GOOGLE_LOCATION}/media`);
    u.searchParams.set('pageSize', '100'); if (pageToken) u.searchParams.set('pageToken', pageToken);
    const r = await fetch(u, { headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) throw new Error(`media.list failed ${r.status}`);
    const j: any = await r.json();
    for (const m of j.mediaItems ?? []) if (m.mediaFormat === 'PHOTO' && m.googleUrl) out.push({ id: m.name.split('/').pop(), url: m.googleUrl });
    pageToken = j.nextPageToken ?? '';
  } while (pageToken);
  return out;
}
