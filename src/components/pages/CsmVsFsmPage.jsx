import React from 'react';
import { SeoPageLayout } from './SeoPageLayout';
import { LEAD_TIME_REDUCTION, MAP_STEP_SCREENS, VSM_EXAMPLE } from '../story/vsmExample';

const DIFF_ROWS = [
  {
    dimension: 'Primary purpose',
    csm: 'Capture baseline production reality—warts, queues, and bottlenecks included.',
    fsm: 'Design the target flow aligned to customer takt time with minimal WIP waste.',
  },
  {
    dimension: 'Material control',
    csm: 'Often push-scheduled per department, building inventory between stations.',
    fsm: 'Continuous flow cells, FIFO lanes, and pull supermarkets linked to a pacemaker.',
  },
  {
    dimension: 'Timeline & lead time',
    csm: 'Reveals how much total lead time is non-value-added waiting vs. processing.',
    fsm: 'Models projected lead time, WIP days, and PCE % once Kaizen actions land.',
  },
  {
    dimension: 'Decision focus',
    csm: 'Identify over-takt bottlenecks, high changeover batches, and downtime losses.',
    fsm: 'Quantify impact and prioritize Kaizen bursts in an actionable rollout sequence.',
  },
];

export const CsmVsFsmPage = ({ page, onOpenTrial, onOpenDemo }) => {
  const toc = [
    { id: 'csm-vs-fsm', label: 'CSM vs. FSM comparison' },
    { id: 'before-after', label: 'Real GR-24 gear line walkthrough' },
    { id: 'smart-improve-bridge', label: 'Connecting CSM to FSM with AI' },
    { id: 'page-faq', label: 'Frequently asked questions' },
  ];

  return (
    <SeoPageLayout
      page={page}
      eyebrow="Current State Map vs. Future State Map"
      h1="Current State Map vs. Future State Map in Value Stream Mapping"
      intro="Every effective Value Stream Mapping transformation pairs an honest Current State Map (CSM) with a data-backed Future State Map (FSM). Here is how they differ—and how iVSM bridges them using a real transmission gear manufacturing line."
      toc={toc}
      onOpenTrial={onOpenTrial}
      onOpenDemo={onOpenDemo}
    >
      <section id="csm-vs-fsm" className="scroll-mt-24 space-y-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Current State Map vs. Future State Map at a glance
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#FBFBFC] dark:bg-[#141414]">
          <table className="w-full min-w-[600px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-[#1A1A1A]">
                <th className="py-3.5 px-4 font-semibold">Dimension</th>
                <th className="py-3.5 px-4 font-semibold text-cyan-600 dark:text-cyan-400">Current State Map (CSM)</th>
                <th className="py-3.5 px-4 font-semibold text-emerald-600 dark:text-emerald-400">Future State Map (FSM)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-neutral-700 dark:text-neutral-300">
              {DIFF_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <th scope="row" className="py-3.5 px-4 font-semibold text-black dark:text-white">
                    {row.dimension}
                  </th>
                  <td className="py-3.5 px-4">{row.csm}</td>
                  <td className="py-3.5 px-4">{row.fsm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="before-after" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Worked example: {VSM_EXAMPLE.line}
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Below is an actual sample value stream mapped inside iVSM across 2 shifts, 24 working days/month, and 45,000 units/month demand (Takt Time = {VSM_EXAMPLE.taktSeconds} s):
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-5">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500">Current Lead Time</div>
            <div className="mt-1 text-3xl font-extrabold text-black dark:text-white">{VSM_EXAMPLE.leadTimeDays} days</div>
            <div className="mt-1 text-xs text-neutral-500">Value-add: {VSM_EXAMPLE.valueAddSeconds} s</div>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-5">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500">Future Lead Time</div>
            <div className="mt-1 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {VSM_EXAMPLE.fsmLeadTimeDays} days
            </div>
            <div className="mt-1 text-xs text-neutral-500">Value-add: {VSM_EXAMPLE.fsmValueAddSeconds} s</div>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-5">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500">Lead Time Reduction</div>
            <div className="mt-1 text-3xl font-extrabold text-black dark:text-white">−{LEAD_TIME_REDUCTION}%</div>
            <div className="mt-1 text-xs text-neutral-500">Gear Hobbing: 31 s → 26 s</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] overflow-hidden">
            <img
              src={MAP_STEP_SCREENS.csm.src}
              alt={MAP_STEP_SCREENS.csm.alt}
              width={MAP_STEP_SCREENS.csm.w}
              height={MAP_STEP_SCREENS.csm.h}
              loading="lazy"
              decoding="async"
              className="w-full h-56 object-cover object-top bg-[#F8F9FB]"
            />
            <figcaption className="p-5">
              <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">Before: Current State Map (16.5 days)</div>
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                Gear Hobbing runs at 31 s against a 28.2 s takt time with 18% breakdown losses, creating 1.5 days of waiting stock ahead of the station.
              </p>
            </figcaption>
          </figure>

          <figure className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] overflow-hidden">
            <img
              src={MAP_STEP_SCREENS.fsm.src}
              alt={MAP_STEP_SCREENS.fsm.alt}
              width={MAP_STEP_SCREENS.fsm.w}
              height={MAP_STEP_SCREENS.fsm.h}
              loading="lazy"
              decoding="async"
              className="w-full h-56 object-cover object-top bg-[#F8F9FB]"
            />
            <figcaption className="p-5">
              <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">After: Future State Map (10.3 days)</div>
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                Balancing Gear Hobbing to 26 s, eliminating push queues with FIFO lanes, and placing a pull supermarket reduces lead time by 38%.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="smart-improve-bridge" className="scroll-mt-24 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-6 sm:p-8 space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400">
          Smart Improve &amp; Future State Planner
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-black dark:text-white">
          Move from Current State to Future State in one click
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Inside iVSM’s Future State Planner, deterministic rules check every station against takt time, breakdown losses, balance loss, and scrap yield while AI interprets your floor notes. Findings are ranked by impact so you can apply fixes straight into your Future State Map and watch lead time recalculate live.
        </p>
        <img
          src={MAP_STEP_SCREENS.improve.src}
          alt={MAP_STEP_SCREENS.improve.alt}
          width={MAP_STEP_SCREENS.improve.w}
          height={MAP_STEP_SCREENS.improve.h}
          loading="lazy"
          decoding="async"
          className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#F8F9FB]"
        />
      </section>
    </SeoPageLayout>
  );
};

export default CsmVsFsmPage;
