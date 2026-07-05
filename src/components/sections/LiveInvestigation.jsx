import React from 'react';
import { motion } from 'motion/react';
import CountUp from '../ui/count-up.jsx';

export default function LiveInvestigation() {
  return (
    <section id="home_live-investigation" className="relative bg-ink text-paper py-24 md:py-32 overflow-visible tear-bottom">
      {/* Vertical label */}
      <div className="absolute right-4 top-24 rotate-90 origin-top-right z-10 pointer-events-none hidden md:block">
        <span className="font-mono text-xs uppercase tracking-[0.4em] text-manila/50">LIVE DATA · UPDATED HOURLY</span>
      </div>
      {/* Sticker */}
      <div className="absolute top-8 left-4 md:left-auto md:right-24 -rotate-3 z-20">
        <div className="border-2 border-stamp text-stamp px-3 py-1 font-mono text-xs uppercase tracking-widest bg-ink">
          ● Live · Updated hourly
        </div>
      </div>

      <div className="max-w-[2400px] mx-auto">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-16"
            >
              <span className="font-mono text-lg text-stamp">02/</span>
              <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-manila">Investigation Feed</span>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="border-t-2 border-stamp pt-6"
              >
                <div className="font-mono text-5xl md:text-7xl text-paper font-medium">
                  <CountUp to={12847} separator="," duration={2.5} />
                </div>
                <div className="mt-3 font-display text-xl text-paper">Products analyzed</div>
                <div className="mt-2 font-mono text-lg text-manila">Across 47 categories</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="border-t-2 border-stamp pt-6"
              >
                <div className="font-mono text-5xl md:text-7xl text-stamp font-medium">
                  <CountUp to={3421} separator="," duration={2.8} />
                </div>
                <div className="mt-3 font-display text-xl text-paper">Misleading claims flagged</div>
                <div className="mt-2 font-mono text-lg text-manila">26.6% of all products</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="border-t-2 border-stamp pt-6"
              >
                <div className="font-mono text-5xl md:text-7xl text-paper font-medium">
                  <CountUp to={214} duration={2.2} />
                </div>
                <div className="mt-3 font-display text-xl text-paper">Additives of concern</div>
                <div className="mt-2 font-mono text-lg text-manila">Cross-referenced daily</div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-16 pt-8 border-t border-carbon"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <p className="text-xl md:text-2xl text-paper/85 max-w-2xl font-extralight leading-snug">
                  Our AI cross-references ingredient lists against regulatory databases across the EU, US, UK, and India in near-realtime.
                </p>
                <div className="font-mono text-lg text-manila">
                  Last scan: 4 minutes ago
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
