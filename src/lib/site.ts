import { PHONE_DISPLAY, PHONE_TEL, EMAIL, countyNames } from '../data/seed';
export { PHONE_DISPLAY, PHONE_TEL, EMAIL, countyNames };
export const BUSINESS = 'KCC Grading and Septic LLC';
export const TAGLINE = 'Built on hard work. Driven by results.';
export const placeLabel = (p: { county: string; customLocation?: string }) => p.customLocation?.trim() || `${p.county} County, GA`;
export const countySlug = (n: string) => `${n.toLowerCase()}-county`;
// Page title with the brand, shortened so search results do not cut it off (about 60 characters).
export const pageTitle = (main: string) => [`${main} | KCC Grading and Septic`, `${main} | KCC`].find((t) => t.length <= 60) ?? main;
// First sentences of a text, cut on a word boundary, for meta descriptions.
export const snippet = (text: string, max = 155) => {
  const t = (text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const end = cut.lastIndexOf('. ');
  return end > 80 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…';
};
export const SITE = (import.meta.env.SITE as string) || 'https://kccgradingseptic.com';

export function localBusinessJsonLd(settings: any) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'GeneralContractor'],
    name: BUSINESS,
    url: SITE,
    telephone: '+1-706-391-5814',
    email: EMAIL,
    image: `${SITE}/images/logo-badge.png`,
    logo: `${SITE}/images/logo-badge.png`,
    slogan: TAGLINE,
    areaServed: countyNames.map((n) => ({ '@type': 'AdministrativeArea', name: `${n} County, Georgia` })),
    address: { '@type': 'PostalAddress', addressRegion: 'GA', addressCountry: 'US' },
    sameAs: [settings.googleProfile, settings.facebook].filter(Boolean),
  };
}
