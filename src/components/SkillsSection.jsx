import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { portfolioConfig } from '../data/portfolioConfig';

function SkillColumn({ group, tone }) {
  const isHer = tone === 'her';

  return (
    <div
      className={`rounded-3xl p-6 sm:p-8 border ${
        isHer
          ? 'bg-zinc-950 text-white border-pink-500/80 shadow-[6px_6px_0px_0px_rgba(244,63,94,0.85)]'
          : 'bg-white dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display text-2xl font-extrabold">{group.heading}</h3>
          <p
            className={`text-sm mt-1 ${
              isHer ? 'text-pink-200/85' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {group.subheading}
          </p>
        </div>
        <span
          className={`p-2.5 rounded-2xl shrink-0 ${
            isHer
              ? 'bg-pink-600/20 text-pink-400 border border-pink-500/40'
              : 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
          }`}
          aria-hidden="true"
        >
          {isHer ? <Zap className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
        </span>
      </div>

      <div className="space-y-4">
        {group.items.map((skill, idx) => (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, x: isHer ? 16 : -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            whileHover={{ y: -2 }}
            className={`rounded-2xl p-4 border transition-colors ${
              isHer
                ? 'bg-zinc-900/90 border-zinc-800 hover:border-pink-500/80'
                : 'bg-slate-50/90 dark:bg-slate-950/60 border-slate-200/80 dark:border-slate-800 hover:border-blue-400/70'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h4 className="font-display font-bold text-base sm:text-lg">{skill.title}</h4>
              <span
                className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                  isHer
                    ? 'bg-pink-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-blue-800 dark:text-blue-300'
                }`}
              >
                {skill.level}
              </span>
            </div>
            <p
              className={`text-sm leading-relaxed mb-3 ${
                isHer ? 'text-zinc-300' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {skill.description}
            </p>
            <div
              className={`w-full h-1.5 rounded-full overflow-hidden ${
                isHer ? 'bg-zinc-800' : 'bg-slate-200 dark:bg-slate-800'
              }`}
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.percent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className={`h-full rounded-full ${
                  isHer
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500'
                    : 'bg-gradient-to-r from-slate-500 to-blue-600 dark:from-blue-500 dark:to-cyan-400'
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const { skills } = portfolioConfig;

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={skills.eyebrow}
          title={skills.title}
          subtitle={skills.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SkillColumn group={skills.him} tone="him" />
          <SkillColumn group={skills.her} tone="her" />
        </div>

        {/* Blended Synergy Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-3xl p-[2px] bg-gradient-to-r from-blue-600 via-fuchsia-500 to-rose-500"
        >
          <div className="rounded-[calc(1.5rem-2px)] bg-white/95 dark:bg-zinc-950/95 px-6 py-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-2xl bg-gradient-to-br from-blue-600 to-pink-600 text-white shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-duo-gradient">
                  {skills.synergyLabel}
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 mt-0.5">
                  {skills.synergyText}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
