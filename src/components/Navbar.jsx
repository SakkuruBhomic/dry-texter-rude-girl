import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, MessagesSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DuoEmblem } from './CharacterAvatars';
import { portfolioConfig } from '../data/portfolioConfig';

export function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { siteMeta, nav } = portfolioConfig;

  const [active, setActive] = useState('hero');
  const menuButton = useRef(null);

  useEffect(() => {
    const sections = nav.links.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const updateSection = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? sections.at(-1) : sections.findLast(el => el.getBoundingClientRect().top <= 120);
      setActive(current?.id ?? 'hero');
    };
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
    };
  }, [nav]);

  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const dismiss = () => setMobileOpen(false);
    desktop.addEventListener('change', dismiss);
    window.addEventListener('keydown', close);
    return () => {
      desktop.removeEventListener('change', dismiss);
      window.removeEventListener('keydown', close);
    };
  }, [mobileOpen]);

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 dark:bg-zinc-950/85 border-b border-slate-200/80 dark:border-zinc-800/80 transition-colors">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2"
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group rounded-lg pr-2 py-1 focus-visible:ring-2 focus-visible:ring-pink-500"
        >
          <DuoEmblem className="w-9 h-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-tight">
            <span className="font-display font-extrabold text-sm sm:text-lg tracking-tight text-slate-900 dark:text-white">
              {siteMeta.brandTop}
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {nav.links.filter(link => link.id !== 'chat-lab').map((link) => (
            <li key={link.id}>
              <a
                aria-current={active === link.id ? 'location' : undefined}
                href={`#${link.id}`}
                className="px-3 py-2 rounded-lg text-sm font-semibold aria-[current=location]:bg-slate-100 aria-[current=location]:text-blue-800 dark:aria-[current=location]:bg-zinc-800 dark:aria-[current=location]:text-blue-300 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-zinc-800/70 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <a href="#chat-lab" onClick={() => setMobileOpen(false)}
            aria-current={active === 'chat-lab' ? 'location' : undefined}
            className="inline-flex items-center gap-2 rounded-full bg-[#161427] text-white dark:bg-white dark:text-zinc-950 p-2.5 sm:px-4 text-sm font-bold hover:bg-blue-700 dark:hover:bg-blue-100 transition-colors">
            <MessagesSquare size={17} aria-hidden="true" />
            <span className="max-sm:sr-only">{nav.chatCta}</span>
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? nav.themeToggle.toLight : nav.themeToggle.toDark}
            className="p-2.5 rounded-full border border-slate-300 dark:border-zinc-700 hover:border-pink-500 transition-colors cursor-pointer"
          >
            {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            ref={menuButton}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? nav.menuCloseLabel : nav.menuOpenLabel}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-300 dark:border-zinc-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute inset-x-0 top-full max-h-[75svh] overflow-y-auto shadow-lg border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
          >
            <ul className="px-4 py-3 space-y-1">
              {nav.links.map((link) => (
                <li key={link.id}>
                  <a
                    aria-current={active === link.id ? 'location' : undefined}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block aria-[current=location]:underline px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
