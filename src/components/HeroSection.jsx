import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CheckCheck, RotateCcw, Heart, ArrowDown } from 'lucide-react';
import { MrKAvatar, MsAttitudeAvatar } from './CharacterAvatars';
import { TypingDots } from './TypingDots';
import { portfolioConfig } from '../data/portfolioConfig';
import './hero.css';

const { hero } = portfolioConfig;

function Portrait({ side }) {
  const calm = side === 'him';
  const Avatar = calm ? MrKAvatar : MsAttitudeAvatar;

  return (
    <div className="portrait">
      <Avatar showBadge={false} className="w-full h-full" />
      <svg className="doodles" viewBox="0 0 400 200" aria-hidden="true"
        fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {calm ? (
          <>
            <path d="M9 150C75 182 91 117 58 120C31 124 59 167 92 99" strokeDasharray="2 8" />
            <path d="M51 81L114 48L87 102L78 85Z" fill="white" />
            <path d="M78 85L114 48L71 80L68 97L79 87" fill="#92bcff" />
            <path d="M301 129l7 1-8 9 9 1m9-24 13-2-11 16 15-2m4-38 21-5-15 26 23-5" strokeWidth="4" />
          </>
        ) : (
          <>
            <path d="M72 28L38 83L68 79L55 122L108 56L76 61L97 25Z" fill="#ffe24f" stroke="#161427" />
            <path d="M37 118L21 137M53 134L49 148M27 105L13 109" strokeWidth="5" />
            <path d="M315 131C300 106 278 135 330 161C363 110 322 106 315 131Z" fill="#ff5797" stroke="#161427" />
            <path d="M359 88Q358 104 343 107Q359 108 361 125Q362 108 376 105Q360 104 359 88Z" fill="#ffe24f" stroke="#161427" />
          </>
        )}
      </svg>
      <span className="quip" aria-hidden="true">{hero[side].quip}</span>
    </div>
  );
}

function SampleChat({ side }) {
  const person = hero[side];
  const reduced = useReducedMotion();
  const steps = person.typingSequence || [];
  const [step, setStep] = useState(reduced ? steps.length : 0);
  const [decoded, setDecoded] = useState(false);
  const phase = steps[step];

  useEffect(() => {
    if (!phase) return;
    const timer = setTimeout(() => setStep(step + 1), reduced ? 450 : 1250);
    return () => clearTimeout(timer);
  }, [step, phase, reduced]);

  return (
    <div className="sample-chat">
      <div className="flex items-center justify-between gap-2 text-xs font-mono">
        <span className="font-bold">{person.handle}</span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-emerald-500" />
          {person.statusChip}
        </span>
      </div>
      <div className="sample-prompt">
        {hero.incomingPrompt}
        <CheckCheck size={16} aria-hidden="true" />
      </div>
      <div className="sample-replies" aria-live="polite">
        {phase ? (
          <div className="flex items-center gap-3 text-sm font-medium">
            <TypingDots /> {phase}
          </div>
        ) : person.replies.map((text) => (
          <p key={text} className="sample-reply">{text}</p>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
        <button type="button" className="flex gap-1.5 items-center py-2 cursor-pointer hover:underline"
          aria-expanded={decoded} onClick={() => setDecoded(!decoded)}>
          <Heart size={15} fill={decoded ? 'currentColor' : 'none'} aria-hidden="true" />
          {decoded ? hero.hideLabel : hero.revealLabel}
        </button>
        {steps.length ? (
          <button type="button" onClick={() => setStep(phase ? steps.length : 0)}
            className="flex items-center gap-1.5 py-2 cursor-pointer hover:underline">
            {!phase && <RotateCcw size={14} aria-hidden="true" />}
            {phase ? person.skipLabel : person.replayLabel}
          </button>
        ) : <span className="font-mono font-normal">{person.replyBadge}</span>}
      </div>
      {decoded && <p className="text-sm pb-2 italic">{person.secretCaption}</p>}
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="showdown" aria-labelledby="intro-title">
      <h1 id="intro-title" className="sr-only">{portfolioConfig.siteMeta.title}</h1>
      {['him', 'her'].map((side) => (
        <article key={side} className={`contender ${side}`}>
          <div className="intro-profile">
            <Portrait side={side} />
            <div>
              <p className="archetype">{hero[side].archetype}</p>
              <h2>{hero[side].name}</h2>
            </div>
            <p className="tagline">{hero[side].tagline}</p>
          </div>
          <SampleChat side={side} />
          {side === 'him' && <span className="versus" aria-hidden="true">{hero.bridgeBadge}</span>}
        </article>
      ))}
      <a href="#about" className="meet-link">
        {hero.scrollCta} <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
