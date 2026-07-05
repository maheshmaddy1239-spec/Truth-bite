import React from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export default function HarmScoreMeter({ score = 72, label = 'HARM SCORE', size = 200 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const clamped = Math.max(0, Math.min(100, score));
  const circumference = 2 * Math.PI * 70;
  const dashOffset = circumference - (clamped / 100) * circumference;

  const color = clamped >= 70 ? '#D93A26' : clamped >= 40 ? '#C4B896' : '#4A7C59';
  const rating = clamped >= 70 ? 'AVOID' : clamped >= 40 ? 'CAUTION' : 'SAFE';

  return (
    <div ref={ref} className="relative inline-flex flex-col items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 200 200" className="-rotate-90">
        <circle cx="100" cy="100" r="70" fill="none" stroke="#C4B896" strokeOpacity="0.3" strokeWidth="10" />
        <motion.circle
          cx="100"
          cy="100"
          r="70"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="butt"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: inView ? dashOffset : circumference }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 8 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="font-mono text-5xl md:text-6xl font-medium text-ink"
        >
          {clamped}
        </motion.div>
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-dust mt-1">{label}</div>
        <div className="font-display text-lg mt-1" style={{ color }}>{rating}</div>
      </div>
    </div>
  );
}
