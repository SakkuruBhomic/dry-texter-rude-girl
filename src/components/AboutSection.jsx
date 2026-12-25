import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageSquareQuote } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { MrKAvatar, MsAttitudeAvatar } from './CharacterAvatars';
import { portfolioConfig } from '../data/portfolioConfig';

function ProfileCard({ character, isHer, translateLabel, meaningPrefix }) {
  const [activePhraseIdx, setActivePhraseIdx] = useState(0);
  const selectedPhrase = character.decodedReplies[activePhraseIdx];

  const cardShell = isHer
    ? 'bg-gradient-to-b from-white to-pink-50/70 dark:from-zinc-950 dark:to-[#180912] border-2 border-zinc-950 dark:border-pink-500/80 shadow-[6px_6px_0px_0px_rgba(236,72,153,0.85)]'
    : 'bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm';

  const roleBadge = isHer
    ? 'bg-zinc-950 text-pink-400 dark:bg-pink-500 dark:text-zinc-950'
    : 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200';

  const traitClass = isHer
    ? 'bg-pink-100 dark:bg-pink-950/60 text-rose-900 dark:text-pink-200 border border-pink-300 dark:border-pink-700/60'
    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: isHer ? 0.1 : 0 }}
      className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${cardShell}`}
    >
      <div>
        {/* Header */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {isHer ? (
            <MsAttitudeAvatar className="w-20 h-20 shrink-0" />
          ) : (
            <MrKAvatar className="w-20 h-20 shrink-0" />
          )}
          <div className="min-w-0">
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-bold mb-1.5 ${roleBadge}`}>
              {character.role}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              {character.name}
            </h3>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {character.handle}
            </p>
          </div>
        </div>

        {/* Motto & Bio */}
        <blockquote
          className={`text-sm font-mono italic px-4 py-3 rounded-2xl mb-5 ${
            isHer
              ? 'bg-zinc-950 text-pink-200 border-l-4 border-pink-500'
              : 'bg-slate-100/90 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-l-4 border-blue-500'
          }`}
        >
          {character.motto}
        </blockquote>

        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base mb-6">
          {character.bio}
        </p>

        {/* Trait Pills */}
        <div className="flex flex-wrap gap-2 mb-7">
          {character.traits.map((trait) => (
            <span
              key={trait}
              className={`px-3 py-1 rounded-full text-xs font-medium ${traitClass}`}
            >
              {trait}
            </span>
          ))}
        </div>

        {/* Interactive Signature Phrase Decoder */}
        <div
          className={`rounded-2xl p-4 mb-7 border ${
            isHer
              ? 'bg-pink-50/90 dark:bg-zinc-900/90 border-pink-300 dark:border-pink-800/70'
              : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
            <MessageSquareQuote className="w-4 h-4 text-pink-500" aria-hidden="true" />
            <span>{translateLabel}</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3" role="tablist" aria-label={`${character.name} signature replies`}>
            {character.decodedReplies.map((item, idx) => {
              const active = idx === activePhraseIdx;
              return (
                <button
                  key={item.word}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePhraseIdx(idx)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? isHer
                        ? 'bg-pink-600 text-white shadow-sm'
                        : 'bg-blue-700 text-white shadow-sm'
                      : 'bg-white dark:bg-zinc-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-zinc-700 hover:border-pink-400'
                  }`}
                >
                  "{item.word}"
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={selectedPhrase.word}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="text-sm text-slate-800 dark:text-slate-200 font-medium"
            >
              <span className="font-mono font-bold text-slate-500 dark:text-slate-400 mr-1.5">
                {meaningPrefix}
              </span>
              {selectedPhrase.meaning}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Humorous Stat Bars */}
      <div className="space-y-4 pt-2 border-t border-slate-200/80 dark:border-zinc-800">
        {character.stats.map((stat) => {
          const isSoftness = stat.label.toLowerCase().includes('softness');
          const barGradient = isSoftness
            ? 'bg-gradient-to-r from-blue-500 via-fuchsia-500 to-pink-500'
            : isHer
              ? 'bg-gradient-to-r from-pink-600 to-rose-500'
              : 'bg-gradient-to-r from-slate-600 to-blue-600 dark:from-slate-400 dark:to-blue-400';

          return (
            <div key={stat.label}>
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-1">
                <span className="inline-flex items-center gap-1.5 text-slate-900 dark:text-slate-100">
                  {isSoftness && (
                    <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" aria-hidden="true" />
                  )}
                  {stat.label}
                </span>
                <span className="font-mono text-slate-700 dark:text-slate-300">{stat.value}%</span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden"
                role="progressbar"
                aria-label={stat.label}
                aria-valuenow={stat.value}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${stat.value}%` }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className={`h-full rounded-full ${barGradient}`}
                />
              </div>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                {stat.note}
              </p>
            </div>
          );
        })}
      </div>
    </motion.article>
  );
}

export function AboutSection() {
  const { about } = portfolioConfig;

  return (
    <section
      id="about"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-[#0B0D14] border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={about.eyebrow}
          title={about.title}
          subtitle={about.subtitle}
        />

        <p className="text-center text-xs font-mono text-slate-500 dark:text-slate-400 -mt-8 mb-10">
          {about.decoderHint}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          <ProfileCard
            character={about.him}
            isHer={false}
            translateLabel={about.translateLabel}
            meaningPrefix={about.meaningPrefix}
          />
          <ProfileCard
            character={about.her}
            isHer={true}
            translateLabel={about.translateLabel}
            meaningPrefix={about.meaningPrefix}
          />
        </div>
      </div>
    </section>
  );
}
