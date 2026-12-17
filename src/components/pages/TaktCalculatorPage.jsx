import React, { useMemo, useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import { SeoPageLayout } from './SeoPageLayout';

const DEFAULT_INPUTS = {
  workingDaysPerMonth: 24,
  shiftsPerDay: 2,
  hoursPerShift: 8,
  breaksMinutesPerShift: 40,
  monthlyDemand: 45000,
};

const DEFAULT_STEPS = [
  { id: 1, name: 'CNC Turning', cycleTimeSec: 24, wipDays: 3.2 },
  { id: 2, name: 'Gear Hobbing', cycleTimeSec: 31, wipDays: 5.5 },
  { id: 3, name: 'Heat Treatment', cycleTimeSec: 65, wipDays: 4.8 },
  { id: 4, name: 'Final Grinding & Inspection', cycleTimeSec: 36, wipDays: 3.0 },
];

export const TaktCalculatorPage = ({ page, onOpenTrial, onOpenDemo }) => {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);
  const [steps, setSteps] = useState(DEFAULT_STEPS);

  const metrics = useMemo(() => {
    const netMinutesPerShift = Math.max(0, Number(inputs.hoursPerShift) * 60 - Number(inputs.breaksMinutesPerShift));
    const availableSecondsPerDay = netMinutesPerShift * 60 * Math.max(1, Number(inputs.shiftsPerDay));
    const availableSecondsPerMonth = availableSecondsPerDay * Math.max(1, Number(inputs.workingDaysPerMonth));
    const demand = Math.max(1, Number(inputs.monthlyDemand));
    const taktTimeSec = availableSecondsPerMonth / demand;

    const totalValueAddSec = steps.reduce((acc, s) => acc + Math.max(0, Number(s.cycleTimeSec) || 0), 0);
    const totalWipDays = steps.reduce((acc, s) => acc + Math.max(0, Number(s.wipDays) || 0), 0);
    const valueAddDays = availableSecondsPerDay > 0 ? totalValueAddSec / availableSecondsPerDay : 0;
    const totalLeadTimeDays = totalWipDays + valueAddDays;
    const totalLeadTimeSec = totalWipDays * availableSecondsPerDay + totalValueAddSec;
    const pcePercent = totalLeadTimeSec > 0 ? (totalValueAddSec / totalLeadTimeSec) * 100 : 0;

    const bottlenecks = steps.filter((s) => Number(s.cycleTimeSec) > taktTimeSec);

    return {
      netMinutesPerShift,
      availableSecondsPerDay,
      taktTimeSec,
      totalValueAddSec,
      totalWipDays,
      totalLeadTimeDays,
      pcePercent,
      bottlenecks,
    };
  }, [inputs, steps]);

  const updateInput = (key, value) => {
    const num = Math.max(0, Number(value));
    setInputs((prev) => ({ ...prev, [key]: Number.isFinite(num) ? num : 0 }));
  };

  const updateStep = (id, key, value) => {
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [key]: key === 'name' ? value : Math.max(0, Number(value) || 0) } : s))
    );
  };

  const addStep = () => {
    const nextId = steps.length ? Math.max(...steps.map((s) => s.id)) + 1 : 1;
    setSteps((prev) => [...prev, { id: nextId, name: `Station ${prev.length + 1}`, cycleTimeSec: 20, wipDays: 1.0 }]);
  };

  const removeStep = (id) => {
    if (steps.length <= 1) return;
    setSteps((prev) => prev.filter((s) => s.id !== id));
  };

  const resetExample = () => {
    setInputs(DEFAULT_INPUTS);
    setSteps(DEFAULT_STEPS);
  };

  const toc = [
    { id: 'calculator', label: 'Interactive VSM calculator' },
    { id: 'formulas', label: 'Formulas explained' },
    { id: 'page-faq', label: 'Frequently asked questions' },
  ];

  return (
    <SeoPageLayout
      page={page}
      eyebrow="Free Value Stream Mapping Calculator · iVSM by Faber Infinite"
      h1="Value Stream Mapping Calculator: Takt Time, Lead Time & PCE"
      intro="Calculate Takt Time, total Production Lead Time, Value-Added Time, Process Cycle Efficiency (PCE %), and over-takt bottlenecks for your manufacturing line. Pre-loaded with the GR-24 transmission gear example—edit any value below."
      toc={toc}
      onOpenTrial={onOpenTrial}
      onOpenDemo={onOpenDemo}
    >
      <section id="calculator" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
            Interactive VSM Metrics Calculator
          </h2>
          <button
            type="button"
            onClick={resetExample}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset GR-24 example
          </button>
        </div>

        {/* Live Output Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-4 sm:p-5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">Takt Time</div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold tabular-nums text-black dark:text-white">
              {metrics.taktTimeSec.toFixed(1)} s
            </div>
            <div className="mt-1 text-xs text-neutral-500">per unit required</div>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-4 sm:p-5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">Total Lead Time</div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold tabular-nums text-black dark:text-white">
              {metrics.totalLeadTimeDays.toFixed(1)} d
            </div>
            <div className="mt-1 text-xs text-neutral-500">WIP + value-add time</div>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-4 sm:p-5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">Value-Added Time</div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold tabular-nums text-black dark:text-white">
              {metrics.totalValueAddSec} s
            </div>
            <div className="mt-1 text-xs text-neutral-500">PCE: {metrics.pcePercent.toFixed(3)}%</div>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-4 sm:p-5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">Over-Takt Stations</div>
            <div className={`mt-1 text-2xl sm:text-3xl font-extrabold tabular-nums ${metrics.bottlenecks.length > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
              {metrics.bottlenecks.length}
            </div>
            <div className="mt-1 text-xs text-neutral-500 truncate">
              {metrics.bottlenecks.length > 0 ? metrics.bottlenecks.map((b) => b.name).join(', ') : 'All within takt'}
            </div>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-[#F9F9FB] dark:bg-[#141414] p-5 sm:p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-black dark:text-white mb-4">1. Shift Schedule &amp; Customer Demand</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                ['workingDaysPerMonth', 'Working days / mo', 1],
                ['shiftsPerDay', 'Shifts / day', 1],
                ['hoursPerShift', 'Hours / shift', 0.5],
                ['breaksMinutesPerShift', 'Breaks (min / shift)', 5],
                ['monthlyDemand', 'Demand (units / mo)', 100],
              ].map(([key, label, step]) => (
                <label key={key} className="block text-xs">
                  <span className="font-medium text-neutral-600 dark:text-neutral-400 block mb-1.5">{label}</span>
                  <input
                    type="number"
                    min="0"
                    step={step}
                    value={inputs[key]}
                    onChange={(e) => updateInput(key, e.target.value)}
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1B1B1B] px-3 py-2 text-sm font-mono text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="text-sm font-bold text-black dark:text-white">2. Process Steps &amp; WIP Buffers</h3>
              <button
                type="button"
                onClick={addStep}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add step
              </button>
            </div>

            <div className="space-y-2.5">
              {steps.map((step) => {
                const overTakt = Number(step.cycleTimeSec) > metrics.taktTimeSec;
                return (
                  <div
                    key={step.id}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_140px_140px_auto] gap-2.5 items-center rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] p-3"
                  >
                    <input
                      type="text"
                      aria-label="Process step name"
                      value={step.name}
                      onChange={(e) => updateStep(step.id, 'name', e.target.value)}
                      className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent px-3 py-1.5 text-sm font-medium text-black dark:text-white"
                    />
                    <label className="flex items-center gap-1.5 text-xs text-neutral-500">
                      <span>C/T (s)</span>
                      <input
                        type="number"
                        min="0"
                        value={step.cycleTimeSec}
                        onChange={(e) => updateStep(step.id, 'cycleTimeSec', e.target.value)}
                        className={`w-full rounded-lg border px-2.5 py-1.5 text-sm font-mono bg-transparent ${
                          overTakt
                            ? 'border-red-400 text-red-600 dark:text-red-400 font-bold'
                            : 'border-neutral-200 dark:border-neutral-700 text-black dark:text-white'
                        }`}
                      />
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-neutral-500">
                      <span>WIP (d)</span>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={step.wipDays}
                        onChange={(e) => updateStep(step.id, 'wipDays', e.target.value)}
                        className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent px-2.5 py-1.5 text-sm font-mono text-black dark:text-white"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeStep(step.id)}
                      disabled={steps.length <= 1}
                      aria-label={`Remove ${step.name}`}
                      className="p-2 rounded-lg text-neutral-400 hover:text-red-600 disabled:opacity-30 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="formulas" className="scroll-mt-24 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
          Value Stream Mapping formulas used above
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
            <h3 className="font-bold text-black dark:text-white">Takt Time</h3>
            <p className="mt-1 font-mono text-xs text-neutral-500">Available Time (s) ÷ Demand</p>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
              Sets the heartbeat required to meet customer demand without building excess stock or falling behind schedule.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
            <h3 className="font-bold text-black dark:text-white">Production Lead Time</h3>
            <p className="mt-1 font-mono text-xs text-neutral-500">Σ WIP Days + Value-Added Time</p>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
              Measures end-to-end duration from raw material entry to shipment. In most lines, WIP accounts for &gt;95% of lead time.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
            <h3 className="font-bold text-black dark:text-white">Process Cycle Efficiency</h3>
            <p className="mt-1 font-mono text-xs text-neutral-500">(VAT ÷ Lead Time) × 100</p>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
              Reveals the true fraction of lead time spent physically adding value—your sharpest gauge of lean flow progress.
            </p>
          </div>
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 pt-2">
          Need full Value Stream Maps with changeover time, OEE/breakdowns, parallel shifts, FIFO lanes, supermarkets, and AI bottleneck ranking?{' '}
          <a href="/value-stream-mapping-software/" className="font-semibold text-black dark:text-white hover:underline">
            Explore iVSM Value Stream Mapping software →
          </a>
        </p>
      </section>
    </SeoPageLayout>
  );
};

export default TaktCalculatorPage;
