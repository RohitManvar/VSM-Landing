import { PRICING_CONFIG } from './pricing.js';
import { VSM_FAQS } from './faq.js';

export const SEO_CONFIG = {
  title: 'AI Value Stream Mapping Platform & Software | iVSM',
  description:
    'iVSM is an AI-enabled value stream mapping platform for manufacturing. Build current and future state maps, find bottlenecks, and plan improvements.',
  productionSiteUrl: 'https://vsm.faberinfinite.com',
  companyName: 'Faber Infinite',
  companyUrl: 'https://faberinfinite.com',
  contactEmail: 'sales@faberinfinite.com',
  ogImagePath: '/assets/og-image.png',
  ogImageAlt: 'iVSM current state value stream map',
};

export function resolveSiteBaseUrl(siteUrl) {
  const configuredUrl = (siteUrl || '').replace(/\/+$/, '');
  const isLocalUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredUrl);
  return isLocalUrl || !configuredUrl ? SEO_CONFIG.productionSiteUrl : configuredUrl;
}

export function buildStructuredData(baseUrl) {
  const base = resolveSiteBaseUrl(baseUrl);
  const abs = (p) => `${base}${p}`;
  const homeUrl = `${base}/`;
  const orgId = `${SEO_CONFIG.companyUrl}/#organization`;
  const websiteId = `${base}/#website`;
  const webpageId = `${base}/#webpage`;
  const softwareId = `${base}/#software`;
  const faqId = `${base}/#faq`;

  // One Offer per plan per currency (INR first: India is the primary market).
  const offers = ['INR', 'USD'].flatMap((currency) =>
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

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SEO_CONFIG.companyName,
        url: SEO_CONFIG.companyUrl,
        logo: {
          '@type': 'ImageObject',
          url: abs('/assets/faber-logo.png'),
          width: 1283,
          height: 332,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: SEO_CONFIG.contactEmail,
          availableLanguage: ['English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'iVSM',
        alternateName: ['iVSM Value Stream Mapping Platform', 'iVSM Value Stream Mapping Software'],
        url: homeUrl,
        inLanguage: 'en-US',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'WebPage',
        '@id': webpageId,
        url: homeUrl,
        name: SEO_CONFIG.title,
        description: SEO_CONFIG.description,
        inLanguage: 'en-US',
        isPartOf: { '@id': websiteId },
        about: { '@id': softwareId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: abs(SEO_CONFIG.ogImagePath),
          width: 1200,
          height: 630,
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': softwareId,
        name: 'iVSM',
        alternateName: 'iVSM Value Stream Mapping Platform',
        softwareVersion: '4.0',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Value Stream Mapping Platform',
        operatingSystem: 'Web browser',
        url: homeUrl,
        description: SEO_CONFIG.description,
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
        publisher: { '@id': orgId },
        offers,
      },
      {
        '@type': 'FAQPage',
        '@id': faqId,
        isPartOf: { '@id': webpageId },
        mainEntity: VSM_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}
