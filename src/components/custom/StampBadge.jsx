import React from 'react';
import { motion } from 'motion/react';

const variants = {
  MISLEADING: { color: '#D93A26', border: '#D93A26' },
  REJECTED: { color: '#D93A26', border: '#D93A26' },
  FLAGGED: { color: '#D93A26', border: '#D93A26' },
  CAUTION: { color: '#C4B896', border: '#8B7F6B' },
  UNVERIFIED: { color: '#8B7F6B', border: '#8B7F6B' },
  VERIFIED: { color: '#4A7C59', border: '#4A7C59' },
};

export default function StampBadge({ label = 'MISLEADING', rotate = -8, size = 'md', caseNumber }) {
  const v = variants[label] || variants.MISLEADING;
  const sizeClasses = {
    sm: 'text-lg px-3 py-1 border-2',
    md: 'text-xl px-5 py-2 border-[3px]',
    lg: 'text-3xl md:text-4xl px-8 py-3 border-4',
  };
  return (
    <motion.div
      initial={{ scale: 0, rotate: rotate + 20, opacity: 0 }}
      whileInView={{ scale: 1, rotate, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.87, 0, 0.13, 1] }}
      className={`inline-flex flex-col items-center font-display font-medium tracking-widest stamp-shadow ${sizeClasses[size]}`}
      style={{
        color: v.color,
        borderColor: v.border,
        borderStyle: 'solid',
      }}
    >
      <span className="leading-none">{label}</span>
      {caseNumber && (
        <span className="font-mono text-[10px] tracking-normal mt-1 opacity-70">CASE #{caseNumber}</span>
      )}
    </motion.div>
  );
}
