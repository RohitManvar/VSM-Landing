// Where the iVSM web app lives. Set VITE_APP_URL at build time for production
// (e.g. VITE_APP_URL=https://app.ivsm.faberinfinite.com); dev falls back to the local app.
const DEFAULT_APP_URL =
  import.meta.env.PROD || typeof window === 'undefined'
    ? 'https://app.ivsm.faberinfinite.com'
    : 'http://127.0.0.1:3011';
const DEFAULT_SITE_URL =
  import.meta.env.PROD || typeof window === 'undefined'
    ? 'https://ivsm.faberinfinite.com'
    : 'http://127.0.0.1:3120';

export const APP_URL = (import.meta.env.VITE_APP_URL || DEFAULT_APP_URL).replace(/\/+$/, '');

// Landing page URL used by the iVSM brand link.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

export const APP_LOGIN_URL = `${APP_URL}/login`;
// Self-serve free trial sign-up (creates the account + organization after email verification).
export const APP_SIGNUP_URL = `${APP_URL}/register`;

// "Book a demo" / "Contact sales" requests are POSTed to the app's backend, which
// saves them and emails the sales team. Defaults to the app's /api/leads; set
// VITE_LEADS_URL if the API lives elsewhere. The landing page's origin must be in
// the backend's CORS_ORIGINS.
export const LEADS_API_URL = (import.meta.env.VITE_LEADS_URL || `${APP_URL}/api/leads`);
// Shown as a fallback contact if the request can't be sent.
export const SALES_EMAIL = import.meta.env.VITE_SALES_EMAIL || '';
export const COMPANY_URL = 'https://faberinfinite.com';

export const goToSignup = () => { window.location.href = APP_SIGNUP_URL; };

// Paid plan buttons: sign up (or sign in) and land on the app's billing page with
// the Razorpay checkout open for this plan. Keys are PRICING_CONFIG plan ids;
// values are the slugs the app understands (frontend checkoutIntent.js).
const APP_PLAN_SLUGS = { professional: 'professional', business: 'professional-plus' };
export const goToPlanCheckout = (planId, cycle = 'annual') => {
  const slug = APP_PLAN_SLUGS[planId];
  if (!slug) { goToSignup(); return; }
  const params = new URLSearchParams({ plan: slug, cycle: cycle === 'monthly' ? 'monthly' : 'annual' });
  window.location.href = `${APP_SIGNUP_URL}?${params}`;
};
export const goToLogin = () => { window.location.href = APP_LOGIN_URL; };
