import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { PRICING_CONFIG } from './src/config/pricing.js';

const TITLE = 'Value Stream Mapping Software | AI-Enabled VSM 4.0';
const DESCRIPTION =
  'AI-enabled VSM software for manufacturing. Build current and future state value stream maps, find bottlenecks, and plan improvements with VSM 4.0.';
const PRODUCTION_SITE_URL = 'https://vsm.faberinfinite.com';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// SEO for the production build: canonical URL, Open Graph / Twitter cards,
// structured data, robots.txt and sitemap.xml. They need absolute URLs, so they
// come from VITE_SITE_URL. Local or missing values fall back to the production
// domain so deploys still emit valid canonical URLs and a sitemap.
function seo(siteUrl) {
  // Local compose defaults are useful for app links, but must never leak into
  // canonical URLs, social cards or the production sitemap.
  const configuredUrl = (siteUrl || '').replace(/\/+$/, '');
  const isLocalUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredUrl);
  const base = isLocalUrl || !configuredUrl ? PRODUCTION_SITE_URL : configuredUrl;
  const abs = (p) => `${base}${p}`;

  const offers = PRICING_CONFIG.plans
    .filter((p) => p.pricing?.USD?.monthly > 0)
    .map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: String(p.pricing.USD.monthly),
      priceCurrency: 'USD',
      category: 'subscription',
    }));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'VSM 4.0',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web browser',
    description: DESCRIPTION,
    ...(base ? { url: `${base}/` } : {}),
    publisher: { '@type': 'Organization', name: 'Faber Infinite', url: 'https://faberinfinite.com' },
    offers,
  };

  return {
    name: 'vsm-seo',
    transformIndexHtml() {
      const tags = [
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:locale', content: 'en_US' }],
        ['meta', { property: 'og:site_name', content: 'VSM 4.0' }],
        ['meta', { property: 'og:title', content: TITLE }],
        ['meta', { property: 'og:description', content: DESCRIPTION }],
        ['meta', { property: 'og:image', content: abs('/assets/og-image.png') }],
        ['meta', { property: 'og:image:width', content: '1200' }],
        ['meta', { property: 'og:image:height', content: '630' }],
        ['meta', { property: 'og:image:alt', content: 'VSM 4.0 current state value stream map' }],
        ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
        ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }],
        ['meta', { name: 'twitter:title', content: TITLE }],
        ['meta', { name: 'twitter:description', content: DESCRIPTION }],
        ['meta', { name: 'twitter:image', content: abs('/assets/og-image.png') }],
        ['meta', { name: 'theme-color', content: '#0D0D0D' }],
      ];
      if (base) {
        tags.push(['link', { rel: 'canonical', href: `${base}/` }]);
        tags.push(['meta', { property: 'og:url', content: `${base}/` }]);
      }
      return [
        ...tags.map(([tag, attrs]) => ({ tag, attrs, injectTo: 'head' })),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
      ];
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(base ? ['', `Sitemap: ${base}/sitemap.xml`] : []), ''];
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') });
      // Policy pages are hash routes (#/terms) on the same document, so the
      // home page is the only URL to list.
      const today = new Date().toISOString().slice(0, 10);
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${esc(base)}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
</urlset>
`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), seo(env.VITE_SITE_URL)],
    server: {
      host: true, // Listens on all addresses (127.0.0.1, localhost, and LAN)
      port: 5173,
      open: false,
      strictPort: true,
    },
  };
});
