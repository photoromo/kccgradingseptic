import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL in CI once the domain is attached. Until then the workers.dev preview is used.
const site = process.env.SITE_URL || 'https://kccgradingseptic.com';

export default defineConfig({
  site,
  output: 'static',
  integrations: [sitemap({ filter: (p) => !p.includes('/thank-you') })],
  vite: { plugins: [tailwindcss()] },
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
});
