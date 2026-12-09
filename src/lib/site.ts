import { PHONE_DISPLAY, PHONE_TEL, EMAIL, countyNames } from '../data/seed';
export { PHONE_DISPLAY, PHONE_TEL, EMAIL, countyNames };
export const BUSINESS = 'KCC Grading and Septic LLC';
export const TAGLINE = 'Built on hard work. Driven by results.';
export const placeLabel = (p: { county: string; customLocation?: string }) => p.customLocation?.trim() || `${p.county} County, GA`;
export const countySlug = (n: string) => `${n.toLowerCase()}-county`;
export const SITE = (import.meta.env.SITE as string) || 'https://kccgradingseptic.com';
export const TURNSTILE_SITEKEY = import.meta.env.PUBLIC_TURNSTILE_SITEKEY || '1x00000000000000000000AA'; // Cloudflare test key until real one is set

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
