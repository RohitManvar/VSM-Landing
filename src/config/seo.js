import { PRICING_CONFIG } from './pricing.js';
import { VSM_FAQS } from './faq.js';
import { PAGES, SUBPAGES, findPageByPath } from './pages.js';

export const SEO_CONFIG = {
  title: 'Value Stream Mapping Software | iVSM Platform by Faber Infinite',
  description:
    'iVSM by Faber Infinite is AI value stream mapping software and a digital VSM platform. Build current & future state maps, find bottlenecks, and cut lead time.',
  siteName: 'iVSM by Faber Infinite',
  keywords:
    'value stream mapping, value stream mapping software, value stream mapping platform, VSM software, Faber Infinite value stream mapping, iVSM, current state map, future state map, lean manufacturing software, smart improve',
  productionSiteUrl: 'https://ivsm.faberinfinite.com',
  appUrl: 'https://app.ivsm.faberinfinite.com',
  companyName: 'Faber Infinite',
  companyUrl: 'https://faberinfinite.com',
  contactEmail: 'sales@faberinfinite.com',
  ogImagePath: '/assets/og-image.png',
  ogImageAlt: 'iVSM by Faber Infinite current state value stream map',
};

export const escapeHtmlAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function resolveSiteBaseUrl(siteUrl) {
  const configuredUrl = (siteUrl || '').replace(/\/+$/, '');
  const isLocalUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredUrl);
  return isLocalUrl || !configuredUrl ? SEO_CONFIG.productionSiteUrl : configuredUrl;
}

function buildOffers(base) {
  // One Offer per plan per currency (INR first: India is the primary market).
  return ['INR', 'USD'].flatMap((currency) =>
    PRICING_CONFIG.plans
      .filter((p) => !p.isCustom && typeof p.pricing?.[currency]?.monthly === 'number')
      .map((p) => {
        const monthly = p.pricing[currency].monthly;
        return {
          '@type': 'Offer',
          name: p.name,
          price: String(monthly),
          priceCurrency: currency,
          ...(monthly > 0 && {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: String(monthly),
              priceCurrency: currency,
              referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
            },
          }),
          availability: 'https://schema.org/OnlineOnly',
          url: `${base}/#pricing`,
          category: monthly === 0 ? 'free trial' : 'subscription',
        };
      })
  );
}

export function buildStructuredData(baseUrl, pagePath = '/') {
  const base = resolveSiteBaseUrl(baseUrl);
  const abs = (p) => `${base}${p}`;
  const page = findPageByPath(pagePath) || PAGES[0];
  const isHome = page.path === '/';
  const pageUrl = `${base}${page.path}`;
  const homeUrl = `${base}/`;

  const orgId = `${SEO_CONFIG.companyUrl}/#organization`;
  const websiteId = `${base}/#website`;
  const softwareId = `${base}/#software`;
  const webpageId = `${pageUrl}#webpage`;
  const faqId = `${pageUrl}#faq`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: SEO_CONFIG.companyName,
    alternateName: ['Faber Infinite Consulting', 'Faber'],
    url: SEO_CONFIG.companyUrl,
    logo: {
      '@type': 'ImageObject',
      url: abs('/assets/faber-logo.png'),
      width: 1283,
      height: 332,
    },
    knowsAbout: [
      'Value Stream Mapping',
      'Value Stream Mapping Software',
      'Value Stream Mapping 4.0',
      'Lean Manufacturing',
      'Operational Excellence',
      'Continuous Improvement',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SEO_CONFIG.contactEmail,
      availableLanguage: ['English'],
    },
  };

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: SEO_CONFIG.siteName,
    alternateName: [
      'iVSM',
      'Faber Infinite iVSM',
      'Faber Infinite Value Stream Mapping Software',
      'iVSM Value Stream Mapping Software',
      'iVSM Value Stream Mapping Platform',
    ],
    url: homeUrl,
    inLanguage: 'en-US',
    publisher: { '@id': orgId },
  };

  const software = {
    '@type': 'SoftwareApplication',
    '@id': softwareId,
    name: 'iVSM',
    alternateName: [
      'iVSM by Faber Infinite',
      'Faber Infinite Value Stream Mapping Software',
      'iVSM Value Stream Mapping Software',
      'iVSM Value Stream Mapping Platform',
    ],
    softwareVersion: '4.0',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Value Stream Mapping Software',
    operatingSystem: 'Web browser',
    url: homeUrl,
    description: SEO_CONFIG.description,
    keywords: SEO_CONFIG.keywords,
    inLanguage: 'en-US',
    image: abs(SEO_CONFIG.ogImagePath),
    screenshot: [
      abs('/assets/vsm4-gr24-csm.webp'),
      abs('/assets/vsm4-gr24-fsplanner.webp'),
      abs('/assets/vsm4-gr24-fsm.webp'),
    ],
    featureList: [
      'Auto-drawn Current State Maps (CSM) from process data',
      'Future State Mapping (FSM) with supermarkets, FIFO lanes, and Kaizen bursts',
      'Smart Improve AI bottleneck analysis and prioritized improvement recommendations',
      'Automated Takt Time, Cycle Time, Lead Time, WIP, and Process Cycle Efficiency (PCE) calculation',
      'Process, Facility, and Extended value stream map levels',
      'Excel process step import',
      'Multi-page PDF, SVG, and Excel exports',
      'Role-based access control (RBAC), organization isolation, and audit logs',
    ],
    author: { '@id': orgId },
    creator: { '@id': orgId },
    publisher: { '@id': orgId },
    offers: buildOffers(base),
  };

  const faqs = isHome ? VSM_FAQS : page.faqs || [];

  const graph = [organization, website];

  if (isHome) {
    graph.push({
      '@type': 'WebPage',
      '@id': webpageId,
      url: homeUrl,
      name: page.title,
      description: page.description,
      keywords: page.keywords,
      inLanguage: 'en-US',
      isPartOf: { '@id': websiteId },
      about: { '@id': softwareId },
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: abs(SEO_CONFIG.ogImagePath),
        width: 1200,
        height: 630,
      },
    });
    graph.push(software);
  } else {
    const isArticle = page.ogType === 'article';
    const isCalculator = page.path === '/takt-time-calculator/';

    graph.push({
      '@type': isArticle ? 'Article' : 'WebPage',
      '@id': webpageId,
      url: pageUrl,
      headline: page.title,
      name: page.title,
      description: page.description,
      keywords: page.keywords,
      inLanguage: 'en-US',
      isPartOf: { '@id': websiteId },
      about: { '@id': softwareId },
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      mainEntityOfPage: pageUrl,
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: abs(SEO_CONFIG.ogImagePath),
        width: 1200,
        height: 630,
      },
    });

    if (isCalculator) {
      graph.push({
        '@type': 'WebApplication',
        '@id': `${pageUrl}#calculator`,
        name: 'iVSM Takt Time, Lead Time & PCE Calculator',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web browser',
        url: pageUrl,
        description: page.description,
        isAccessibleForFree: true,
        provider: { '@id': orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    } else {
      graph.push(software);
    }

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
        { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel || page.navLabel, item: pageUrl },
      ],
    });
  }

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': faqId,
      isPartOf: { '@id': webpageId },
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildSeoHeadTags(pagePath, siteUrl, verification = {}) {
  const base = resolveSiteBaseUrl(siteUrl);
  const abs = (p) => `${base}${p}`;
  const page = findPageByPath(pagePath) || PAGES[0];
  const canonicalUrl = `${base}${page.path}`;
  const jsonLd = buildStructuredData(base, page.path);

  const metaTags = [
    `<title>${escapeHtmlAttr(page.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(page.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(page.ogType || 'website')}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="en_IN" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SEO_CONFIG.siteName)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(page.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(abs(SEO_CONFIG.ogImagePath))}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(SEO_CONFIG.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(page.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(abs(SEO_CONFIG.ogImagePath))}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(SEO_CONFIG.ogImageAlt)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  ];

  if (verification.google) {
    metaTags.push(`<meta name="google-site-verification" content="${escapeHtmlAttr(verification.google)}" />`);
  }
  if (verification.bing) {
    metaTags.push(`<meta name="msvalidate.01" content="${escapeHtmlAttr(verification.bing)}" />`);
  }

  const ldScript = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
  return `<!-- seo:start -->\n    ${metaTags.join('\n    ')}\n    ${ldScript}\n    <!-- seo:end -->`;
}

export function buildLlmsTxt(baseUrl) {
  const base = resolveSiteBaseUrl(baseUrl);
  const plans = PRICING_CONFIG.plans
    .map((p) => {
      if (p.isCustom) return `- ${p.name}: Custom enterprise pricing — ${p.description}`;
      const inr = p.pricing?.INR?.monthly;
      const usd = p.pricing?.USD?.monthly;
      const priceLabel = inr === 0 ? 'Free 7-day trial' : `INR ${inr}/mo | USD ${usd}/mo`;
      return `- ${p.name} (${priceLabel}): ${p.description}`;
    })
    .join('\n');

  const subpages = SUBPAGES.map((p) => `- [${p.breadcrumbLabel || p.navLabel}](${base}${p.path}): ${p.shortSummary}`).join('\n');
  const faqs = VSM_FAQS.map((f) => `### ${f.q}\n${f.a}`).join('\n\n');

  return `# iVSM by Faber Infinite — Value Stream Mapping Software

> iVSM is a web-based, AI-enabled Value Stream Mapping (VSM) software platform built by Faber Infinite (${SEO_CONFIG.companyUrl}) for manufacturing teams, industrial engineers, and Lean consultants.

- Official landing page: ${base}/
- Web application: ${SEO_CONFIG.appUrl}/
- Parent organization: ${SEO_CONFIG.companyName} (${SEO_CONFIG.companyUrl})
- Contact email: ${SEO_CONFIG.contactEmail}

## Guides & Tools
${subpages}

## What iVSM Does
- Auto-drawn Current State Maps (CSM) from process step data or Excel import
- Automated Lean manufacturing KPIs: Takt Time, Cycle Time (C/T), Changeover Time (C/O), OEE, WIP days, Total Production Lead Time, Value-Added Time, and Process Cycle Efficiency (PCE)
- Smart Improve: rules + AI bottleneck detection ranked by impact, applied in one click
- Future State Mapping (FSM) with FIFO lanes, supermarkets, pull loops, and Kaizen bursts
- Process, Facility, and Extended value stream map levels
- Exports to multi-page PDF, SVG, and Excel
- Role-based access control (RBAC), separate organization workspaces, and audit logs

## Plans
${plans}

## Frequently Asked Questions
${faqs}
`;
}
