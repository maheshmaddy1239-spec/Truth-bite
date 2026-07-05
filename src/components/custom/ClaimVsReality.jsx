import React from 'react';
import { motion } from 'motion/react';

export default function ClaimVsReality({ claim, reality, index = 0 }) {
  return (
    <motion.div
      id={`claim-vs-reality-${index}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      className="grid grid-cols-1 md:grid-cols-2 border border-ink/20 bg-paper overflow-hidden"
    >
      {/* Marketing claim side */}
      <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-ink/20 bg-paper relative">
        <div className="absolute top-4 right-4 font-mono text-xs uppercase tracking-[0.3em] text-dust">
          THEY SAID
        </div>
        <div className="font-display text-6xl text-manila leading-none mb-2">"</div>
        <p className="font-display italic text-2xl md:text-3xl leading-tight text-ink">
          {claim}
        </p>
      </div>

      {/* Reality side */}
      <div className="p-8 md:p-10 bg-ink text-paper relative">
        <div className="absolute top-4 right-4 font-mono text-xs uppercase tracking-[0.3em] text-stamp">
          ACTUALLY
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-dust mb-4">// verified breakdown</div>
        <div className="space-y-3">
          {reality.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
              className="flex items-start gap-3"
            >
              <span className="font-mono text-stamp text-lg mt-1">→</span>
              <div className="flex-1">
                {item.redacted ? (
                  <motion.span
                    initial={{ width: 0 }}
                    whileInView={{ width: 'auto' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.15 }}
                    className="inline-block bg-stamp text-stamp px-2 mr-1"
                  >
                    {item.redacted}
                  </motion.span>
                ) : null}
                <span className="text-lg text-paper">{item.text}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
