import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SeoPageLayout } from './SeoPageLayout';
import { COMPANY_URL } from '../../config/app';

export const FaberVsmPage = ({ page, onOpenTrial, onOpenDemo }) => {
  const toc = [
    { id: 'overview', label: 'Faber Infinite & iVSM' },
    { id: 'vsm-4', label: 'From VSM 4.0 to iVSM' },
    { id: 'who-uses', label: 'Who it is built for' },
    { id: 'page-faq', label: 'Frequently asked questions' },
  ];

  return (
    <SeoPageLayout
      page={page}
      eyebrow="Faber Infinite · Value Stream Mapping Software"
      h1="iVSM: Value Stream Mapping Software by Faber Infinite"
      intro="Faber Infinite is a global operational excellence and Lean transformation consulting organization—and iVSM is Faber Infinite's dedicated AI-enabled Value Stream Mapping software platform built from real shop-floor practice."
      toc={toc}
      onOpenTrial={onOpenTrial}
      onOpenDemo={onOpenDemo}
    >
      <section id="overview" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-4 mb-2">
          <img
            src="/assets/faber-logo.png"
            alt="Faber Infinite logo"
            width={1283}
            height={332}
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Turning Faber Infinite’s Value Stream Mapping practice into software
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Across manufacturing plants, automotive tier suppliers, engineering lines, pharma, and consumer goods facilities, Faber Infinite practitioners have long used Value Stream Mapping (VSM) to uncover hidden WIP inventory, balance bottlenecks to customer takt, and cut manufacturing lead times.
        </p>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Too often, however, those Value Stream Maps stayed trapped on workshop whiteboards or static spreadsheets. <strong>iVSM</strong> solves that gap: it gives internal plant teams, Industrial Engineers, and Lean Consultants dedicated cloud software that automates Current State Mapping, Future State Planning, and Future State Mapping in one unified workspace.
        </p>
        <div>
          <a
            href={COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-black dark:text-white hover:underline"
          >
            <span>Visit Faber Infinite main website (faberinfinite.com)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section id="vsm-4" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          From Value Stream Mapping 4.0 consulting to live digital maps
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            [
              'Auto-drawn Current State Maps',
              'Import process steps from Excel or enter them once to draw Process, Facility, and Extended value stream maps automatically.',
            ],
            [
              'Smart Improve AI recommendations',
              'Deterministic Lean rules check takt time, breakdowns, changeover, and yield while AI reads floor notes—keeping client names confidential.',
            ],
            [
              'One-click Future State Planner',
              'Apply high-impact findings straight into your Future State Map with FIFO lanes, supermarkets, pull loops, and Kaizen bursts.',
            ],
            [
              'Presentation-ready exports',
              'Export multi-page PDF maps with print preview, crisp SVG graphics, and structured Excel improvement sheets for steering reviews.',
            ],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-5"
            >
              <h3 className="text-base font-bold text-black dark:text-white">{title}</h3>
              <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="who-uses" className="scroll-mt-24 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-6 sm:p-8 space-y-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-black dark:text-white">
          Built for manufacturing leaders and Lean practitioners
        </h2>
        <ul className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
          {[
            'Industrial & Process Engineers replacing days of manual Excel + Visio box drawing',
            'Plant & Production Managers tracking lead time, WIP days, and bottlenecks at a glance',
            'Lean, OpEx & Continuous Improvement Leaders keeping Kaizen maps alive after workshops',
            'Lean Consultants & Trainers managing separate organizations for every client engagement',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </SeoPageLayout>
  );
};

export default FaberVsmPage;
