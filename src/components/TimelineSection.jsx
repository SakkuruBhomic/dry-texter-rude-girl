import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { portfolioConfig } from '../data/portfolioConfig';

const NODE_TONES = {
  him: {
    dot: 'bg-blue-600 ring-blue-200 dark:ring-blue-900',
    card: 'bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800',
    pill: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200',
  },
  her: {
    dot: 'bg-pink-600 ring-pink-200 dark:ring-pink-950',
    card: 'bg-gradient-to-br from-white to-pink-50/70 dark:from-zinc-950 dark:to-[#1a0812] border-2 border-zinc-900 dark:border-pink-500/75',
    pill: 'bg-zinc-950 text-pink-400 dark:bg-pink-600 dark:text-white',
  },
  duo: {
    dot: 'bg-gradient-to-r from-blue-500 to-pink-500 ring-fuchsia-200 dark:ring-fuchsia-950',
    card: 'bg-gradient-to-r from-blue-50/70 via-white to-pink-50/70 dark:from-slate-900 dark:via-zinc-950 dark:to-[#190a14] border border-fuchsia-300 dark:border-fuchsia-700/60',
    pill: 'bg-gradient-to-r from-blue-600 to-pink-600 text-white',
  },
};

export function TimelineSection() {
  const { timeline } = portfolioConfig;

  return (
    <section
      id="timeline"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-[#0B0D14] border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow={timeline.eyebrow}
          title={timeline.title}
          subtitle={timeline.subtitle}
        />

        <div className="relative">
          {/* Blended Central Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-blue-500 via-fuchsia-500 to-rose-500"
          />

          <ol className="space-y-8 sm:space-y-10">
            {timeline.milestones.map((item, idx) => {
              const style = NODE_TONES[item.tone] || NODE_TONES.duo;
              const isRightOnDesktop = idx % 2 === 1;

              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-2.5 md:left-1/2 md:-translate-x-1/2 top-6 w-4 h-4 rounded-full ring-4 ${style.dot}`}
                  />

                  <div
                    className={`${
                      isRightOnDesktop ? 'md:col-start-2' : 'md:col-start-1'
                    }`}
                  >
                    <article className={`rounded-3xl p-6 shadow-sm ${style.card}`}>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-bold mb-3 ${style.pill}`}
                      >
                        {item.date}
                      </span>

                      <h3 className="font-display text-xl font-extrabold text-slate-950 dark:text-white mb-3">
                        {item.title}
                      </h3>

                      <div className="space-y-2 mb-4 text-xs sm:text-sm font-mono bg-slate-100/80 dark:bg-zinc-900/90 rounded-2xl p-3.5 border border-slate-200/70 dark:border-zinc-800">
                        <p className="text-rose-800 dark:text-pink-300 font-semibold">{item.quote}</p>
                        <p className="text-blue-800 dark:text-blue-300 font-semibold">{item.reply}</p>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.summary}
                      </p>
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
