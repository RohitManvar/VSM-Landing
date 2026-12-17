import { APP_LOGIN_URL } from '../config/app';
import { SUBPAGES } from '../config/pages';
import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon, Check, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { VsmLogo } from './VsmLogo';
import { LEAD_TIME_REDUCTION, MAP_STEP_SCREENS, VSM_EXAMPLE } from './story/vsmExample';

// `minimal`: only the logo (left) and Login + Try iVSM (right) — used during the intro.
const minimalHide = (minimal) => ({
  opacity: minimal ? 0 : 1,
  pointerEvents: minimal ? 'none' : undefined,
  transition: 'opacity 300ms ease'
});

// Hover previews for Current State Map / Smart Improve / Future State Map. Everything here is
// real: the screens and figures come from the GR-24 example built in the iVSM app, and the
// points are features the app ships. Each link scrolls to that step on the page.
const finding = VSM_EXAMPLE.recommendations[0];
const NAV_PREVIEWS = {
  csm: {
    title: 'Current State Map',
    dot: 'bg-cyan-500',
    link: 'text-cyan-600 dark:text-cyan-400',
    summary: 'See the line as it runs today.',
    points: [
      'Drawn automatically from your process data',
      'Standard Lean symbols and the timeline',
      'Takt, lead time and value-add time calculated'
    ],
    stats: [
      ['Lead time', `${VSM_EXAMPLE.leadTimeDays} days`],
      ['Value-add', `${VSM_EXAMPLE.valueAddSeconds} s`],
      ['Takt', `${VSM_EXAMPLE.taktSeconds} s`]
    ],
    screen: MAP_STEP_SCREENS.csm
  },
  'smart-improve': {
    title: 'Smart Improve',
    dot: 'bg-orange-500',
    link: 'text-orange-600 dark:text-orange-400',
    summary: 'Find what to fix first.',
    points: [
      'Every step checked against takt, breakdown and changeover',
      'AI reads your floor notes; client names stay private',
      'One click applies a finding to the future state'
    ],
    finding: `${finding.title}: ${finding.detail}`,
    screen: MAP_STEP_SCREENS.improve
  },
  fsm: {
    title: 'Future State Map',
    dot: 'bg-emerald-500',
    link: 'text-emerald-600 dark:text-emerald-400',
    summary: 'Design the leaner line.',
    points: [
      'Supermarkets, FIFO lanes and pull loops',
      'Kaizen points marked on the map',
      'The whole stream recalculated as you plan'
    ],
    stats: [
      ['Lead time', `${VSM_EXAMPLE.leadTimeDays} → ${VSM_EXAMPLE.fsmLeadTimeDays} days`],
      ['Reduction', `−${LEAD_TIME_REDUCTION}%`],
      ['Gear Hobbing', '31 → 26 s']
    ],
    screen: MAP_STEP_SCREENS.fsm
  }
};

function NavPreview({ id, onGo, homeHash }) {
  const p = NAV_PREVIEWS[id];
  return (
    <div className="w-[420px] rounded-2xl p-5 border border-neutral-200/90 dark:border-neutral-800/90 bg-white/95 dark:bg-[#181818]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.6)] text-left">
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${p.dot}`} />
        <div className="font-bold text-sm text-black dark:text-white">{p.title}</div>
      </div>
      <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">{p.summary}</p>

      <ul className="mt-3 space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
        {p.points.map((pt) => (
          <li key={pt} className="flex items-start gap-2">
            <Check className="w-3.5 h-3.5 mt-px text-neutral-400 shrink-0" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      {/* The real app screen, with no text laid over it */}
      <div className="mt-4 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121212]">
        <img
          src={p.screen.src}
          alt={p.screen.alt}
          width={p.screen.w}
          height={p.screen.h}
          loading="lazy"
          decoding="async"
          className="w-full h-32 object-cover object-left-top"
        />
      </div>
      <div className="mt-2 text-[10px] font-mono uppercase tracking-wider text-neutral-400">{VSM_EXAMPLE.context}</div>

      {p.stats && (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {p.stats.map(([label, value]) => (
            <div key={label} className="rounded-lg bg-neutral-50 dark:bg-[#121212] border border-neutral-200/70 dark:border-neutral-800/70 px-2.5 py-1.5">
              <div className="text-[10px] text-neutral-500">{label}</div>
              <div className="text-xs font-semibold text-black dark:text-white whitespace-nowrap">{value}</div>
            </div>
          ))}
        </div>
      )}
      {p.finding && (
        <div className="mt-2 whitespace-normal rounded-lg bg-neutral-50 dark:bg-[#121212] border border-neutral-200/70 dark:border-neutral-800/70 px-2.5 py-2 text-[11px] leading-snug text-neutral-700 dark:text-neutral-300">
          {p.finding}
        </div>
      )}

      <a
        href={homeHash(id)}
        onClick={onGo}
        className={`mt-3 flex items-center justify-between text-xs font-semibold ${p.link} hover:underline`}
      >
        <span>See it in the example</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}

// Features menu: each item is a feature that ships in the iVSM app (same set as the
// feature cards on the page, which these links scroll to).
const FEATURE_MENU = [
  'Auto-drawn CSM & FSM Maps',
  'Smart Improve (AI)',
  'Future State Planner',
  'Excel Data Import',
  'Process, Facility & Extended Maps',
  'PDF, SVG & Excel Exports',
  'Roles & Edit Locks',
  'Teams & Organizations'
];

export const Navbar = ({ onOpenTrial, onOpenDemo, onNavigatePricing, isHome = true, minimal = false }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownTimeoutRef = useRef(null);
  const homeHash = (id) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Jump to a product step (Map / Analyze / Improve) in the landing page's scroll story.
  // The href updates the address; the event makes a repeat click on the same item still scroll.
  const goToSection = (id) => () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (!isHome) return;
    window.dispatchEvent(new CustomEvent('vsm:goto', { detail: id }));
  };

  const handleMouseEnter = (name) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  return (
    <>
    <header className="sticky top-0 z-50 select-none bg-white/95 dark:bg-[#0D0D0D]/95 backdrop-blur-md border-b border-neutral-200/70 dark:border-neutral-800/80 transition-colors duration-200">
      
      {/* ChatGPT Standard Header Height: h-[56px] sm:h-[60px] */}
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-8 h-[56px] sm:h-[60px] relative flex items-center justify-between gap-2">
        
        {/* 1. LEFT: iVSM Logo and Wordmark (Auto switches Black <-> White) */}
        <div className="flex items-center shrink-0">
          <a
            href="/"
            aria-label="iVSM home"
            className="flex items-center gap-2.5 group cursor-pointer shrink-0 whitespace-nowrap"
          >
            <VsmLogo size="md" showText={true} />
          </a>
        </div>

        {/* 2. CENTER: Navigation Links (Current State Map, Smart Improve, Future State Map, Features, Learn, Pricing) */}
        <nav 
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-2 whitespace-nowrap text-[14px] font-normal text-neutral-600 dark:text-neutral-300 absolute left-1/2 -translate-x-1/2"
          style={minimalHide(minimal)}
          aria-hidden={minimal || undefined}
          onMouseLeave={handleMouseLeave}
        >
          {/* ------------------------------------------------------------- */}
          {/* ITEM 1: Current State Map (CURRENT STATE MAP) - INTERACTIVE HOVER PREVIEW   */}
          {/* ------------------------------------------------------------- */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('csm')}
            onMouseLeave={handleMouseLeave}
          >
            <a
              href={homeHash('csm')} onClick={goToSection('csm')}
              aria-haspopup="true"
              aria-expanded={activeDropdown === 'csm'}
              className={`transition-all duration-150 cursor-pointer block ${
                activeDropdown === 'csm' 
                  ? 'px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-medium' 
                  : 'px-2.5 py-1 hover:text-black dark:hover:text-white'
              }`}
            >
              Current State Map
            </a>

            {/* Current State Map Hover Dropdown Panel */}
            {activeDropdown === 'csm' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseEnter={() => handleMouseEnter('csm')}
                onMouseLeave={handleMouseLeave}
              >
                <NavPreview id="csm" onGo={goToSection('csm')} homeHash={homeHash} />
              </div>
            )}
          </div>

          {/* ------------------------------------------------------------- */}
          {/* ITEM 2: SMART IMPROVE (FSPLANNER) - INTERACTIVE HOVER PREVIEW */}
          {/* ------------------------------------------------------------- */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('smart-improve')}
            onMouseLeave={handleMouseLeave}
          >
            <a
              href={homeHash('smart-improve')} onClick={goToSection('smart-improve')}
              className={`transition-all duration-150 cursor-pointer block ${
                activeDropdown === 'smart-improve' 
                  ? 'px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-medium' 
                  : 'px-2.5 py-1 hover:text-black dark:hover:text-white'
              }`}
            >
              Smart Improve
            </a>

            {/* Smart Improve Hover Dropdown Panel */}
            {activeDropdown === 'smart-improve' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseEnter={() => handleMouseEnter('smart-improve')}
                onMouseLeave={handleMouseLeave}
              >
                <NavPreview id="smart-improve" onGo={goToSection('smart-improve')} homeHash={homeHash} />
              </div>
            )}
          </div>

          {/* ------------------------------------------------------------- */}
          {/* ITEM 3: Future State Map (FUTURE STATE MAP) - INTERACTIVE HOVER PREVIEW    */}
          {/* ------------------------------------------------------------- */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('fsm')}
            onMouseLeave={handleMouseLeave}
          >
            <a
              href={homeHash('fsm')} onClick={goToSection('fsm')}
              className={`transition-all duration-150 cursor-pointer block ${
                activeDropdown === 'fsm' 
                  ? 'px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-medium' 
                  : 'px-2.5 py-1 hover:text-black dark:hover:text-white'
              }`}
            >
              Future State Map
            </a>

            {/* Future State Map Hover Dropdown Panel */}
            {activeDropdown === 'fsm' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseEnter={() => handleMouseEnter('fsm')}
                onMouseLeave={handleMouseLeave}
              >
                <NavPreview id="fsm" onGo={goToSection('fsm')} homeHash={homeHash} />
              </div>
            )}
          </div>

          {/* ------------------------------------------------------------- */}
          {/* ITEM 4: FEATURES - 2-COLUMN FROSTED-GLASS DROPDOWN            */}
          {/* ------------------------------------------------------------- */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('features')}
            onMouseLeave={handleMouseLeave}
          >
            <a
              href={homeHash('features')}
              onClick={goToSection('features')}
              className={`transition-all duration-150 cursor-pointer block ${
                activeDropdown === 'features' 
                  ? 'px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-medium' 
                  : 'px-2.5 py-1 hover:text-black dark:hover:text-white'
              }`}
            >
              Features
            </a>

            {activeDropdown === 'features' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseEnter={() => handleMouseEnter('features')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-[500px] rounded-2xl p-5 border border-neutral-200/90 dark:border-neutral-800/90 bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.6)] relative text-left">
                  
                  {/* Subtle Center Vertical Divider Line */}
                  <div className="absolute top-5 bottom-5 left-1/2 w-px bg-neutral-200/70 dark:border-neutral-800/70 -translate-x-1/2" />

                  <div className="grid grid-cols-2 gap-x-5 text-[13px] font-sans">
                    {[FEATURE_MENU.slice(0, 4), FEATURE_MENU.slice(4)].map((column, c) => (
                      <div key={c} className="space-y-1">
                        {column.map((label) => (
                          <a
                            key={label}
                            href={homeHash('features')}
                            onClick={goToSection('features')}
                            className="block whitespace-nowrap px-2.5 py-1.5 rounded-lg text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/80 transition-colors"
                          >
                            {label}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* ------------------------------------------------------------- */}
          {/* ITEM 5: LEARN - SLEEK 1-COLUMN DROPDOWN                       */}
          {/* ------------------------------------------------------------- */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter('learn')}
            onMouseLeave={handleMouseLeave}
          >
            <a
              href={homeHash('why-vsm')}
              aria-haspopup="true"
              aria-expanded={activeDropdown === 'learn'}
              className={`transition-all duration-150 cursor-pointer block ${
                activeDropdown === 'learn' 
                  ? 'px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white font-medium' 
                  : 'px-2.5 py-1 hover:text-black dark:hover:text-white'
              }`}
            >
              Learn
            </a>

            {activeDropdown === 'learn' && (
              <div 
                className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseEnter={() => handleMouseEnter('learn')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-[260px] rounded-2xl p-2.5 border border-neutral-200/90 dark:border-neutral-800/90 bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.6)] text-left">
                  <div className="space-y-0.5 text-[13px] font-sans">
                    <a 
                      href={homeHash('why-vsm')} 
                      onClick={() => setActiveDropdown(null)}
                      className="block px-3 py-1.5 rounded-lg text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/80 transition-colors"
                    >
                      Why Value Stream Mapping
                    </a>
                    {SUBPAGES.map((sp) => (
                      <a
                        key={sp.path}
                        href={sp.path}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-1.5 rounded-lg text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/80 transition-colors"
                      >
                        {sp.breadcrumbLabel}
                      </a>
                    ))}
                    <a 
                      href={homeHash('security')} 
                      onClick={() => setActiveDropdown(null)}
                      className="block px-3 py-1.5 rounded-lg text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/80 transition-colors"
                    >
                      Security &amp; Data Control
                    </a>
                    <a 
                      href={homeHash('faq')} 
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/80 transition-colors group"
                    >
                      <span>Lean Practitioner FAQ</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ------------------------------------------------------------- */}
          {/* ITEM 6: PRICING - DIRECT LINK                                 */}
          {/* ------------------------------------------------------------- */}
          <a 
            href={homeHash('pricing')} 
            onClick={(e) => {
              if (!isHome) return;
              if (onNavigatePricing) {
                e.preventDefault();
                onNavigatePricing();
              }
            }}
            className="hover:text-black dark:hover:text-white transition-colors px-2.5 py-1 cursor-pointer"
          >
            Pricing
          </a>
        </nav>

        {/* 3. RIGHT: Login + Try iVSM (Primary Black Pill Button) + Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          
          {/* Theme Mode Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme mode"
            title={theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
            style={minimalHide(minimal)}
            tabIndex={minimal ? -1 : undefined}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-neutral-700" />
            )}
          </button>

          {/* Login Text Link */}
          <a
            href={APP_LOGIN_URL}
            className="hidden sm:inline-block px-3 py-1.5 text-[13px] font-medium text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Login
          </a>

          {/* Try iVSM (Primary Black Pill Button) */}
          <button
            type="button"
            onClick={() => onOpenTrial({ mode: 'trial' })}
            className="h-[34px] sm:h-[36px] px-3.5 sm:px-5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-150 cursor-pointer shadow-xs active:scale-98 flex items-center justify-center bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 whitespace-nowrap shrink-0"
          >
            Try iVSM
          </button>

          {/* Mobile Menu Icon */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden relative w-8 h-8 flex items-center justify-center rounded-md text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white shrink-0 cursor-pointer"
            style={minimalHide(minimal)}
            tabIndex={minimal ? -1 : undefined}
          >
            <Menu
              className={`w-5 h-5 absolute transition-all duration-200 ${
                mobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
              }`}
            />
            <X
              className={`w-5 h-5 absolute transition-all duration-200 ${
                mobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
              }`}
            />
          </button>
        </div>

      </div>
    </header>

      {/* Mobile & Tablet Backdrop */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
        className={`xl:hidden fixed inset-0 top-[56px] sm:top-[60px] z-40 bg-black/30 dark:bg-black/55 backdrop-blur-xs transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Animated Mobile & Tablet Sidebar */}
      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        className={`xl:hidden fixed top-[56px] sm:top-[60px] right-0 bottom-0 z-50 w-[min(320px,85vw)] bg-white/95 dark:bg-[#121212]/95 backdrop-blur-2xl border-l border-neutral-200 dark:border-neutral-800 px-6 py-6 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? 'translate-x-0 pointer-events-auto shadow-2xl' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div className="space-y-1 text-[15px] font-sans text-neutral-800 dark:text-neutral-200">
          {[
            { href: homeHash('csm'), label: 'Current State Map', onClick: goToSection('csm') },
            { href: homeHash('smart-improve'), label: 'Smart Improve (FSPlanner)', onClick: goToSection('smart-improve') },
            { href: homeHash('fsm'), label: 'Future State Map', onClick: goToSection('fsm') },
            { href: homeHash('features'), label: 'Features', onClick: goToSection('features') },
            { href: homeHash('why-vsm'), label: 'Why VSM', onClick: () => setMobileMenuOpen(false) },
            ...SUBPAGES.map((sp) => ({
              href: sp.path,
              label: sp.navLabel,
              onClick: () => setMobileMenuOpen(false),
            })),
            {
              href: homeHash('pricing'),
              label: 'Pricing',
              onClick: (e) => {
                setMobileMenuOpen(false);
                if (!isHome) return;
                if (onNavigatePricing) {
                  e.preventDefault();
                  onNavigatePricing();
                }
              }
            }
          ].map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={item.onClick}
              tabIndex={mobileMenuOpen ? 0 : -1}
              style={{ transitionDelay: mobileMenuOpen ? `${idx * 35}ms` : '0ms' }}
              className={`block py-2.5 px-2 -mx-2 rounded-lg hover:bg-neutral-100/80 dark:hover:bg-neutral-800/70 hover:text-black dark:hover:text-white transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div
          style={{ transitionDelay: mobileMenuOpen ? '210ms' : '0ms' }}
          className={`pt-4 mt-6 border-t border-neutral-100 dark:border-neutral-800 flex items-center gap-3 transition-all duration-300 ${
            mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <a
            href={APP_LOGIN_URL}
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="px-4 h-[40px] rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold flex items-center whitespace-nowrap hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
          >
            Login
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTrial({ mode: 'trial' });
            }}
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="flex-1 h-[40px] rounded-full text-center text-xs font-semibold bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 flex items-center justify-center whitespace-nowrap cursor-pointer transition-colors"
          >
            Try iVSM
          </button>
        </div>
      </aside>
    </>
  );
};
