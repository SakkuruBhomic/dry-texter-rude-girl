import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Send, RotateCcw, Eye, EyeOff, Wifi, BatteryFull } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { MrKAvatar, MsAttitudeAvatar, DuoEmblem } from './CharacterAvatars';
import { TypingDots } from './TypingDots';
import { portfolioConfig, CHARACTER_NAMES } from '../data/portfolioConfig';

const { chatLab } = portfolioConfig;

function scriptFor(text) {
  const preset = chatLab.presets.find(p => p.label.toLowerCase() === text.toLowerCase());
  if (preset) return preset;
  const topic = chatLab.topics.find(({ match }) => match.test(text)) ?? chatLab.fallback;
  return { label: text, him: [topic.him], her: [topic.her] };
}

function repliesFor(script, mode) {
  const speakers = mode === 'duo' ? ['her', 'him'] : [mode];
  return speakers.flatMap(sender => script[sender].map((reply, index) => ({
    ...reply,
    sender,
    author: CHARACTER_NAMES[sender].name,
    delay: sender === 'him' ? (index ? 750 : 1250) : (index ? 560 : 380),
  })));
}

export function ChatLabSection() {
  const [mode, setMode] = useState('him');
  const [messages, setMessages] = useState([]);
  const [pending, setPending] = useState([]);
  const [draft, setDraft] = useState('');
  const [showSubtext, setShowSubtext] = useState(false);
  const phoneRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const reduced = useReducedMotion();
  const next = pending[0];
  const typingSpeaker = next?.sender;

  // Keep one timer alive. Resetting or switching speakers cancels the entire turn.
  useEffect(() => {
    if (!next) return;
    const timer = window.setTimeout(() => {
      setMessages(previous => [...previous, next]);
      setPending(previous => previous.slice(1));
    }, next.delay);
    return () => window.clearTimeout(timer);
  }, [next]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'instant' : 'smooth' });
  }, [messages, showSubtext, reduced]);

  const handleReset = () => {
    setPending([]);
    setMessages([]);
    setDraft('');
  };

  const handleModeChange = (nextMode) => {
    if (nextMode === mode) return;
    handleReset();
    setMode(nextMode);
  };

  const send = (script) => {
    if (next) return;
    setMessages(previous => [...previous, { sender: 'user', text: script.label }]);
    setPending(repliesFor(script, mode));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || next) return;
    send(scriptFor(text));
    setDraft('');
  };

  const handleTapPreset = (preset) => {
    send(preset);
    if (window.matchMedia('(max-width: 1023px)').matches) {
      phoneRef.current.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'center' });
    }
  };

  const phoneHeaderTheme =
    mode === 'her'
      ? 'bg-zinc-950 text-white border-b border-pink-500/60'
      : mode === 'him'
        ? 'bg-slate-900 text-slate-100 border-b border-slate-700'
        : 'bg-gradient-to-r from-slate-900 via-purple-950 to-zinc-950 text-white border-b border-fuchsia-500/50';

  return (
    <section
      id="chat-lab"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={chatLab.eyebrow}
          title={chatLab.title}
          subtitle={chatLab.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_auto_1fr] gap-5 lg:gap-x-10 items-start">
          {/* Left Column: Controls & Preset Prompts */}
          <div className="contents">
            {/* Character Switcher */}
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {chatLab.chooseCharacterLabel}
              </p>
              <div
                className="grid grid-cols-3 gap-2"
                role="group"
                aria-label="Select chat character"
              >
                {chatLab.modes.map((m) => {
                  const active = mode === m.id;
                  const activeStyle =
                    m.id === 'her'
                      ? 'bg-zinc-950 text-white border-pink-500 shadow-[3px_3px_0px_0px_rgba(236,72,153,0.9)]'
                      : m.id === 'him'
                        ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                        : 'bg-gradient-to-r from-blue-600 to-pink-600 text-white border-transparent shadow-sm';

                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleModeChange(m.id)}
                      className={`px-2 sm:px-3.5 py-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? activeStyle
                          : 'bg-slate-50 dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-slate-200 hover:border-pink-400'
                      }`}
                    >
                      <span className="block font-display font-bold text-xs sm:text-sm">{m.label}</span>
                      <span
                        className={`block text-[11px] font-mono mt-0.5 ${
                          active ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {m.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtext & Clear Controls */}
            <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-3 sm:p-4 sm:rounded-2xl bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800">
              <button
                type="button"
                aria-pressed={showSubtext}
                onClick={() => setShowSubtext((prev) => !prev)}
                className={`inline-flex items-center gap-1 px-1.5 sm:px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer ${
                  showSubtext
                    ? 'bg-fuchsia-600 text-white'
                    : 'bg-white dark:bg-zinc-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-zinc-700'
                }`}
              >
                {showSubtext ? (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{chatLab.decodeLabel}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-1.5 sm:px-3 py-2 rounded-xl text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{chatLab.clearLabel}</span>
              </button>
            </div>

            {/* Tappable Preset Messages */}
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {chatLab.tapPromptLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {chatLab.presets.map((preset) => (
                  <motion.button
                    key={preset.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={Boolean(next)}
                    onClick={() => handleTapPreset(preset)}
                    className="group disabled:opacity-60 disabled:cursor-wait flex items-center justify-between gap-2 text-left px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-pink-500/70 dark:hover:border-pink-500/70 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug">
                      {preset.label}
                    </span>
                    <Send
                      className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-pink-500 transition-colors"
                      aria-hidden="true"
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Phone Simulator */}
          <div ref={phoneRef} className="row-start-3 lg:col-start-2 lg:row-start-1 lg:row-span-3 flex justify-center">
            <div className="w-full max-w-md rounded-[2.5rem] p-1.5 sm:p-3 bg-zinc-900 dark:bg-zinc-800 shadow-2xl border-4 border-zinc-800 dark:border-zinc-700">
              <div className="rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-zinc-950 flex flex-col h-[clamp(340px,55svh,480px)] lg:h-[540px]">
                {/* Phone Status Bar + Header */}
                <div className={`px-5 pt-3 pb-4 transition-colors ${phoneHeaderTheme}`}>
                  <div className="flex items-center justify-between text-[11px] font-mono text-white/75 mb-3">
                    <span>9:41</span>
                    <span className="w-16 h-3.5 rounded-full bg-black/50" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5">
                      <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
                      <BatteryFull className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {mode === 'him' && <MrKAvatar className="w-11 h-11" showBadge={false} animate={false} />}
                    {mode === 'her' && <MsAttitudeAvatar className="w-11 h-11" showBadge={false} animate={false} />}
                    {mode === 'duo' && <DuoEmblem className="w-11 h-11" />}

                    <div className="min-w-0 flex-1">
                      <p className="font-display font-bold text-base truncate">
                        {mode === 'him'
                          ? CHARACTER_NAMES.him.name
                          : mode === 'her'
                            ? CHARACTER_NAMES.her.name
                            : `${CHARACTER_NAMES.him.name} & ${CHARACTER_NAMES.her.name}`}
                      </p>
                      <p className="text-xs font-mono text-white/75 truncate">
                        {typingSpeaker === 'him'
                          ? chatLab.typingTextHim
                          : typingSpeaker === 'her'
                            ? chatLab.typingTextHer
                            : chatLab.statusSubtitles[mode]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Message Thread */}
                <div
                  ref={scrollContainerRef}
                  role="log"
                  aria-label={chatLab.threadLabel}
                  tabIndex={0}
                  aria-live="polite"
                  className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-[#0D0F16]"
                >
                  {messages.length === 0 && !typingSpeaker ? (
                    <div className="h-full flex flex-col items-center justify-center text-center px-6">
                      <DuoEmblem className="w-12 h-12 mb-3 opacity-80" />
                      <p className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
                        {chatLab.emptyStateTitle}
                      </p>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                        {chatLab.emptyStateBody}
                      </p>
                    </div>
                  ) : (
                    <AnimatePresence initial={false}>
                      {messages.map((msg, index) => {
                        const isUser = msg.sender === 'user';
                        const isHer = msg.sender === 'her';

                        return (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.22 }}
                            className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                          >
                            {!isUser && mode === 'duo' && (
                              <span
                                className={`text-[10px] font-mono font-bold mb-1 px-1 ${
                                  isHer
                                    ? 'text-pink-600 dark:text-pink-400'
                                    : 'text-blue-700 dark:text-blue-400'
                                }`}
                              >
                                {msg.author}
                              </span>
                            )}

                            <div
                              className={`max-w-[82%] [overflow-wrap:anywhere] rounded-2xl px-4 py-2.5 text-sm leading-snug shadow-xs ${
                                isUser
                                  ? 'rounded-br-sm bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-950 font-medium'
                                  : isHer
                                    ? 'rounded-bl-sm bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold'
                                    : 'rounded-bl-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 font-mono font-semibold'
                              }`}
                            >
                              {msg.text}
                            </div>

                            {/* Hidden Softness Subtext Reveal */}
                            {!isUser && showSubtext && msg.subtext && (
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className={`mt-1 max-w-[82%] text-[11px] rounded-xl px-3 py-1.5 border ${
                                  isHer
                                    ? 'bg-pink-50 dark:bg-pink-950/60 text-rose-900 dark:text-pink-200 border-pink-200 dark:border-pink-800'
                                    : 'bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-800'
                                }`}
                              >
                                <span className="font-mono font-bold uppercase mr-1">{chatLab.subtextPrefix}</span>
                                {msg.subtext}
                              </motion.p>
                            )}
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  )}

                  {/* Typing Indicator Bubble */}
                  {typingSpeaker && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start"
                    >
                      <div
                        className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl rounded-bl-sm border ${
                          typingSpeaker === 'her'
                            ? 'bg-pink-50 dark:bg-pink-950/60 border-pink-200 dark:border-pink-800'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <TypingDots tone={typingSpeaker} size="sm" />
                      </div>
                    </motion.div>
                  )}
                </div>

                <form onSubmit={handleSubmit}
                  className="px-4 py-2 bg-white dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800 flex items-center gap-2">
                  <input
                    id="chat-lab-message"
                    name="message"
                    type="text"
                    value={draft}
                    onChange={event => setDraft(event.target.value)}
                    maxLength={240}
                    autoComplete="off"
                    aria-label={chatLab.phoneInputPlaceholder}
                    placeholder={chatLab.phoneInputPlaceholder}
                    className="min-w-0 flex-1 px-2 py-2 rounded-lg text-base placeholder:text-slate-500 dark:placeholder:text-slate-400"
                  />
                  <button type="submit" aria-label={chatLab.sendLabel}
                    disabled={!draft.trim() || Boolean(next)}
                    className="size-10 rounded-full bg-blue-700 text-white inline-flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-default">
                    <Send className="size-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
