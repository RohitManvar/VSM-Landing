// Which currency a visitor sees first on the pricing section.
//
// Visitors in India start on ₹ INR; everyone else (US, Europe, the rest of the
// world) starts on $ USD. They can still switch with the INR/USD toggle. The
// prices themselves come unchanged from config/pricing.js.
//
// Uses the browser's time zone (no location lookup, no permission prompt, no
// third-party call). The VSM 4.0 app's Billing page uses the same rule, so a
// visitor sees the same currency on both.
export function visitorCurrency() {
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
