import React from 'react';
import { SeoPageLayout } from './SeoPageLayout';

const STEPS = [
  {
    n: '01',
    title: 'Select a target product family',
    body: 'Group products that pass through similar processing equipment and downstream steps so your map captures a coherent flow rather than trying to draw an entire multi-product plant at once.',
  },
  {
    n: '02',
    title: 'Walk the shop floor & collect real data',
    body: 'Measure actual Cycle Time (C/T), Changeover Time (C/O), uptime/OEE, scrap or rework rates, batch sizes, operator counts, shift schedules, and physical WIP inventory between every step.',
  },
  {
    n: '03',
    title: 'Build the Current State Map (CSM)',
    body: 'Map material flow from supplier to customer along the bottom, information and scheduling signals (MRP, EDI, daily schedules) along the top, and compute Total Production Lead Time vs. Value-Added Time on the timeline ladder.',
  },
  {
    n: '04',
    title: 'Compare cycle times against Takt Time',
    body: 'Calculate Takt Time (available working time divided by customer demand). Any process whose cycle time exceeds takt—or suffers frequent breakdowns—becomes your priority bottleneck.',
  },
  {
    n: '05',
    title: 'Design the Future State Map (FSM)',
    body: 'Eliminate push overproduction by linking continuous flow cells where possible, introducing FIFO lanes and pull supermarkets where batching is unavoidable, and marking Kaizen bursts on target stations.',
  },
  {
    n: '06',
    title: 'Execute the Kaizen transformation roadmap',
    body: 'Assign owners and timelines to every Kaizen burst, track lead-time and WIP reductions, and re-baseline the map digitally as improvements take hold on the floor.',
  },
];

const METRICS = [
  {
    term: 'Takt Time',
    formula: 'Net Available Time ÷ Customer Demand',
    meaning: 'The maximum pace at which the line must finish one unit to keep up with customer orders.',
  },
  {
    term: 'Cycle Time (C/T)',
    formula: 'Measured time per unit at a station',
    meaning: 'How fast a single operation completes one part; comparing C/T to Takt immediately reveals over-takt bottlenecks.',
  },
  {
    term: 'Production Lead Time (PLT)',
    formula: 'Total WIP Waiting Days + Value-Added Time',
    meaning: 'How long one part takes to travel end-to-end from raw material arrival to finished shipment.',
  },
  {
    term: 'Process Cycle Efficiency (PCE)',
    formula: '(Value-Added Time ÷ Total Lead Time) × 100',
    meaning: 'Percentage of total lead time actually spent transforming the product rather than sitting in queues.',
  },
  {
    term: 'Changeover Time (C/O)',
    formula: 'Last good part A → First good part B',
    meaning: 'Setup loss between product runs; large changeovers force bigger batches and excess WIP.',
  },
  {
    term: 'OEE & Uptime',
    formula: 'Availability × Performance × Quality',
    meaning: 'Shows how much effective machine capacity is eroded by breakdowns, slow cycles, and rework.',
  },
];

export const VsmGuidePage = ({ page, onOpenTrial, onOpenDemo }) => {
  const toc = [
    { id: 'definition', label: 'What is Value Stream Mapping?' },
    { id: 'flows', label: 'Material vs. information flow' },
    { id: 'steps', label: '6 steps to create a VSM' },
    { id: 'metrics', label: 'Essential Lean VSM metrics' },
    { id: 'vsm-4-0', label: 'Value Stream Mapping 4.0' },
    { id: 'page-faq', label: 'Frequently asked questions' },
  ];

  return (
    <SeoPageLayout
      page={page}
      eyebrow="Value Stream Mapping Guide · By Faber Infinite & iVSM"
      h1="What Is Value Stream Mapping (VSM)? A Practical Manufacturing Guide"
      intro="Value Stream Mapping (VSM) is a foundational Lean manufacturing method for visualizing every step required to move a product from supplier to customer. Use this guide to understand how VSM works, which metrics matter, and how to turn static maps into live digital improvement plans."
      toc={toc}
      onOpenTrial={onOpenTrial}
      onOpenDemo={onOpenDemo}
    >
      <section id="definition" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          What is Value Stream Mapping?
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          A <strong>value stream</strong> includes every action—both value-adding and non-value-adding—required to bring a product from raw materials into the hands of the customer. <strong>Value Stream Mapping (VSM)</strong> puts that entire end-to-end journey onto one structured diagram so plant leaders, industrial engineers, and shop-floor operators share a single factual picture of how work really runs.
        </p>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Instead of optimizing individual machines in isolation (which often creates giant piles of Work-in-Progress inventory downstream), Value Stream Mapping exposes where material waits, where bottlenecks constrain output, and where lead time can be compressed without unnecessary capital spend.
        </p>
      </section>

      <section id="flows" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          The two connected flows in every Value Stream Map
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-6">
            <h3 className="text-lg font-bold text-black dark:text-white">1. Physical Material Flow</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Drawn across the lower half of the map from left to right: suppliers, incoming transport, processing workstations with data boxes, inventory triangles (WIP buffers), push arrows vs. pull supermarkets/FIFO lanes, and finished-goods shipping to customers.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-6">
            <h3 className="text-lg font-bold text-black dark:text-white">2. Information &amp; Control Flow</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Drawn across the upper half from right to left: customer forecasts, daily orders, MRP/ERP production control, electronic EDI signals, manual schedules, and kanban pull cards that tell each station what and when to build.
            </p>
          </div>
        </div>
      </section>

      <section id="steps" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          6 steps to create a Value Stream Map
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#F9F9FB] dark:bg-[#141414] p-5"
            >
              <span className="text-xs font-mono font-bold text-neutral-400 dark:text-neutral-500">{s.n}</span>
              <h3 className="mt-1 text-base font-bold text-black dark:text-white">{s.title}</h3>
              <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="metrics" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
            Essential Value Stream Mapping metrics &amp; formulas
          </h2>
          <a href="/takt-time-calculator/" className="text-sm font-semibold text-black dark:text-white hover:underline">
            Try the interactive Takt &amp; PCE calculator →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {METRICS.map((m) => (
            <div
              key={m.term}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414] p-5"
            >
              <h3 className="text-base font-bold text-black dark:text-white">{m.term}</h3>
              <div className="mt-1.5 text-xs font-mono text-neutral-500 dark:text-neutral-400">{m.formula}</div>
              <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {m.meaning}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="vsm-4-0" className="scroll-mt-24 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-6 sm:p-8 space-y-3">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
          From Whiteboard to Digital VSM 4.0
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-black dark:text-white">
          Automating Value Stream Mapping with iVSM by Faber Infinite
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Faber Infinite introduced Value Stream Mapping 4.0 to connect classical Lean mapping with modern digital manufacturing workflows. With <strong>iVSM</strong>, teams no longer spend days redrawing Visio shapes—you enter or import process data once and immediately analyze Current State Maps, Future State Planner recommendations, and Future State scenarios in one platform.
        </p>
        <div className="pt-2 flex flex-wrap gap-5 text-sm font-semibold">
          <a href="/value-stream-mapping-software/" className="text-black dark:text-white hover:underline">
            Explore iVSM VSM software →
          </a>
          <a href="/current-state-vs-future-state-map/" className="text-black dark:text-white hover:underline">
            Compare Current vs. Future State Maps →
          </a>
        </div>
      </section>
    </SeoPageLayout>
  );
};

export default VsmGuidePage;
