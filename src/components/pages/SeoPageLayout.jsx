import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';
import { SUBPAGES } from '../../config/pages';
import { TryVsmBanner } from '../TryVsmBanner';

/**
 * Shared editorial layout for dedicated SEO guides, comparison pages, and tools.
 * Keeps breadcrumbs, sidebar navigation, FAQ accordion, and internal cross-links consistent.
 */
export const SeoPageLayout = ({
  page,
  eyebrow,
  h1,
  intro,
  toc = [],
  onOpenTrial,
  onOpenDemo,
  children,
}) => {
  const [openFaq, setOpenFaq] = useState(0);
  const relatedPages = SUBPAGES.filter((p) => p.path !== page.path);
  const faqs = page.faqs || [];

  return (
    <div className="bg-white dark:bg-[#0D0D0D] text-black dark:text-white transition-colors duration-200">
      {/* Header / Hero */}
      <section className="pt-10 pb-12 sm:pt-16 sm:pb-16 border-b border-neutral-200/70 dark:border-neutral-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-6">
            <a href="/" className="hover:text-black dark:hover:text-white transition-colors">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-black dark:text-white font-medium truncate">{page.breadcrumbLabel}</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-3">
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.08] text-black dark:text-white">
              {h1}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl">
              {intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenTrial({ mode: 'trial' })}
                className="px-6 py-3 rounded-full font-semibold text-sm shadow-sm bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>Start 7-day free trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenDemo({ mode: 'demo' })}
                className="px-6 py-3 rounded-full font-semibold text-sm border border-neutral-300 dark:border-neutral-700 text-black dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
              >
                Book a demo
              </button>
              <a
                href="/#pricing"
                className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white px-2 py-2 transition-colors"
              >
                View plans &amp; pricing →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="py-12 sm:py-16 border-b border-neutral-200/70 dark:border-neutral-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">
          <aside className="lg:sticky lg:top-24 self-start space-y-8">
            {toc.length > 0 && (
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                  On this page
                </div>
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-black dark:hover:text-white transition-colors block py-0.5">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80">
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                VSM Guides &amp; Tools
              </div>
              <nav aria-label="VSM resources" className="space-y-1.5 text-sm">
                {SUBPAGES.map((item) => {
                  const active = item.path === page.path;
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      aria-current={active ? 'page' : undefined}
                      className={`block py-1 transition-colors ${
                        active
                          ? 'font-semibold text-black dark:text-white'
                          : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {item.navLabel}
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          <article className="min-w-0 space-y-14">
            {children}

            {faqs.length > 0 && (
              <section id="page-faq" className="pt-4 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white mb-6">
                  Frequently asked questions
                </h2>
                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#F9F9FB] dark:bg-[#141414] overflow-hidden"
                      >
                        <h3>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            className="w-full py-4 px-5 text-left font-semibold text-sm sm:text-[15px] flex items-center justify-between gap-4 text-black dark:text-white cursor-pointer hover:bg-neutral-100/70 dark:hover:bg-neutral-800/50 transition-colors"
                          >
                            <span>{faq.q}</span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-neutral-500 shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                            )}
                          </button>
                        </h3>
                        {isOpen && (
                          <p className="px-5 pb-4 pt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-neutral-200/70 dark:border-neutral-800/60">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </article>
        </div>
      </section>

      {/* Related Resources */}
      <section className="py-12 sm:py-16 border-b border-neutral-200/70 dark:border-neutral-800/80 bg-[#F9F9FB] dark:bg-[#111111]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                Keep exploring
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
                More Value Stream Mapping resources from iVSM
              </h2>
            </div>
            <a href="/" className="text-sm font-semibold text-black dark:text-white hover:underline">
              Back to iVSM home →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedPages.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className="group rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    {item.navLabel}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-black dark:text-white group-hover:underline">
                    {item.breadcrumbLabel}
                  </h3>
                  <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.shortSummary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-black dark:text-white">
                  Read more <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <TryVsmBanner onOpenTrial={onOpenTrial} />
    </div>
  );
};

export default SeoPageLayout;
