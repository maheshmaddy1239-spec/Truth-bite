import React from 'react';
import { motion } from 'motion/react';
import TextGenerateEffect from '../ui/text-generate-effect.jsx';

export default function Manifesto() {
  return (
    <section id="home_manifesto" className="relative bg-paper py-24 md:py-40 overflow-visible">
      {/* Counterweight red slash */}
      <div
        className="absolute top-0 right-0 h-full w-[55vw] bg-stamp/[0.05]"
        style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)' }}
      />
      {/* Vertical section label */}
      <div className="absolute left-4 top-24 -rotate-90 origin-top-left z-10 pointer-events-none hidden md:block">
        <span className="font-mono text-xs uppercase tracking-[0.4em] text-dust/60">SECTION 01 // MANIFESTO</span>
      </div>
      {/* Massive floating number */}
      <div className="absolute -right-4 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block">
        <span className="font-display italic text-[20rem] leading-none text-stamp/10 select-none">01</span>
      </div>

      <div className="max-w-[2400px] mx-auto relative z-10">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-6 lg:col-start-2 lg:col-span-6 md:px-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-10"
            >
              <span className="font-mono text-lg text-stamp">01/</span>
              <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">The Manifesto</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
              className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.02] text-ink mb-10 max-w-3xl"
            >
              A packaged food label is a{' '}
              <span className="italic text-stamp">marketing document</span>
              , not a nutritional one.
            </motion.h2>

            <TextGenerateEffect
              words="For every calorie printed on the front, there is a chemical, a claim, a regulatory loophole, a study conveniently omitted. We built Truth Bite because reading the truth of what you eat should not require a chemistry degree, a subscription, or an act of faith. Type in a product. See what our AI actually found."
              className="text-xl md:text-2xl text-ink/75 leading-relaxed max-w-2xl font-extralight"
              duration={0.4}
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex items-center gap-6 pt-8 border-t border-ink/20 max-w-xl"
            >
              <div className="font-display italic text-2xl text-ink">— The Editors</div>
              <div className="flex-1 h-[1px] bg-ink/20" />
              <div className="font-mono text-xs md:text-lg text-dust">Nov 2024</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
