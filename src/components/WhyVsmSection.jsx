import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Route, ScanSearch, Timer, Hourglass, ChartColumn, Users, Target, PackageMinus, ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { useTheme } from '../context/ThemeContext';

// three.js is heavy: load the scene only when the section gets close.
const FactoryScene = lazy(() => import('./whyvsm/FactoryScene'));

// Benefits of Value Stream Mapping as a Lean method (not of the iVSM product).
// Kept to well-established Lean principles: no invented percentages or results.
// The order is the order of the 3D story: each benefit is one "beat" of FactoryScene
// (keep it in step with BEAT there).
const BENEFITS = [
  {
    icon: ScanSearch,
    color: 'text-rose-600 dark:text-rose-400',
    title: 'Expose hidden waste',
    body: 'Waiting, overproduction, excess inventory, extra handling and rework become visible on the map.'
  },
  {
    icon: Timer,
    color: 'text-amber-600 dark:text-amber-400',
    title: 'Know your real lead time',
    body: 'Compare total lead time with value-add time and see how little of the journey actually adds value.'
  },
  {
    icon: Hourglass,
    color: 'text-purple-600 dark:text-purple-400',
    title: 'Find the bottleneck',
    body: 'Measure every step against takt time to see which one limits output and where the line is out of balance.'
  },
  {
    icon: Target,
    color: 'text-indigo-600 dark:text-indigo-400',
    title: 'A clear future state',
    body: 'The Current State Map leads to a Future State Map and a step-by-step roadmap to get there.'
  },
  {
    icon: PackageMinus,
    color: 'text-orange-600 dark:text-orange-400',
    title: 'Less inventory, faster delivery',
    body: 'Lower WIP frees up cash and floor space, and shorter lead times mean customers get orders sooner.'
  },
  {
    icon: Route,
    color: 'text-blue-600 dark:text-blue-400',
    title: 'See the whole flow',
    body: 'One picture of how material and information move from supplier to customer, not just one machine or department.'
  },
  {
    icon: Users,
    color: 'text-emerald-600 dark:text-emerald-400',
    title: 'One shared language',
    body: 'Management, engineers and the shop floor look at the same map and agree on what to fix.'
  },
  {
    icon: ChartColumn,
    color: 'text-cyan-600 dark:text-cyan-400',
    title: 'Decide with data',
    body: 'Cycle times, changeovers, uptime and inventory drive the improvement plan, not opinions.'
  }
];

// The 8 beats grouped into 4 acts for the text column.
const ACTS = [
  { n: '01', name: 'Find', beats: [0, 1, 2] },
  { n: '02', name: 'Improve', beats: [3, 4] },
  { n: '03', name: 'See', beats: [5, 6] },
  { n: '04', name: 'Decide', beats: [7] }
];

const LEGEND = [
  { label: 'Value-add', className: 'bg-emerald-500' },
  { label: 'Waste', className: 'bg-red-500' },
  { label: 'Bottleneck', className: 'bg-amber-500' },
  { label: 'Information flow', className: 'bg-blue-500' }
];

const NAV_HEIGHT = 60; // matches the sticky Navbar
const BEATS = BENEFITS.length;
const VH_PER_BEAT = 65; // page scroll per benefit while the scene is pinned

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

function useMedia(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

// Scroll position through the pinned block → beat (0–7). Each beat holds still for most of its
// scroll and moves to the next one in its last stretch.
function useBeatScroll(pinRef, enabled) {
  const beatRef = useRef(0);
  const [beat, setBeat] = useState(0);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = pinRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pinned = el.offsetHeight - (window.innerHeight - NAV_HEIGHT);
      const raw = clamp01((NAV_HEIGHT - rect.top) / pinned) * BEATS;
      const k = Math.min(BEATS - 1, Math.floor(raw));
      const b = Math.min(BEATS - 1, k + smooth(0.7, 1, raw - k));
      beatRef.current = b;
      setBeat(Math.round(b));
      if (rect.top < window.innerHeight * 2 && rect.bottom > -window.innerHeight) setNear(true);
      setInView(rect.bottom > 0 && rect.top < window.innerHeight);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pinRef, enabled]);

  return { beatRef, beat, near, inView };
}

function SectionHeader() {
  return (
    <ScrollReveal direction="up" duration={700}>
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-4">
          Value Stream Mapping
        </p>
        <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.12] text-black dark:text-white">
          Why map your value stream?
        </h2>
        <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal max-w-2xl mx-auto">
          Value Stream Mapping (VSM) is the foundational Lean manufacturing method for mapping material and information flow from supplier to customer, exposing hidden waste, and cutting lead time. Built on Faber Infinite&apos;s Lean transformation practice, iVSM turns manual workshops into live value stream mapping software.
        </p>
      </div>
    </ScrollReveal>
  );
}

// Phones, tablets and reduced motion: the plain card grid.
function BenefitGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
      {BENEFITS.map(({ icon: Icon, color, title, body }, idx) => (
        <ScrollReveal key={title} direction="up" delay={(idx % 4) * 80} duration={600} className="h-full">
          <div className="h-full rounded-2xl sm:rounded-3xl border border-neutral-200/90 dark:border-neutral-800/90 bg-[#F9F9FB] dark:bg-[#141414] p-6 sm:p-7 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700">
            <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#1C1C1C] border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-center mb-5">
              <Icon className={`w-[18px] h-[18px] ${color}`} />
            </div>
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-black dark:text-white mb-2">{title}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{body}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}

// Desktop: the text column for the pinned 3D story. One act shows at a time; the benefit the
// scene is on is highlighted, and clicking another benefit scrolls the story to it.
function ActText({ beat, onPick }) {
  const actIndex = ACTS.findIndex((a) => a.beats.includes(beat));
  return (
    <div className="relative h-[min(460px,calc(100vh-90px))]">
      {ACTS.map((act, ai) => {
        const on = ai === actIndex;
        return (
          <div
            key={act.n}
            aria-hidden={!on}
            className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              on ? 'opacity-100 translate-y-0' : `opacity-0 pointer-events-none ${ai < actIndex ? '-translate-y-6' : 'translate-y-6'}`
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-5">
              {act.n} · {act.name}
            </p>
            <div className="space-y-2">
              {act.beats.map((i) => {
                const { icon: Icon, color, title, body } = BENEFITS[i];
                const current = i === beat;
                return (
                  <button
                    key={title}
                    type="button"
                    tabIndex={on ? 0 : -1}
                    onClick={() => onPick(i)}
                    className={`group block w-full text-left rounded-2xl border px-5 py-4 transition-all duration-300 cursor-pointer ${
                      current
                        ? 'border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] opacity-100'
                        : 'border-transparent opacity-45 hover:opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-[18px] h-[18px] shrink-0 ${color}`} />
                      <h3 className="text-lg xl:text-xl font-bold tracking-tight text-black dark:text-white">{title}</h3>
                    </div>
                    <div
                      className={`grid transition-all duration-300 ${current ? 'grid-rows-[1fr] mt-2' : 'grid-rows-[0fr]'}`}
                    >
                      <p className="overflow-hidden pl-[30px] text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {body}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
      {/* Progress through the 8 benefits */}
      <div className="absolute bottom-0 left-0 flex items-center gap-1.5" aria-hidden="true">
        {BENEFITS.map((b, i) => (
          <span
            key={b.title}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === beat ? 'w-6 bg-black dark:bg-white' : i < beat ? 'w-3 bg-neutral-400 dark:bg-neutral-600' : 'w-3 bg-neutral-200 dark:bg-neutral-800'
            }`}
          />
        ))}
        <span className="ml-2 text-xs tabular-nums text-neutral-500">
          {beat + 1} / {BEATS}
        </span>
      </div>
    </div>
  );
}

function StoryPinned({ dark }) {
  const pinRef = useRef(null);
  const { beatRef, beat, near, inView } = useBeatScroll(pinRef, true);

  const goToBeat = (i) => {
    const el = pinRef.current;
    if (!el) return;
    const pinned = el.offsetHeight - (window.innerHeight - NAV_HEIGHT);
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    window.scrollTo({ top: top + ((i + 0.35) / BEATS) * pinned, behavior: 'smooth' });
  };

  return (
    <div ref={pinRef} className="relative" style={{ height: `calc(${BEATS * VH_PER_BEAT}vh + 100vh - ${NAV_HEIGHT}px)` }}>
      <div className="sticky flex items-center" style={{ top: NAV_HEIGHT, height: `calc(100vh - ${NAV_HEIGHT}px)` }}>
        <div className="max-w-7xl mx-auto w-full px-8 grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 xl:gap-14 items-center">
          <ActText beat={beat} onPick={goToBeat} />
          <div className="relative h-[min(620px,calc(100vh-140px))] rounded-3xl border border-neutral-200/90 dark:border-neutral-800/90 bg-[#F9F9FB] dark:bg-[#121212] overflow-hidden">
            {near && (
              <Suspense fallback={null}>
                <FactoryScene beatRef={beatRef} dark={dark} active={inView} />
              </Suspense>
            )}
            <div className="absolute left-4 bottom-4 flex flex-wrap gap-x-4 gap-y-1.5 pointer-events-none">
              {LEGEND.map((l) => (
                <span key={l.label} className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  <span className={`w-2 h-2 rounded-full ${l.className}`} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const WhyVsmSection = ({ onOpenTrial }) => {
  const { theme } = useTheme();
  const wide = useMedia('(min-width: 1024px)');
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)');
  const show3d = wide && !reducedMotion;

  return (
    <section
      id="why-vsm"
      className="py-20 md:py-32 bg-white dark:bg-[#0D0D0D] text-black dark:text-white transition-colors duration-200 border-b border-neutral-200/70 dark:border-neutral-800/80 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader />
        {!show3d && <BenefitGrid />}
      </div>

      {show3d && <StoryPinned dark={theme === 'dark'} />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={100} duration={600}>
          <div className="mt-14 sm:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-center">
            <p className="text-base sm:text-lg font-medium text-black dark:text-white">iVSM value stream mapping software by Faber Infinite makes it fast to do.</p>
            <button
              onClick={() => onOpenTrial?.()}
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-all cursor-pointer active:scale-98"
            >
              Map your value stream
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="/value-stream-mapping-guide/"
              className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors underline underline-offset-4"
            >
              Read the VSM guide
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
