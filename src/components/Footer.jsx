import { COMPANY_URL, APP_LOGIN_URL } from '../config/app';
import { SUBPAGES } from '../config/pages';
import React from 'react';
import { Globe } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { VsmLogo } from './VsmLogo';
import { POLICIES, policyHref } from '../config/legal';

export const Footer = ({ onOpenTrial, onOpenDemo, isHome = true }) => {
  const { theme } = useTheme();
  const homeHash = (id) => (isHome ? `#${id}` : `/#${id}`);

  const goToProductStep = (stepId) => (e) => {
    const onHomePage =
      document.getElementById('product-showcase') ||
      document.querySelector('section[aria-label="iVSM overview"]');
    if (onHomePage) {
      e.preventDefault();
      window.history.replaceState(null, '', `#${stepId}`);
      window.dispatchEvent(new CustomEvent('vsm:goto', { detail: stepId }));
    }
  };

  return (
    <footer className="bg-white dark:bg-[#0D0D0D] text-neutral-600 dark:text-neutral-400 text-sm transition-colors duration-200 pt-16 pb-12 select-none border-t border-neutral-100 dark:border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Logo on Left, Categorized Columns on Right */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 pb-16">
          
          {/* Left: Brand Logo (Auto switches Black <-> White) */}
          <div className="space-y-3">
            <a href="/" aria-label="iVSM home" className="inline-block group cursor-pointer">
              <VsmLogo size="lg" showText={true} />
            </a>
            <p className="text-xs text-neutral-500 max-w-xs leading-relaxed font-sans">
              Value Stream Mapping software by Faber Infinite. Go from Current State Map to Future State Map with automated Lean KPIs and AI insights.
            </p>
          </div>

          {/* Right: Clean Categorized Columns */}
          <nav aria-label="Footer navigation" className="w-full lg:w-auto grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12 text-left">
            
            {/* Column 1: Product */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">
                Product
              </span>
              <ul className="text-[13px] lg:space-y-2 [&_a]:inline-block [&_a]:py-1.5 lg:[&_a]:py-0 [&_button]:py-1.5 lg:[&_button]:py-0 [&_button]:text-left">
                <li><a href={homeHash('csm')} onClick={goToProductStep('csm')} className="hover:text-black dark:hover:text-white transition-colors">Current State Map</a></li>
                <li><a href={homeHash('smart-improve')} onClick={goToProductStep('smart-improve')} className="hover:text-black dark:hover:text-white transition-colors">Smart Improve (FSPlanner)</a></li>
                <li><a href={homeHash('fsm')} onClick={goToProductStep('fsm')} className="hover:text-black dark:hover:text-white transition-colors">Future State Map</a></li>
                <li><a href={homeHash('features')} onClick={goToProductStep('features')} className="hover:text-black dark:hover:text-white transition-colors">Features</a></li>
                <li><a href={homeHash('pricing')} className="hover:text-black dark:hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>

            {/* Column 2: Resources & Learn */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">
                Resources
              </span>
              <ul className="text-[13px] lg:space-y-2 [&_a]:inline-block [&_a]:py-1.5 lg:[&_a]:py-0 [&_button]:py-1.5 lg:[&_button]:py-0 [&_button]:text-left">
                {SUBPAGES.map((sp) => (
                  <li key={sp.path}><a href={sp.path} className="hover:text-black dark:hover:text-white transition-colors">{sp.navLabel}</a></li>
                ))}
                <li><a href={homeHash('why-vsm')} className="hover:text-black dark:hover:text-white transition-colors">Why Value Stream Mapping</a></li>
                <li><a href={homeHash('faq')} className="hover:text-black dark:hover:text-white transition-colors">Lean Practitioner FAQ</a></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">
                About <span className="normal-case">iVSM</span>
              </span>
              <ul className="text-[13px] lg:space-y-2 [&_a]:inline-block [&_a]:py-1.5 lg:[&_a]:py-0 [&_button]:py-1.5 lg:[&_button]:py-0 [&_button]:text-left">
                <li><a href={COMPANY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors">About Faber Infinite</a></li>
                <li><button type="button" onClick={() => onOpenTrial({ mode: 'demo' })} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">Contact Us</button></li>
                <li><button type="button" onClick={() => onOpenTrial({ mode: 'trial' })} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">Start Free Trial</button></li>
                <li><a href={APP_LOGIN_URL} className="hover:text-black dark:hover:text-white transition-colors">Login</a></li>
              </ul>
            </div>

            {/* Column 4: Legal & Policies */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">
                Terms &amp; Policies
              </span>
              <ul className="text-[13px] lg:space-y-2 [&_a]:inline-block [&_a]:py-1.5 lg:[&_a]:py-0 [&_button]:py-1.5 lg:[&_button]:py-0 [&_button]:text-left">
                {POLICIES.map((p) => (
                  <li key={p.slug}><a href={policyHref(p.slug)} className="hover:text-black dark:hover:text-white transition-colors">{p.title}</a></li>
                ))}
                <li><a href={homeHash('security')} className="hover:text-black dark:hover:text-white transition-colors">Security Governance</a></li>
              </ul>
            </div>

          </nav>

        </div>

        {/* Bottom Bar: Copyright on Left, Language on Right */}
        <div className="pt-8 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-neutral-500 dark:text-neutral-400">
          
          {/* Left: Copyright */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-center sm:text-left">
            <span>iVSM by Faber Infinite © 2026</span>
            <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">•</span>
            <span>All rights reserved.</span>
          </div>

          {/* Right: Language */}
          <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>English (United States)</span>
            </div>

        </div>

      </div>
    </footer>
  );
};
