import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function HeroEntrance({ onComplete }) {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 2000);
    const t3 = setTimeout(() => setPhase(3), 3200);
    const t4 = setTimeout(() => setPhase(4), 4200);
    const t5 = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 5000);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="global_hero-entrance"
          className="fixed inset-0 z-[9999] bg-ink overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Red ink layer behind */}
          <motion.div
            className="absolute inset-0 bg-stamp"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          />
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0, scale: 0.5, rotate: -12 }}
            animate={{
              opacity: phase >= 2 ? 1 : 0,
              scale: phase >= 2 ? 1 : 0.5,
              rotate: phase >= 2 ? -8 : -12,
            }}
            transition={{ duration: 0.5, ease: [0.87, 0, 0.13, 1] }}
          >
            <span className="font-display font-medium text-paper text-[18vw] leading-none tracking-tight">
              MISLEADING
            </span>
          </motion.div>

          {/* Top half of label (peels up) */}
          <motion.div
            className="absolute inset-0 bg-paper paper-texture"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 48%, 52% 52%, 0 48%)',
              transformOrigin: 'top center',
            }}
            initial={{ y: 0, rotate: 0 }}
            animate={{
              y: phase >= 2 ? '-110%' : 0,
              rotate: phase >= 2 ? -6 : 0,
            }}
            transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8">
              <div className="font-mono text-xs md:text-lg text-dust tracking-[0.4em] uppercase mb-4">
                Nutrition Label · Front
              </div>
              <div className="font-display font-medium text-ink text-[10vw] md:text-[8vw] leading-none text-center">
                SNACKO CRUNCH
              </div>
              <div className="font-display italic text-stamp text-2xl md:text-4xl mt-4">
                100% Natural · Heart Healthy
              </div>
            </div>
          </motion.div>

          {/* Bottom half of label (peels down) */}
          <motion.div
            className="absolute inset-0 bg-paper paper-texture"
            style={{
              clipPath: 'polygon(0 48%, 52% 52%, 100% 48%, 100% 100%, 0 100%)',
              transformOrigin: 'bottom center',
            }}
            initial={{ y: 0, rotate: 0 }}
            animate={{
              y: phase >= 2 ? '110%' : 0,
              rotate: phase >= 2 ? 4 : 0,
            }}
            transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8">
              <div className="font-display italic text-stamp text-2xl md:text-4xl">
                Sugar Free · Low Fat
              </div>
              <div className="font-mono text-xs md:text-lg text-dust tracking-[0.4em] uppercase mt-4">
                Marketing Claims · Verso
              </div>
            </div>
          </motion.div>

          {/* Diagonal slash line */}
          <motion.div
            className="absolute top-1/2 left-0 w-full h-[2px] bg-ink origin-left"
            style={{ rotate: '-8deg' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: phase >= 1 ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.87, 0, 0.13, 1] }}
          />

          {/* Final wash to reveal */}
          <motion.div
            className="absolute inset-0 bg-ink"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 4 ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          />

          {/* Bottom text */}
          <motion.div
            className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 3 && phase < 4 ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="font-mono text-paper text-lg tracking-[0.3em] uppercase">
              Truth Bite · Est. Now
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
