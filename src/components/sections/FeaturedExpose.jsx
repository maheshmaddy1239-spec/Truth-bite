import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import ClaimVsReality from '../custom/ClaimVsReality.jsx';
import StampBadge from '../custom/StampBadge.jsx';
import { ArrowRight } from 'lucide-react';

export default function FeaturedExpose() {
  return (
    <section id="home_featured-expose" className="relative bg-manila/30 py-24 md:py-32 overflow-visible paper-texture">
      <div className="max-w-[2400px] mx-auto">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-4 mb-6"
                >
                  <span className="font-mono text-lg text-stamp">04/</span>
                  <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Featured Exposé · Case #047</span>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.02] text-ink max-w-3xl"
                >
                  When the label says one thing, and the <em className="italic text-stamp">reality</em> says another.
                </motion.h2>
              </div>

              <div className="relative">
                <StampBadge label="MISLEADING" rotate={-8} size="lg" caseNumber="047" />
              </div>
            </div>

            <ClaimVsReality
              claim="Made with real fruit and whole grains. Naturally sweetened. Part of a healthy breakfast."
              reality={[
                { redacted: '0.4%', text: 'fruit puree by weight — visible as trace flavoring.' },
                { text: 'Primary sweetener: high-fructose corn syrup (23% by weight).' },
                { redacted: '"Whole grain"', text: 'refers to 4% oat flour blended into a maize-starch base.' },
                { text: '3 artificial colorants flagged in EU regulatory studies.' },
              ]}
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="font-mono text-lg text-dust">
                Product: <span className="text-ink">Snacko Crunch</span> · Brand: <span className="text-ink">Snacko Foods Ltd</span>
              </div>
              <Link
                to="/product/snacko-crunch"
                className="inline-flex items-center gap-2 text-ink text-lg hover:text-stamp border-b border-ink hover:border-stamp pb-1 transition-colors group"
              >
                Read full breakdown
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
