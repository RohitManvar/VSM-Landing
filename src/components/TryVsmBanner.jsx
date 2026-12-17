import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { useTheme } from '../context/ThemeContext';

export const TryVsmBanner = ({ onOpenTrial }) => {
  const { theme } = useTheme();

  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-[#0D0D0D] text-black dark:text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <ScrollReveal direction="up" duration={600}>
          {/* Rounded "Try iVSM today" Card (Exact ChatGPT Reference) */}
          <div className="rounded-3xl bg-[#F9F9FB] dark:bg-[#151515] border border-neutral-200/80 dark:border-neutral-800/80 py-10 sm:py-16 px-6 sm:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg text-left">
            
            {/* Left Headline */}
            <div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-black dark:text-white">
                Try iVSM today
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Start your 7-day free trial of iVSM — AI-enabled value stream mapping software by Faber Infinite.
              </p>
            </div>

            {/* Right Action Button (Black pill in Light mode, White in Dark mode) */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenTrial({ mode: 'trial' })}
                className="group px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-150 cursor-pointer shadow-xs active:scale-98 bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
              >
                <span>Start free trial</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
