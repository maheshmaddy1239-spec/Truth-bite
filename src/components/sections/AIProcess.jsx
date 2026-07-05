import React from 'react';
import { motion } from 'motion/react';
import ParallaxImage from '../ParallaxImage.jsx';

const steps = [
  {
    num: '01',
    title: 'Parse the packaging',
    body: 'OCR extracts every visible marketing claim, ingredient, nutritional fact, and regulatory certification from the pack.',
  },
  {
    num: '02',
    title: 'Cross-reference the science',
    body: 'Each ingredient is checked against toxicological databases, EU/FDA/FSSAI registers, and peer-reviewed studies.',
  },
  {
    num: '03',
    title: 'Verify the marketing',
    body: 'Every front-of-pack claim is tested against the actual ingredient list. Discrepancies are flagged and explained in plain language.',
  },
];

export default function AIProcess() {
  return (
    <section id="home_ai-process" className="relative bg-paper py-24 md:py-32 overflow-visible">
      {/* Bleeding image left */}
      <div className="relative">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 items-center gap-y-16">
            {/* Left image bleeds edge */}
            <div className="col-span-12 md:col-span-5 relative h-[400px] md:h-[600px] w-full md:w-auto">
              <div className="relative h-full w-full md:w-[60vw] md:max-w-[720px] md:absolute md:left-0 md:top-0">
                <ParallaxImage
                  src="https://content-studio.biela.dev/cover/2400x2800/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273429130.png/editorial-documentary-photograph-of-forensic-food-ingredient-laboratory-bench-with-samples-in-glass-petri-dishes-warm-cream-lighting-scientific-inspection-aesthetic-muted-earthy-palette-allow-only-white-person-european-2400x2800.webp?search_term=laboratory,science,ingredients,analysis,forensic&img_prompt=Editorial+documentary+photograph+of+forensic+food+ingredient+laboratory+bench+with+samples+in+glass+petri+dishes+warm+cream+lighting+scientific+inspection+aesthetic+muted+earthy+palette&w=1200&h=1400&type=image"
                  alt="AI ingredient analysis lab"
                  className="h-full w-full"
                  imgClassName="w-full h-full object-cover"
                  scale={1.8}
                />
                {/* Scanner beam */}
                <motion.div
                  className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-stamp/25 to-transparent pointer-events-none"
                  animate={{ y: ['0%', '600%', '0%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
                {/* Overlay grid */}
                <div className="absolute inset-0 pointer-events-none border border-ink/20" />
                <div className="absolute top-4 left-4 font-mono text-xs uppercase tracking-widest text-paper bg-ink/70 px-2 py-1">SCAN #4721 · ACTIVE</div>
              </div>
            </div>

            <div className="col-span-12 md:col-start-7 md:col-span-6 lg:col-start-7 lg:col-span-5 px-4 md:px-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-4 mb-8"
              >
                <span className="font-mono text-lg text-stamp">03/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Methodology</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.02] text-ink mb-10"
              >
                Three steps. One <em className="text-stamp not-italic font-medium">honest</em> answer.
              </motion.h2>

              <div className="space-y-4">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                    whileHover={{ x: 6, transition: { duration: 0.2 } }}
                    className="slash-corner-tr bg-ink text-paper p-6 md:p-8 group cursor-default"
                  >
                    <div className="flex items-start gap-6">
                      <div className="font-mono text-3xl md:text-4xl text-stamp font-medium">{step.num}</div>
                      <div className="flex-1">
                        <h3 className="font-display text-2xl md:text-3xl mb-2 text-paper">{step.title}</h3>
                        <p className="text-lg text-paper/75 leading-relaxed font-extralight">{step.body}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
