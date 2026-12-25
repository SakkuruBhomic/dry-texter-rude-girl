import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Animated 3-dot typing indicator parameterized by character tone.
 * Automatically disables bounce loops when prefers-reduced-motion is active.
 */
export function TypingDots({ tone = 'him', size = 'md' }) {
  const shouldReduceMotion = useReducedMotion();
  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';
  const dotColor =
    tone === 'her'
      ? 'bg-pink-600 dark:bg-pink-400'
      : 'bg-blue-600 dark:bg-blue-400';

  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className={`${dotSize} rounded-full ${dotColor}`}
          animate={
            shouldReduceMotion
              ? { opacity: 0.7 }
              : {
                  y: [0, -4, 0],
                  opacity: [0.4, 1, 0.4],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 0.85,
                  repeat: Infinity,
                  delay: index * 0.16,
                  ease: 'easeInOut',
                }
          }
        />
      ))}
    </span>
  );
}
