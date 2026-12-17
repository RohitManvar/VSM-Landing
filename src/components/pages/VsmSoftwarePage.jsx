import React from 'react';
import { Check, FileText, Layers, Sparkles, Table2, Users, Workflow } from 'lucide-react';
import { SeoPageLayout } from './SeoPageLayout';
import { MAP_STEP_SCREENS, VSM_EXAMPLE } from '../story/vsmExample';
import { COMPANY_URL } from '../../config/app';

const COMPARISON_ROWS = [
  {
    capability: 'Map drawing',
    paper: 'Hand-drawn on whiteboard; wiped or photographed',
    generic: 'Manual box & arrow dragging in Visio or PowerPoint',
    ivsm: 'Auto-drawn Current & Future State Maps from process step data',
  },
  {
    capability: 'Lean KPI math',
    paper: 'Manual calculator work after the workshop',
    generic: 'Separate Excel formulas prone to broken links',
    ivsm: 'Live Takt Time, Lead Time, WIP days, Value-Added Time & PCE %',
  },
  {
    capability: 'Bottleneck detection',
    paper: 'Visual guesswork during Gemba review',
    generic: 'None built in',
    ivsm: 'Smart Improve checks every station against takt + AI floor-note analysis',
  },
  {
    capability: 'Future State modeling',
    paper: 'Redraw the entire board from scratch',
    generic: 'Copy-paste slides and adjust numbers manually',
    ivsm: 'Apply findings in one click with FIFO lanes, supermarkets & Kaizen bursts',
  },
  {
    capability: 'Exports & collaboration',
    paper: 'Phone photo of a whiteboard',
    generic: 'Static files emailed around in versions',
    ivsm: 'Multi-page PDF, vector SVG, Excel summaries & RBAC team workspaces',
  },
];

const CAPABILITIES = [
  {
    icon: Table2,
    title: 'Process Builder & Excel Import',
    body: 'Import routing steps with cycle time, changeover, OEE, rework, rejection, and inventory buffers directly from Excel, or edit on the canvas.',
  },
  {
    icon: Workflow,
    title: 'Auto-Drawn Current State Maps',
    body: 'Enter shifts, demand, and station metrics once to render standard Lean symbols, material pushes, information flows, and the timeline ladder.',
  },
  {
    icon: Sparkles,
    title: 'Smart Improve AI Diagnostics',
    body: 'Evaluates every step against customer takt time, breakdown losses, balance loss, and yield while reading shop-floor notes—keeping client names private.',
  },
  {
    icon: Layers,
    title: 'Process, Facility & Extended VSM',
    body: 'Map a single cell or assembly line, a door-to-door manufacturing plant, or an end-to-end extended supplier-to-customer supply stream.',
  },
  {
    icon: FileText,
    title: 'Boardroom PDF, SVG & Excel Exports',
    body: 'Produce multi-page print-previewed PDFs for Gemba boards, vector SVGs for executive slides, and structured Excel improvement summaries.',
  },
  {
    icon: Users,
    title: 'Organizations, Roles & Edit Locks',
    body: 'Isolate each plant or consulting client in its own workspace with Admin, Editor, and Viewer roles plus live edit locking.',
  },
];

export const VsmSoftwarePage = ({ page, onOpenTrial, onOpenDemo }) => {
  const toc = [
    { id: 'why-vsm-software', label: 'Why dedicated VSM software' },
    { id: 'comparison', label: 'iVSM vs. spreadsheets & Visio' },
    { id: 'capabilities', label: 'Core software capabilities' },
    { id: 'worked-example', label: 'Worked manufacturing example' },
    { id: 'faber-infinite', label: 'Built by Faber Infinite' },
    { id: 'page-faq', label: 'Frequently asked questions' },
  ];

  return (
    <SeoPageLayout
      page={page}
      eyebrow="iVSM · Value Stream Mapping Software by Faber Infinite"
      h1="Value Stream Mapping Software Built for Real Factory Flow"
      intro="iVSM replaces static whiteboards, Visio diagrams, and disconnected spreadsheets with purpose-built value stream mapping software. Enter your process data once to generate Current State Maps, pinpoint bottlenecks with Smart Improve AI, and design Future State Maps with live Lean KPIs."
      toc={toc}
      onOpenTrial={onOpenTrial}
      onOpenDemo={onOpenDemo}
    >
      <section id="why-vsm-software" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Why manufacturing teams switch to dedicated Value Stream Mapping software
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Value Stream Mapping (VSM) is one of the highest-leverage tools in Lean manufacturing—yet most teams still draw maps on brown paper or generic flowchart tools and calculate Takt Time, Work-in-Progress (WIP) days, and Production Lead Time in separate spreadsheets. The moment a cycle time or shift pattern changes, every box and timeline number goes stale.
        </p>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          <strong>iVSM</strong> turns Value Stream Mapping into a live engineering workspace. Because the canvas is driven by real process parameters rather than static shapes, your map and your Lean metrics always stay synchronized.
        </p>
      </section>

      <section id="comparison" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Paper &amp; spreadsheets vs. iVSM value stream mapping software
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#FBFBFC] dark:bg-[#141414]">
          <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-[#1A1A1A]">
                <th className="py-3.5 px-4 font-semibold">Capability</th>
                <th className="py-3.5 px-4 font-semibold text-neutral-600 dark:text-neutral-400">Whiteboard / Paper</th>
                <th className="py-3.5 px-4 font-semibold text-neutral-600 dark:text-neutral-400">Excel / Visio</th>
                <th className="py-3.5 px-4 font-bold text-black dark:text-white">iVSM by Faber Infinite</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-neutral-700 dark:text-neutral-300">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.capability}>
                  <th scope="row" className="py-3.5 px-4 font-semibold text-black dark:text-white">
                    {row.capability}
                  </th>
                  <td className="py-3.5 px-4">{row.paper}</td>
                  <td className="py-3.5 px-4">{row.generic}</td>
                  <td className="py-3.5 px-4 font-medium text-black dark:text-white">{row.ivsm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Core capabilities inside iVSM
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-[#F9F9FB] dark:bg-[#141414] p-5"
              >
                <span className="w-9 h-9 rounded-xl bg-white dark:bg-[#1F1F1F] border border-neutral-200 dark:border-neutral-800 flex items-center justify-center mb-3.5">
                  <Icon className="w-4 h-4 text-black dark:text-white" />
                </span>
                <h3 className="text-base font-bold text-black dark:text-white">{cap.title}</h3>
                <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{cap.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="worked-example" className="scroll-mt-24 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          See it in action: {VSM_EXAMPLE.line}
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          In this sample manufacturing value stream captured directly inside iVSM (45,000 pcs/month across 2 shifts and 24 working days, giving a 28.2 s customer takt time), Smart Improve spots that Gear Hobbing runs at 31 s with 18% breakdown losses. Balancing Gear Hobbing to 26 s and replacing push inventory with FIFO lanes and a supermarket cuts total lead time from <strong>{VSM_EXAMPLE.leadTimeDays} days</strong> to <strong>{VSM_EXAMPLE.fsmLeadTimeDays} days</strong> (−38%).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(MAP_STEP_SCREENS).map(([key, screen]) => (
            <figure
              key={key}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] overflow-hidden"
            >
              <img
                src={screen.src}
                alt={screen.alt}
                width={screen.w}
                height={screen.h}
                loading="lazy"
                decoding="async"
                className="w-full h-44 object-cover object-top bg-[#F8F9FB]"
              />
              <figcaption className="p-4">
                <div className="text-xs font-bold text-black dark:text-white">{screen.label}</div>
                <div className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">{screen.hint}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="faber-infinite" className="scroll-mt-24 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-6 sm:p-8 space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
          Created by Faber Infinite
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Engineered from Faber Infinite’s global Lean practice
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Faber Infinite has led Value Stream Mapping and Value Stream Mapping 4.0 transformations across manufacturing industries worldwide. iVSM packages that hands-on operational excellence methodology into reliable web-based software for internal Continuous Improvement teams and independent Lean consultants.
        </p>
        <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>7-day free Trial plan with no credit card required</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Zero public AI model training on proprietary factory cycle times or client names</span>
          </li>
        </ul>
        <div className="pt-2 flex flex-wrap gap-4 text-sm font-semibold">
          <a href="/faber-infinite-value-stream-mapping/" className="text-black dark:text-white hover:underline">
            Read about iVSM &amp; Faber Infinite →
          </a>
          <a
            href={COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:underline"
          >
            Visit faberinfinite.com ↗
          </a>
        </div>
      </section>
    </SeoPageLayout>
  );
};

export default VsmSoftwarePage;
