import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Sparkles, Flame, Coffee } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { portfolioConfig } from '../data/portfolioConfig';

const OWNER_STYLES = {
  him: {
    wrapper:
      'bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 hover:border-blue-400/70',
    badge: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200',
    metric: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    icon: Coffee,
  },
  her: {
    wrapper:
      'bg-gradient-to-br from-white to-pink-50/80 dark:from-zinc-950 dark:to-[#1a0812] border-2 border-zinc-900 dark:border-pink-500/75 shadow-[4px_4px_0px_0px_rgba(236,72,153,0.7)]',
    badge: 'bg-zinc-950 text-pink-400 dark:bg-pink-600 dark:text-white',
    metric: 'bg-pink-100 text-rose-900 dark:bg-pink-950/70 dark:text-pink-200',
    icon: Flame,
  },
  duo: {
    wrapper:
      'bg-gradient-to-br from-blue-50/70 via-white to-pink-50/80 dark:from-slate-900 dark:via-zinc-950 dark:to-[#190a14] border-2 border-transparent bg-clip-padding ring-1 ring-fuchsia-400/50 dark:ring-fuchsia-500/40',
    badge: 'bg-gradient-to-r from-blue-600 to-pink-600 text-white',
    metric: 'bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-950/70 dark:text-fuchsia-200',
    icon: Sparkles,
  },
};

export function ProjectsSection() {
  const { projects } = portfolioConfig;
  const [filter, setFilter] = useState('all');

  const visibleItems =
    filter === 'all'
      ? projects.items
      : projects.items.filter((item) => item.owner === filter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/80 dark:bg-[#0B0D14] border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={projects.eyebrow}
          title={projects.title}
          subtitle={projects.subtitle}
        />

        {/* Filter Controls */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          role="group"
          aria-label="Filter achievements by character"
        >
          {projects.filterLabels.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(btn.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-pink-600 text-white shadow-md'
                    : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-zinc-700 hover:border-pink-400'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Achievement Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const style = OWNER_STYLES[item.owner] || OWNER_STYLES.duo;
              const Icon = style.icon;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className={`rounded-3xl p-6 flex flex-col justify-between transition-shadow ${style.wrapper}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold whitespace-nowrap ${style.badge}`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {item.ownerLabel}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold whitespace-nowrap ${style.metric}`}
                      >
                        {item.metric}
                      </span>
                    </div>

                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                      {item.category}
                    </p>

                    <h3 className="font-display text-xl font-extrabold text-slate-950 dark:text-white leading-snug mb-3">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.story}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
