import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { PlansPricingBanner } from './components/PlansPricingBanner';
import { WhyVsmSection } from './components/WhyVsmSection';
import { SecuritySection } from './components/SecuritySection';
import { MadeForSection } from './components/MadeForSection';
import { PricingSection } from './components/PricingSection';
import { TryVsmBanner } from './components/TryVsmBanner';
import { Footer } from './components/Footer';
import { ScrollStory } from './components/story/ScrollStory';
import { MobileStory } from './components/story/MobileStory';
import { STORIES } from './components/story/storyContent';
import { LeadModal } from './components/LeadModal';
import { LegalPage } from './components/LegalPage';
import { VsmSoftwarePage } from './components/pages/VsmSoftwarePage';
import { VsmGuidePage } from './components/pages/VsmGuidePage';
import { CsmVsFsmPage } from './components/pages/CsmVsFsmPage';
import { TaktCalculatorPage } from './components/pages/TaktCalculatorPage';
import { FaberVsmPage } from './components/pages/FaberVsmPage';
import { goToSignup, goToPlanCheckout } from './config/app';
import { findPolicy } from './config/legal';
import { findPageByPath } from './config/pages';

const SUBPAGE_COMPONENTS = {
  '/value-stream-mapping-software/': VsmSoftwarePage,
  '/value-stream-mapping-guide/': VsmGuidePage,
  '/current-state-vs-future-state-map/': CsmVsFsmPage,
  '/takt-time-calculator/': TaktCalculatorPage,
  '/faber-infinite-value-stream-mapping/': FaberVsmPage,
};

// Policy pages live at hash routes like #/terms so they work on any static host
// without server rewrites. Plain anchors (#pricing) still mean "home page, scroll here".
function useHash() {
  const [hash, setHash] = useState(() => (typeof window !== 'undefined' ? window.location.hash : ''));
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

function useMobileLayout() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches
  );
  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)');
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return mobile;
}

export function App({ ssr = false, ssrPath = '/' }) {
  const hash = useHash();
  const mobileLayout = useMobileLayout();
  const currentPath = ssr ? ssrPath : (typeof window !== 'undefined' ? window.location.pathname : '/');
  const activePage = findPageByPath(currentPath);
  const SubpageComponent = activePage ? SUBPAGE_COMPONENTS[activePage.path] : null;
  const isHome = !SubpageComponent;

  const policy = hash.startsWith('#/') ? findPolicy(hash.slice(2)) : null;
  // The About page (brand story) lives at a hash route, like the policy pages. It is hidden
  // for now: no links point to it and #/about shows the home page. Flip this to bring it back.
  const ABOUT_ENABLED = false;
  const isAbout = ABOUT_ENABLED && hash === '#/about';

  // Opening a policy or the About page starts at the top; returning home to an anchor
  // scrolls to it once the home sections have rendered again.
  useEffect(() => {
    if (policy || isAbout) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const id = hash.replace(/^#\/?/, '');
    if (!id) return;
    // 'instant': the page-wide smooth scrolling gets interrupted while the home
    // sections are still mounting, leaving the page stuck near the top.
    // #csm / #smart-improve / #fsm / #features are steps of the desktop scroll story (it scrolls
    // to them itself); on phones, where that story isn't shown, they go to the showcase/features.
    const PRODUCT_STEPS = ['csm', 'smart-improve', 'fsm', 'features'];
    const raf = requestAnimationFrame(() => {
      if (PRODUCT_STEPS.includes(id)) {
        if (mobileLayout || !document.querySelector('section[aria-label="iVSM overview"]')) {
          const targetId = id === 'features' ? 'features' : 'product-showcase';
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant' });
        }
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(raf);
  }, [hash, policy, isAbout, mobileLayout]);

  // True while the scroll story's intro statement is on screen (desktop only).
  const [introActive, setIntroActive] = useState(true);
  const [modalState, setModalState] = useState({
    isOpen: false,
    initialData: { mode: 'trial', plan: 'Trial' }
  });

  // Trial buttons go to the app's self-serve sign-up; paid plan buttons go there
  // too but carry the plan, so the app opens the Razorpay checkout after sign-in.
  // Demo and sales requests (Enterprise, and plans marked contactSales) open the contact modal.
  const handleOpenTrial = (data = {}) => {
    if (data.mode === 'demo') {
      handleOpenDemo(data);
      return;
    }
    if (data.mode === 'buy') {
      goToPlanCheckout(data.planId, data.cycle);
      return;
    }
    goToSignup();
  };

  const handleOpenDemo = (data = {}) => {
    setModalState({
      isOpen: true,
      initialData: { mode: 'demo', plan: data.plan || null }
    });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const scrollToPricing = () => {
    if (!isHome) {
      window.location.href = '/#pricing';
      return;
    }
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = 'pricing'; // on a policy page: go home, then scroll
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0D0D0D] text-black dark:text-white font-sans selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black relative antialiased transition-colors duration-200">
      
      {/* 1. Global Navigation Bar (Sticky, Adaptive Black/White Logo, Interactive Hover Dropdowns) */}
      <Navbar 
        onOpenTrial={handleOpenTrial} 
        onOpenDemo={handleOpenDemo}
        onNavigatePricing={scrollToPricing}
        isHome={isHome}
        minimal={isHome && !mobileLayout && !policy && !isAbout && introActive}
      />

      <main className="flex-1">
        {policy ? (
          <LegalPage policy={policy} />
        ) : SubpageComponent ? (
          <SubpageComponent
            page={activePage}
            onOpenTrial={handleOpenTrial}
            onOpenDemo={handleOpenDemo}
          />
        ) : isAbout ? (
          /* About: the brand story — what the logo means, and who builds iVSM */
          <ScrollStory key="about" story={STORIES.about} onOpenTrial={handleOpenTrial} />
        ) : (
        <>
        {/* 2. 3D scroll story: glass intro → hero → CSM / Improve / FSM → feature cards */}
        {ssr ? (
          <MobileStory ssr onOpenTrial={handleOpenTrial} />
        ) : mobileLayout ? (
          <MobileStory key="landing-mobile" onOpenTrial={handleOpenTrial} />
        ) : (
          <ScrollStory key="landing" story={STORIES.landing} onOpenTrial={handleOpenTrial} onIntroChange={setIntroActive} />
        )}

        {/* 3. Why Value Stream Mapping: benefits of the Lean method itself (#why-vsm anchor) */}
        <WhyVsmSection onOpenTrial={handleOpenTrial} />

        {/* 4. Rounded Banner Card: "Plans and pricing" (with "Learn more >" linking to #pricing) */}
        <PlansPricingBanner 
          onOpenTrial={handleOpenTrial} 
        />

        {/* 5. Security & Trust: "Designed to keep you safe" (2 side-by-side cards + verified capabilities) */}
        <SecuritySection 
          onOpenTrial={handleOpenTrial} 
        />

        {/* 6. Who it's for: "Made for the people who improve flow" (audiences + real screens) */}
        <MadeForSection />

        {/* 7. Comprehensive Plans & Pricing Table (#pricing anchor is on its <section>) */}
        <PricingSection
          onOpenTrial={handleOpenTrial}
        />

        {/* 8. Pre-Footer Banner Card: Footnote + "Try iVSM today"  */}
        <TryVsmBanner
          onOpenTrial={handleOpenTrial}
        />
        </>
        )}
      </main>

      {/* 9. Minimalist Global Footer (Adaptive Black/White Logo, Categorized Columns, Language) */}
      <Footer 
        onOpenTrial={handleOpenTrial} 
        onOpenDemo={handleOpenDemo}
        isHome={isHome}
      />

      {/* 10. Interactive Conversion Modal */}
      <LeadModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        initialData={modalState.initialData}
      />
    </div>
  );
}

export default App;
