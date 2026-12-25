import React from 'react';
import { DuoEmblem } from './CharacterAvatars';
import { portfolioConfig } from '../data/portfolioConfig';

export function Footer() {
  const { siteMeta, nav } = portfolioConfig;

  return (
    <footer className="bg-slate-100 dark:bg-zinc-950 border-t border-slate-200 dark:border-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-3 max-w-md">
          <DuoEmblem className="w-9 h-9 shrink-0 mt-0.5" />
          <div>
            <p className="font-display font-extrabold text-base text-slate-950 dark:text-white">
              {siteMeta.brandTop}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {siteMeta.footerTagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-600 dark:text-slate-400">
          {nav.links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-200/80 dark:border-zinc-800/80 text-xs font-mono text-slate-500 dark:text-slate-500">
        {siteMeta.footerCopyright}
      </div>
    </footer>
  );
}
