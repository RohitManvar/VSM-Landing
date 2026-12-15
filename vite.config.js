import fs from 'node:fs';
import path from 'node:path';
import { createServer, defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { SEO_CONFIG, buildStructuredData, resolveSiteBaseUrl } from './src/config/seo.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function buildNotFoundHtml(base) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Not Found | iVSM</title>
    <meta name="robots" content="noindex, nofollow" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>
      body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #fff; color: #111; display: grid; place-items: center; min-height: 100vh; padding: 24px; text-align: center; }
      main { max-width: 440px; }
      h1 { font-size: 2rem; font-weight: 800; letter-spacing: -0.03em; margin: 0 0 12px; }
      p { color: #666; line-height: 1.6; margin: 0 0 24px; }
      a.btn { display: inline-block; padding: 12px 24px; border-radius: 9999px; background: #000; color: #fff; text-decoration: none; font-weight: 600; font-size: 14px; }
    </style>
  </head>
  <body>
    <main>
      <h1>Page not found</h1>
      <p>The page you requested does not exist on iVSM.</p>
      <a class="btn" href="${esc(base)}/">Back to iVSM home</a>
    </main>
  </body>
</html>
`;
}

// SEO for the production build: canonical URL, Open Graph / Twitter cards,
// structured data (@graph), robots.txt, sitemap.xml, 404.html, and build-time
// static HTML prerendering of <div id="root">.
function seo(siteUrl, verification = {}) {
  const base = resolveSiteBaseUrl(siteUrl);
  const abs = (p) => `${base}${p}`;
  const jsonLd = buildStructuredData(base);
  let resolvedConfig = null;

  return {
    name: 'vsm-seo',
    configResolved(config) {
      resolvedConfig = config;
    },
    transformIndexHtml() {
      const tags = [
        ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' }],
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:locale', content: 'en_US' }],
        ['meta', { property: 'og:locale:alternate', content: 'en_IN' }],
        ['meta', { property: 'og:site_name', content: 'iVSM' }],
        ['meta', { property: 'og:title', content: SEO_CONFIG.title }],
        ['meta', { property: 'og:description', content: SEO_CONFIG.description }],
        ['meta', { property: 'og:url', content: `${base}/` }],
        ['meta', { property: 'og:image', content: abs(SEO_CONFIG.ogImagePath) }],
        ['meta', { property: 'og:image:type', content: 'image/png' }],
        ['meta', { property: 'og:image:width', content: '1200' }],
        ['meta', { property: 'og:image:height', content: '630' }],
        ['meta', { property: 'og:image:alt', content: SEO_CONFIG.ogImageAlt }],
        ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
        ['meta', { name: 'twitter:title', content: SEO_CONFIG.title }],
        ['meta', { name: 'twitter:description', content: SEO_CONFIG.description }],
        ['meta', { name: 'twitter:image', content: abs(SEO_CONFIG.ogImagePath) }],
        ['meta', { name: 'twitter:image:alt', content: SEO_CONFIG.ogImageAlt }],
        ['link', { rel: 'canonical', href: `${base}/` }],
        // Search-engine ownership checks: only emitted when the code is set.
        ...(verification.google ? [['meta', { name: 'google-site-verification', content: verification.google }]] : []),
        ...(verification.bing ? [['meta', { name: 'msvalidate.01', content: verification.bing }]] : []),
      ];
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
      const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${base}/sitemap.xml`, ''];
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') });
      // Policy pages are hash routes (#/terms) on the same document, so the
      // home page is the only canonical URL to list.
      const today = new Date().toISOString().slice(0, 10);
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${esc(base)}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
</urlset>
`;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: '404.html', source: buildNotFoundHtml(base) });
    },
    async closeBundle() {
      if (!resolvedConfig || resolvedConfig.command !== 'build' || resolvedConfig.build?.ssr) return;
      const htmlPath = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir, 'index.html');
      if (!fs.existsSync(htmlPath)) return;

      const ssrServer = await createServer({
        root: resolvedConfig.root,
        mode: resolvedConfig.mode,
        logLevel: 'silent',
        server: { middlewareMode: true, hmr: false },
        appType: 'custom',
      });
      try {
        const { render } = await ssrServer.ssrLoadModule('/src/entry-ssr.jsx');
        const appHtml = render();
        const html = fs.readFileSync(htmlPath, 'utf8');
        if (html.includes('<div id="root"></div>')) {
          fs.writeFileSync(htmlPath, html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`), 'utf8');
        }
      } finally {
        await ssrServer.close();
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), seo(env.VITE_SITE_URL, {
        google: env.VITE_GOOGLE_SITE_VERIFICATION?.trim(),
        bing: env.VITE_BING_SITE_VERIFICATION?.trim(),
      })],
    build: {
      chunkSizeWarningLimit: 750,
      rollupOptions: {
        output: {
          manualChunks(id) {
            // Keep Vite's tiny preload helper in the entry graph: if Rollup
            // hoists it into the r3f chunk, the entry statically imports r3f
            // and every page load preloads ~850 KB of Three.js.
            if (id.includes('vite/preload-helper')) return 'react-vendor';
            if (id.includes('node_modules/three/')) return 'three';
            if (id.includes('node_modules/@react-three/')) return 'r3f';
            if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) return 'react-vendor';
          },
        },
      },
    },
    server: {
      host: true, // Listens on all addresses (127.0.0.1, localhost, and LAN)
      port: 5173,
      open: false,
      strictPort: true,
    },
  };
});
