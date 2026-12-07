import type { Env } from './index';
const V = 'v2025-01-01';
const base = (env: Env) => `https://${env.SANITY_PROJECT_ID}.api.sanity.io/${V}`;
const auth = (env: Env) => ({ Authorization: `Bearer ${env.SANITY_WRITE_TOKEN}` });

export async function mutate(env: Env, mutations: unknown[]) {
  const r = await fetch(`${base(env)}/data/mutate/${env.SANITY_DATASET}`, {
    method: 'POST', headers: { ...auth(env), 'Content-Type': 'application/json' }, body: JSON.stringify({ mutations }),
  });
  if (!r.ok) throw new Error(`Sanity mutate failed ${r.status}: ${await r.text()}`);
  return r.json();
}
export async function query<T = any>(env: Env, groq: string): Promise<T> {
  const r = await fetch(`${base(env)}/data/query/${env.SANITY_DATASET}?query=${encodeURIComponent(groq)}`, { headers: auth(env) });
  if (!r.ok) throw new Error(`Sanity query failed ${r.status}`);
  return ((await r.json()) as any).result;
}
export async function uploadImage(env: Env, data: ArrayBuffer | ReadableStream, contentType: string, filename: string): Promise<string> {
  const r = await fetch(`${base(env)}/assets/images/${env.SANITY_DATASET}?filename=${encodeURIComponent(filename)}`, {
    method: 'POST', headers: { ...auth(env), 'Content-Type': contentType }, body: data as any,
  });
  if (!r.ok) throw new Error(`Sanity upload failed ${r.status}`);
  return ((await r.json()) as any).document._id as string;
}
