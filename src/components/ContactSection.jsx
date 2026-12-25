import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { MrKAvatar, MsAttitudeAvatar } from './CharacterAvatars';
import { portfolioConfig } from '../data/portfolioConfig';

export function ContactSection() {
  const { contact } = portfolioConfig;
  const [recipient, setRecipient] = useState(null); // 'him' | 'her' | null
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const openModal = (target, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setRecipient(target);
    setSubmitted(false);
    setName('');
    setMessage('');
    setTopic(contact.modal[target].topics[0]);
  };

  const closeModal = () => {
    setRecipient(null);
    setSubmitted(false);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!recipient) return;

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [recipient]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const activeConfig = recipient ? contact.modal[recipient] : null;
  const isHer = recipient === 'her';

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-950 relative overflow-hidden"
    >
      {/* Subtle blended background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25 bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.16),transparent_45%),radial-gradient(circle_at_80%_50%,rgba(236,72,153,0.18),transparent_45%)]"
      />

      <div className="max-w-4xl mx-auto relative">
        <SectionHeader
          eyebrow={contact.eyebrow}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        {/* Two Contrasting Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 max-w-3xl mx-auto">
          {/* Text Him */}
          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => openModal('him', e.currentTarget)}
            className="group text-left rounded-3xl p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 shadow-sm hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-5">
              <MrKAvatar className="w-16 h-16" animate={false} />
              <span className="p-3 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-6 h-6" aria-hidden="true" />
              </span>
            </div>
            <span className="block font-display text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
              {contact.himButton}
            </span>
            <span className="block text-xs font-mono text-slate-500 dark:text-slate-400 mt-1.5">
              {contact.himButtonSub}
            </span>
          </motion.button>

          {/* Text Her */}
          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => openModal('her', e.currentTarget)}
            className="group text-left rounded-3xl p-6 sm:p-8 bg-zinc-950 text-white border-2 border-pink-500 shadow-[6px_6px_0px_0px_rgba(236,72,153,0.9)] hover:shadow-[8px_8px_0px_0px_rgba(244,63,94,0.95)] transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-5">
              <MsAttitudeAvatar className="w-16 h-16" animate={false} />
              <span className="p-3 rounded-2xl bg-pink-600 text-white group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6" aria-hidden="true" />
              </span>
            </div>
            <span className="block font-display text-xl sm:text-2xl font-extrabold text-white">
              {contact.herButton}
            </span>
            <span className="block text-xs font-mono text-pink-300 mt-1.5">
              {contact.herButtonSub}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Interactive Demo Form Modal */}
      <AnimatePresence>
        {recipient && activeConfig && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative ${
                isHer
                  ? 'bg-zinc-950 text-white border-2 border-pink-500'
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  {isHer ? (
                    <MsAttitudeAvatar className="w-12 h-12 shrink-0" showBadge={false} animate={false} />
                  ) : (
                    <MrKAvatar className="w-12 h-12 shrink-0" showBadge={false} animate={false} />
                  )}
                  <div>
                    <h3 id="contact-modal-title" className="font-display text-xl sm:text-2xl font-extrabold">
                      {activeConfig.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm mt-0.5 ${
                        isHer ? 'text-pink-200/85' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {activeConfig.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label={contact.modal.closeLabel}
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    isHer
                      ? 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono font-bold uppercase tracking-wider mb-1.5"
                    >
                      {contact.modal.nameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={contact.modal.namePlaceholder}
                      className={`w-full rounded-xl px-4 py-2.5 text-sm border transition-colors ${
                        isHer
                          ? 'bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-pink-500'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500'
                      }`}
                    />
                  </div>

                  {/* Topic Selector */}
                  <div>
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider mb-2">
                      {contact.modal.topicLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeConfig.topics.map((t) => {
                        const selected = topic === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTopic(t)}
                            className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                              selected
                                ? isHer
                                  ? 'bg-pink-600 text-white border-pink-500'
                                  : 'bg-blue-700 text-white border-blue-700'
                                : isHer
                                  ? 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-pink-500'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono font-bold uppercase tracking-wider mb-1.5"
                    >
                      {contact.modal.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={activeConfig.placeholder}
                      className={`w-full rounded-xl px-4 py-2.5 text-sm border transition-colors resize-none ${
                        isHer
                          ? 'bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-pink-500'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500'
                      }`}
                    />
                  </div>

                  <p
                    className={`text-[11px] font-mono ${
                      isHer ? 'text-zinc-400' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {contact.modal.demoNotice}
                  </p>

                  <button
                    type="submit"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-display font-bold text-sm sm:text-base transition-transform active:scale-[0.99] cursor-pointer ${
                      isHer
                        ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white hover:brightness-110'
                        : 'bg-blue-700 hover:bg-blue-800 text-white'
                    }`}
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{activeConfig.submitLabel}</span>
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 py-2"
                >
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      isHer
                        ? 'bg-pink-950 text-pink-300 border border-pink-500/40'
                        : 'bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{activeConfig.successBadge}</span>
                  </div>

                  {/* Simulated character instant reply */}
                  <div
                    className={`rounded-2xl p-4 border ${
                      isHer
                        ? 'bg-zinc-900 border-pink-500/50'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <p className="text-xs font-mono opacity-70 mb-2">
                      {contact.modal.toLabel} {name || contact.modal.defaultSenderName} • {contact.modal.topicPrefix} {topic}
                    </p>
                    <div
                      className={`inline-block rounded-2xl rounded-bl-sm px-4 py-2 font-mono font-bold text-base mb-3 ${
                        isHer
                          ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white'
                          : 'bg-blue-700 text-white'
                      }`}
                    >
                      {activeConfig.successReply}
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        isHer ? 'text-pink-100' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {activeConfig.successMessage}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-mono font-bold border transition-colors cursor-pointer ${
                        isHer
                          ? 'border-pink-500/60 text-pink-300 hover:bg-pink-950/60'
                          : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {activeConfig.resetLabel}
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className={`py-2.5 px-5 rounded-xl text-sm font-mono font-bold cursor-pointer ${
                        isHer
                          ? 'bg-white text-zinc-950 hover:bg-pink-100'
                          : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      }`}
                    >
                      {contact.modal.doneLabel}
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
