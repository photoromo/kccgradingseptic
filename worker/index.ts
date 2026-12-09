import { EmailMessage } from 'cloudflare:email';
import { mutate, query, uploadImage } from './sanity';
import { syncReviews, syncPhotos } from './sync';

export interface Env {
  ASSETS: Fetcher;
  LEAD_EMAIL: { send(m: EmailMessage): Promise<void> };
  SANITY_PROJECT_ID: string; SANITY_DATASET: string; SANITY_WRITE_TOKEN: string; SANITY_WEBHOOK_SECRET: string;
  GITHUB_REPO: string; GITHUB_DISPATCH_TOKEN: string;
  TURNSTILE_SECRET: string; LEAD_TO_EMAIL: string; LEAD_FROM_EMAIL: string; SITE_URL: string; STUDIO_URL: string;
  INVOICE_WEBHOOK_SECRET: string; RESEND_API_KEY: string; INVOICE_FROM_EMAIL: string; INVOICE_BCC_EMAIL: string;
  GOOGLE_CLIENT_ID: string; GOOGLE_CLIENT_SECRET: string; GOOGLE_REFRESH_TOKEN: string; GOOGLE_LOCATION?: string; GOOGLE_REVIEWS_URL?: string;
}

const enc = new TextEncoder();
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

async function handleEstimate(req: Request, env: Env): Promise<Response> {
  const redirect = (path: string) => Response.redirect(new URL(path, env.SITE_URL).href, 303);
  const form = await req.formData();
  if (clean(form.get('website'))) return redirect('/thank-you'); // honeypot: pretend success

  const token = clean(form.get('cf-turnstile-response'), 4096);
  const ts = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: req.headers.get('CF-Connecting-IP') ?? '' }),
  });
  if (!((await ts.json()) as any).success) return new Response('Spam check failed. Please go back and try again, or call 706-391-5814.', { status: 400 });

  const lead = {
    name: clean(form.get('name'), 200), phone: clean(form.get('phone'), 50), email: clean(form.get('email'), 200),
    county: clean(form.get('county'), 50), address: clean(form.get('address'), 300), service: clean(form.get('service'), 50), notes: clean(form.get('notes'), 3000),
  };
  if (!lead.name || !lead.phone) return new Response('Name and phone are required.', { status: 400 });

  const photoRefs: unknown[] = [];
  for (const f of form.getAll('photos').slice(0, 3)) {
    if (typeof f === 'string' || !f.size || f.size > 12_000_000 || !f.type.startsWith('image/')) continue;
    try {
      const id = await uploadImage(env, await f.arrayBuffer(), f.type, f.name || 'site-photo.jpg');
      photoRefs.push({ _type: 'image', _key: crypto.randomUUID().slice(0, 8), asset: { _type: 'reference', _ref: id } });
    } catch (e) { console.error('photo upload failed', e); }
  }

  const _id = `lead-${crypto.randomUUID()}`;
  await mutate(env, [{ create: { _id, _type: 'lead', ...lead, photos: photoRefs, receivedAt: new Date().toISOString(), status: 'New' } }]);

  const studioUrl = `${env.STUDIO_URL}/structure/lead;${_id}`;
  const html = `<h2>New estimate request</h2><p><b>${esc(lead.name)}</b><br>Phone: <a href="tel:${esc(lead.phone)}">${esc(lead.phone)}</a><br>Email: ${esc(lead.email) || 'n/a'}<br>County: ${esc(lead.county) || 'n/a'}<br>Address: ${esc(lead.address) || 'n/a'}<br>Service: ${esc(lead.service)}</p><p>${esc(lead.notes).replace(/\n/g, '<br>')}</p><p>${photoRefs.length} photo(s) attached in the studio.</p><p><a href="${studioUrl}">Open lead in the studio</a></p>`;
  try { await sendMail(env, `New estimate request from ${lead.name}`, html, lead.email); } catch (e) { console.error('email failed (lead is saved)', e); }
  return redirect('/thank-you');
}

async function sendMail(env: Env, subject: string, html: string, replyTo?: string) {
  const b64 = (s: string) => btoa(String.fromCharCode(...enc.encode(s)));
  const raw = [
    `From: KCC Website <${env.LEAD_FROM_EMAIL}>`, `To: ${env.LEAD_TO_EMAIL}`, replyTo ? `Reply-To: ${replyTo}` : '',
    `Subject: =?UTF-8?B?${b64(subject)}?=`, `Message-ID: <${crypto.randomUUID()}@${env.LEAD_FROM_EMAIL.split('@')[1]}>`, `Date: ${new Date().toUTCString()}`,
    'MIME-Version: 1.0', 'Content-Type: text/html; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', b64(html).replace(/(.{76})/g, '$1\r\n'),
  ].filter((l, i) => l !== '' || i > 4).join('\r\n');
  await env.LEAD_EMAIL.send(new EmailMessage(env.LEAD_FROM_EMAIL, env.LEAD_TO_EMAIL, raw));
}

/** Sanity webhook signature: header `sanity-webhook-signature: t=<ts>,v1=<base64url hmac-sha256 of "<ts>.<body>">` */
async function verifySanity(req: Request, body: string, secret: string) {
  const header = req.headers.get('sanity-webhook-signature') ?? '';
  const t = /t=(\d+)/.exec(header)?.[1]; const sig = /v1=([^,\s]+)/.exec(header)?.[1];
  if (!t || !sig) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${body}`)));
  const expected = btoa(String.fromCharCode(...mac)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return expected === sig.replace(/=+$/, '');
}

async function handleRebuild(req: Request, env: Env): Promise<Response> {
  const body = await req.text();
  if (!(await verifySanity(req, body, env.SANITY_WEBHOOK_SECRET))) return new Response('Bad signature', { status: 401 });
  const r = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/dispatches`, {
    method: 'POST', headers: { Authorization: `Bearer ${env.GITHUB_DISPATCH_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'kcc-site-worker', 'Content-Type': 'application/json' },
    body: JSON.stringify({ event_type: 'sanity-publish' }),
  });
  return new Response(r.ok ? 'queued' : 'dispatch failed', { status: r.ok ? 202 : 502 });
}


const money = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function toBase64(buf: ArrayBuffer) { let s = ''; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s); }

/** Sanity webhook (filter: _type == "invoice" && defined(sendRequest), projection: {_id}). Emails the saved invoice PDF through Resend. */
async function handleInvoiceEmail(req: Request, env: Env): Promise<Response> {
  const body = await req.text();
  if (!(await verifySanity(req, body, env.INVOICE_WEBHOOK_SECRET))) return new Response('Bad signature', { status: 401 });
  const id = (JSON.parse(body) as any)?._id as string | undefined;
  if (!id) return new Response('no id', { status: 400 });
  const inv = await query<any>(env, `*[_id=="${id.replace(/[^\w.-]/g, '')}"][0]{number,customerName,dueDate,items,discount,taxRate,amountPaid,status,sendRequest,"pdfUrl":pdf.asset->url}`);
  if (!inv?.sendRequest?.to) return new Response('nothing to send', { status: 200 });
  const done = (set: Record<string, unknown>) => mutate(env, [{ patch: { id, set, unset: ['sendRequest'] } }]);
  try {
    if (!inv.pdfUrl) throw new Error('PDF missing');
    const sub = (inv.items ?? []).reduce((a: number, i: any) => a + (i.qty || 0) * (i.rate || 0), 0);
    const taxable = Math.max(sub - (inv.discount || 0), 0);
    const due = Math.max(taxable * (1 + (inv.taxRate || 0) / 100) - (inv.amountPaid || 0), 0);
    const no = `INV-${String(inv.number).padStart(4, '0')}`;
    const pdf = toBase64(await (await fetch(inv.pdfUrl)).arrayBuffer());
    const html = `<p>Hi ${esc(inv.customerName ?? '')},</p>${inv.sendRequest.message ? `<p>${esc(inv.sendRequest.message).replace(/\n/g, '<br>')}</p>` : ''}<p>Your invoice ${no} from KCC Grading and Septic is attached.<br>Amount due: <b>${money(due)}</b>${inv.dueDate ? `<br>Due: ${esc(inv.dueDate)}` : ''}</p><p>Questions? Reply to this email or call 706-391-5814.</p><p>Thank you,<br>Adam Patterson<br>KCC Grading and Septic LLC</p>`;
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: `KCC Grading and Septic <${env.INVOICE_FROM_EMAIL}>`, to: [inv.sendRequest.to], bcc: env.INVOICE_BCC_EMAIL ? [env.INVOICE_BCC_EMAIL] : undefined, reply_to: env.LEAD_TO_EMAIL, subject: `Invoice ${no} from KCC Grading and Septic`, html, attachments: [{ filename: `${no}.pdf`, content: pdf }] }),
    });
    if (!r.ok) throw new Error(`Email service said ${r.status}: ${(await r.text()).slice(0, 200)}`);
    await done({ emailedAt: new Date().toISOString(), emailError: '', ...(inv.status === 'Draft' || !inv.status ? { status: 'Sent' } : {}) });
    return new Response('sent', { status: 200 });
  } catch (e: any) {
    console.error('invoice email failed', e);
    await done({ emailError: String(e?.message ?? e).slice(0, 300) });
    return new Response('failed', { status: 200 });
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(req.url);
    if (pathname === '/api/estimate' && req.method === 'POST') return handleEstimate(req, env);
    if (pathname === '/api/invoice-email' && req.method === 'POST') return handleInvoiceEmail(req, env);
    if (pathname === '/api/rebuild' && req.method === 'POST') return handleRebuild(req, env);
    if (pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });
    return env.ASSETS.fetch(req);
  },
  async scheduled(_e: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil((async () => { await syncReviews(env); await syncPhotos(env); })().catch((e) => console.error('sync failed', e)));
  },
} satisfies ExportedHandler<Env>;
