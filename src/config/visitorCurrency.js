// Which price list a visitor sees on the pricing section.
//
// Visitors in India see only ₹ INR; everyone else (US, Europe, the rest of the
// world) sees only $ USD. There is no switch between them. The prices
// themselves come from config/pricing.js.
//
// `visitorCurrency()` provides an instant synchronous default from the browser's
// time zone, and `detectVisitorCurrency()` resolves the visitor's actual network
// country via IP lookup (so VPNs and travellers see the currency for their IP
// region) with time zone as a fallback if the lookup fails or times out.
export function visitorCurrency() {
  if (typeof window === 'undefined') return 'USD';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/^Asia\/(Kolkata|Calcutta)$/.test(tz)) return 'INR';
    if (tz) return 'USD';
  } catch {
    /* very old browser: fall through */
  }
  // No time zone available: fall back to the browser's language region.
  const lang = (typeof navigator !== 'undefined' && navigator.language) || '';
  return /-IN$/i.test(lang) ? 'INR' : 'USD';
}

const GEO_ENDPOINTS = [
  'https://api.country.is/',
  'https://get.geojs.io/v1/ip/country.json',
];

export async function detectVisitorCurrency({ timeoutMs = 2500, signal } = {}) {
  for (const url of GEO_ENDPOINTS) {
    if (signal?.aborted) return visitorCurrency();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const onParentAbort = () => controller.abort();
    signal?.addEventListener('abort', onParentAbort, { once: true });

    try {
      const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      if (!res.ok) continue;
      const data = await res.json();
      const country = typeof data?.country === 'string' ? data.country.trim().toUpperCase() : '';
      if (/^[A-Z]{2}$/.test(country)) {
        return country === 'IN' ? 'INR' : 'USD';
      }
    } catch {
      /* try next endpoint or fall back to time zone */
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onParentAbort);
    }
  }
  return visitorCurrency();
}
