import React, { useState } from 'react';
import { Check, ChevronRight, ChevronDown, ChevronUp, Sparkles, HelpCircle } from 'lucide-react';
import { PRICING_CONFIG, formatPrice, getCurrencySymbol } from '../config/pricing';
import { ScrollReveal } from './ScrollReveal';
import { useTheme } from '../context/ThemeContext';
import { visitorCurrency } from '../config/visitorCurrency';

export const PricingSection = ({ onOpenTrial }) => {
  const { theme } = useTheme();
  // ₹ INR for visitors in India, $ USD for everyone else (US included).
  const [currency, setCurrency] = useState(visitorCurrency); // 'INR' | 'USD'
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annual'
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const faqs = [
    {
      q: 'What is included in the Trial plan?',
      a: 'The Trial plan is designed for exploring VSM 4.0. It includes 1 user seat, 2 active VSM projects, Current State Map generation, Future State Map generation, 5 AI recommendations/month, and the Future State Planner.'
    },
    {
      q: 'How does the 7-day free trial work, and what happens when it ends?',
      a: 'The Trial plan offers a 7-day free trial to explore VSM 4.0 with zero credit card required. After 7 days, the trial expires automatically with no automatic payment. You will receive expiry notifications to select a paid subscription (Professional, Professional Plus, or Enterprise), and your project data is safely retained for 30 days under our retention policy.'
    },
    {
      q: 'Who is the Professional plan designed for?',
      a: 'The Professional plan is our recommended starting plan for individual Lean professionals and consultants. It includes 1 user, 10 active VSM projects, multiple project workspaces, complete Current State Map and Future State Map generation, Smart Improve with AI recommendations, 150 AI credits/month, complete FSPlanner, PDF and Excel exports, project history, client sharing, and standard support.'
    },
    {
      q: 'What additional capabilities does the Professional Plus plan offer?',
      a: 'The Professional Plus plan is tailored for manufacturing companies and Lean teams. It includes up to 5 users, 25 active VSM projects, multiple project workspaces, complete Current State Map and Future State Map, advanced Smart Improve, 500 AI credits/month, team collaboration, shared improvement plans, centralized project management, role-based access, advanced reports and presentations, and priority support.'
    },
    {
      q: 'Can I upgrade, downgrade, or cancel anytime?',
      a: 'Yes. Switch to a higher or lower plan at any time from the Billing page. Paid plans never renew automatically, so you only pay again when you choose to renew, and there is nothing to cancel and no penalty. Annual billing includes a 10% discount.'
    },
    {
      q: 'Is my factory routing and cycle time data kept private?',
      a: 'Yes. Your maps and process data belong to your organization and are never shared with other customers. AI recommendations are optional. When they run, only the step measurements, step names and your process notes are sent, with project, client, site, supplier and customer names removed first.'
    }
  ];

  const comparisonRows = [
    { name: 'Target Audience', free: 'Exploring VSM 4.0', pro: 'Individual Lean Pros & Consultants', business: 'Manufacturing Companies & Lean Teams', enterprise: 'Large Orgs & Consulting Firms' },
    { name: 'User Seats Included', free: '1 user', pro: '1 user', business: 'Up to 5 users', enterprise: 'Custom user allocation' },
    { name: 'Active VSM Projects', free: '2 active projects', pro: '10 active projects', business: '25 active projects', enterprise: 'Custom project limits' },
    { name: 'Current State Map', free: 'Current State Map generation', pro: 'Complete Current State Map generation', business: 'Complete Current State Map and Future State Map', enterprise: 'Complete Current State Map and Future State Map' },
    { name: 'Future State Map', free: 'Future State Map generation', pro: 'Complete Future State Map generation', business: 'Complete Current State Map and Future State Map', enterprise: 'Tailored Future State Map generation' },
    { name: 'Smart Improve / AI Kaizen', free: '5 AI recommendations/mo', pro: 'Smart Improve (150 credits/mo)', business: 'Advanced Smart Improve (500 credits/mo)', enterprise: 'Custom AI credit allocation' },
    { name: 'FSPlanner Engine', free: 'Future State Planner', pro: 'Complete FSPlanner', business: 'Complete FSPlanner suite', enterprise: 'Custom enterprise modeling' },
    { name: 'Workspaces & Collaboration', free: 'Single workspace', pro: 'Multiple project workspaces', business: 'Multiple project workspaces & team collab', enterprise: 'Multiple plant & org administration' },
    { name: 'Project Management & Sharing', free: '—', pro: 'Project history & client sharing', business: 'Centralized mgmt & shared plans', enterprise: 'Organization-level administration' },
    { name: 'Access Management', free: '—', pro: '—', business: 'Role-based access', enterprise: 'Advanced access management' },
    { name: 'Export Capabilities', free: '—', pro: 'PDF and Excel exports', business: 'Advanced reports & presentations', enterprise: 'Custom integrations & SLA' },
    { name: 'Support Level', free: 'Standard', pro: 'Standard support', business: 'Priority support', enterprise: 'Dedicated support and SLA' }
  ];

  return (
    <section id="pricing" className="py-24 md:py-36 bg-white dark:bg-[#0D0D0D] text-black dark:text-white transition-colors duration-200 border-b border-neutral-200/70 dark:border-neutral-800/80 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* ========================================================================= */}
        {/* EDITORIAL HEADER: "Simple plans. Smarter value stream transformation."    */}
        {/* ========================================================================= */}
        <ScrollReveal direction="up" duration={700}>
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.12] text-black dark:text-white">
              Simple plans. <br className="hidden sm:inline" />
              Smarter value stream transformation.
            </h2>

            <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed max-w-xl mx-auto">
              Choose the right VSM 4.0 plan for your team and scale your continuous improvement journey.
            </p>

            {/* Toggle Controls: Currency Selector (INR / USD) & Billing Cycle (Monthly / Annual) */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">

              {/* Currency Selector (INR ₹ / USD $) */}
              <div className="inline-flex items-center bg-neutral-100 dark:bg-[#1A1A1A] p-1 rounded-full border border-neutral-200/80 dark:border-neutral-800 shadow-2xs">
                <button
                  onClick={() => setCurrency('INR')}
                  className={`px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                    currency === 'INR'
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                  aria-label="Switch pricing currency to INR"
                >
                  <span className="font-mono text-xs font-bold">₹</span>
                  <span>INR</span>
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                    currency === 'USD'
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                  aria-label="Switch pricing currency to USD"
                >
                  <span className="font-mono text-xs font-bold">$</span>
                  <span>USD</span>
                </button>
              </div>

              {/* Monthly / Annual Pill Toggle */}
              <div className="inline-flex items-center bg-neutral-100 dark:bg-[#1A1A1A] p-1 rounded-full border border-neutral-200/80 dark:border-neutral-800 shadow-2xs">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                    billingCycle === 'monthly'
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle('annual')}
                  className={`px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 flex items-center gap-2 cursor-pointer ${
                    billingCycle === 'annual'
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <span>Annual</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    billingCycle === 'annual'
                      ? 'bg-emerald-500/20 text-emerald-300 dark:text-emerald-700'
                      : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                  }`}>
                    Save {PRICING_CONFIG.annualDiscountPercent}%
                  </span>
                </button>
              </div>

            </div>
          </div>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* 4 PRICING CARDS (Trial, Professional, Professional Plus, Enterprise)                */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch max-w-[1400px] mx-auto">
          {PRICING_CONFIG.plans.map((plan, idx) => {
            const isAnnual = billingCycle === 'annual';
            const planPricing = plan.pricing ? plan.pricing[currency] : null;
            const monthlyPrice = planPricing ? planPricing.monthly : plan.monthlyPrice;
            const annualPrice = planPricing ? planPricing.annualMonthly : plan.annualPriceMonthly;
            const price = isAnnual ? annualPrice : monthlyPrice;
            const annualTotal = planPricing ? planPricing.annualTotal : (price * 12);
            const symbol = getCurrencySymbol(currency);

            return (
              <ScrollReveal key={plan.id} direction="up" delay={idx * 75}>
                <div
                  className={`h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 text-left relative ${
                    plan.popular
                      ? 'bg-white dark:bg-[#161616] border border-black dark:border-white shadow-xl ring-1 ring-black dark:ring-white'
                      : 'bg-[#F9F9FB] dark:bg-[#141414] border border-neutral-200/80 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-xs'
                  }`}
                >
                  {/* Recommended Highlight Badge */}
                  {plan.badge && (
                    <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase shadow-sm z-20 whitespace-nowrap ${
                      plan.popular
                        ? 'bg-black text-white dark:bg-white dark:text-black border border-neutral-800 dark:border-neutral-200'
                        : plan.badgeVariant === 'trial'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'
                    }`}>
                      {plan.badge}
                    </div>
                  )}

                  <div className="flex-1 flex flex-col">
                    {/* Tier Number & Plan Name */}
                    <div className="mb-1">
                      <span className="font-mono text-xs font-semibold text-neutral-400 dark:text-neutral-500 block mb-1">
                        {plan.tierNumber || `0${idx + 1}`}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-white whitespace-nowrap">
                        {plan.name}
                      </h3>
                    </div>

                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed min-h-[40px] sm:min-h-[44px] font-normal">
                      {plan.description}
                    </p>

                    {/* Price Block */}
                    <div className="mt-4 pb-5 border-b border-neutral-200/80 dark:border-neutral-800">
                      {plan.isCustom ? (
                        <div className="h-[44px] flex items-baseline">
                          <span className="text-3xl font-extrabold tracking-tight text-black dark:text-white">
                            Custom
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                          <span className="text-3xl sm:text-4xl xl:text-3xl 2xl:text-4xl font-extrabold tracking-tight text-black dark:text-white whitespace-nowrap">
                            {symbol}{formatPrice(price, currency)}
                          </span>
                          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono whitespace-nowrap">
                            / month
                          </span>
                        </div>
                      )}

                      <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 font-mono">
                        {plan.isCustom
                          ? 'Tailored enterprise deployment'
                          : price === 0
                            ? '7-day free trial • No card required'
                            : isAnnual
                              ? `Billed annually (${symbol}${formatPrice(annualTotal, currency)}/yr)`
                              : 'Billed monthly, cancel anytime'
                        }
                      </div>
                    </div>

                    {/* Feature Checklist */}
                    <div className="pt-4 space-y-2.5 flex-1">
                      <span className="text-[10px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">
                        Included Features:
                      </span>
                      {plan.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug text-[12px]">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Plan Action CTA Button */}
                  <div className="mt-6 pt-4 border-t border-neutral-200/80 dark:border-neutral-800">
                    <button
                      onClick={() => onOpenTrial({
                        mode: plan.isCustom ? 'demo' : (plan.monthlyPrice > 0 ? 'buy' : 'trial'),
                        plan: plan.name, planId: plan.id, cycle: billingCycle, currency,
                      })}
                      className={`w-full py-2.5 sm:py-3 rounded-full text-xs font-semibold transition-all duration-150 flex items-center justify-center gap-1 cursor-pointer shadow-xs active:scale-98 ${
                        plan.popular
                          ? 'bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-bold'
                          : 'bg-white dark:bg-[#1E1E1E] text-black dark:text-white border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* COMPREHENSIVE FEATURE COMPARISON TABLE (4 TIERS)                         */}
        {/* ========================================================================= */}
        <div className="mt-20 sm:mt-24 max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white">
              Compare plan features
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              Detailed breakdown of allowances and capabilities across all plans.
            </p>
          </div>

          <div className="sm:hidden text-right text-[11px] font-mono text-neutral-400 dark:text-neutral-500 mb-2">
            Swipe horizontally to compare →
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#FBFBFC] dark:bg-[#141414]">
            <table className="w-full min-w-[680px] text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-[#1A1A1A]/70 text-black dark:text-white font-bold">
                  <th className="py-3.5 px-4 font-mono uppercase tracking-wider text-[11px] sticky left-0 z-10 bg-neutral-100 dark:bg-[#1A1A1A] border-r border-neutral-200/70 dark:border-neutral-800/70 md:static md:bg-transparent md:border-r-0">Capability</th>
                  <th className="py-3.5 px-3">01. Trial</th>
                  <th className="py-3.5 px-3 font-semibold text-emerald-600 dark:text-emerald-400">02. Professional (Recommended)</th>
                  <th className="py-3.5 px-3">03. Professional Plus</th>
                  <th className="py-3.5 px-3">04. Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-neutral-700 dark:text-neutral-300 font-sans">
                {comparisonRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-neutral-100/50 dark:hover:bg-neutral-800/50 transition-colors">
                    <td className="py-3 px-4 font-medium text-black dark:text-white sticky left-0 z-10 bg-[#FBFBFC] dark:bg-[#141414] border-r border-neutral-200/70 dark:border-neutral-800/70 md:static md:bg-transparent md:border-r-0">{row.name}</td>
                    <td className="py-3 px-3">{row.free}</td>
                    <td className="py-3 px-3 font-semibold text-emerald-700 dark:text-emerald-300">{row.pro}</td>
                    <td className="py-3 px-3">{row.business}</td>
                    <td className="py-3 px-3 font-medium text-black dark:text-white">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* FREQUENTLY ASKED QUESTIONS (FAQ) ACCORDION                                */}
        {/* ========================================================================= */}
        <div id="faq" className="mt-20 sm:mt-24 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white">
              Frequently asked questions
            </h3>
          </div>

          <div className="space-y-3 text-left">
            {faqs.map((faq, fIdx) => (
              <div
                key={fIdx}
                className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#141414] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === fIdx ? null : fIdx)}
                  className="w-full py-4 px-5 text-left font-semibold text-sm sm:text-[15px] flex items-center justify-between gap-4 text-black dark:text-white cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaqIndex === fIdx ? (
                    <ChevronUp className="w-4 h-4 text-neutral-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                  )}
                </button>
                {openFaqIndex === fIdx && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-neutral-100 dark:border-neutral-800/60 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footnote Disclaimers */}
        <div className="mt-14 max-w-2xl mx-auto text-center space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
          <p>{PRICING_CONFIG.currencies[currency]?.taxNotice || PRICING_CONFIG.taxNotice}</p>
          <p>{PRICING_CONFIG.disclaimer}</p>
        </div>

      </div>
    </section>
  );
};
