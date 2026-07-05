import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Scan, Beaker, FileSearch, Users } from 'lucide-react';

const steps = [
  { num: '01', title: 'Data ingestion', body: 'Product packaging is uploaded, scanned, or pulled from a public registry. OCR extracts every visible text element — ingredients, claims, nutrition, certifications, regulatory codes.', icon: Scan },
  { num: '02', title: 'Ingredient parsing', body: 'Each ingredient is tokenized, matched against the ISO INS additive registry, and cross-referenced with EFSA, FDA, FSSAI, and academic toxicology databases.', icon: Beaker },
  { num: '03', title: 'Claim verification', body: 'Marketing claims from the front-of-pack are compared against the actual composition. Discrepancies — quantitative and semantic — are logged.', icon: FileSearch },
  { num: '04', title: 'Harm scoring', body: 'A weighted composite score is generated from additive risk, sugar/salt/fat load, ultra-processing markers, and claim deviation. The score is transparent and reproducible.', icon: ShieldCheck },
  { num: '05', title: 'Human review', body: 'Flagged products go through a two-analyst human review before publication. All AI outputs remain traceable to their source citations.', icon: Users },
];

const safeguards = [
  { title: 'Explainable outputs', body: 'Every verdict traces back to specific ingredients and specific citations. No black boxes.' },
  { title: 'No defamation', body: 'We never assert what we cannot substantiate. Uncertain findings are labeled uncertain.' },
  { title: 'Minimum data', body: 'We store the minimum user data required to operate. We do not sell it. We do not advertise on it.' },
  { title: 'Trusted-source whitelist', body: 'AI is grounded in a curated whitelist of peer-reviewed and regulatory sources. Not the open web.' },
];

export default function HowItWorks() {
  return (
    <div id="page_how-it-works" className="pt-32 md:pt-40 bg-paper min-h-screen">
      <section id="how_hero" className="pb-16 md:pb-24">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">/METHODOLOGY</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">How it works</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-ink mb-10 max-w-5xl">
                A five-step forensic <em className="italic text-stamp">pipeline</em> from package to verdict.
              </h1>
              <p className="text-xl md:text-2xl text-ink/75 max-w-3xl font-extralight leading-snug">
                Every result on Truth Bite comes from a documented, reproducible pipeline. No AI magic. No proprietary black boxes. Just structured research turned into fast, plain-language answers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how_timeline" className="py-16 md:py-24 bg-ink text-paper">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="space-y-6">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ x: 6 }}
                    className="grid grid-cols-12 gap-6 border-b border-carbon pb-6 group"
                  >
                    <div className="col-span-2 md:col-span-1">
                      <div className="font-mono text-3xl md:text-5xl text-stamp font-medium">{step.num}</div>
                    </div>
                    <div className="col-span-10 md:col-span-1 flex md:justify-center pt-2">
                      <step.icon className="w-8 h-8 text-manila" />
                    </div>
                    <div className="col-span-12 md:col-span-10">
                      <h3 className="font-display text-3xl md:text-4xl text-paper leading-tight mb-3">{step.title}</h3>
                      <p className="text-lg text-paper/75 max-w-3xl font-extralight leading-relaxed">{step.body}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how_safeguards" className="py-16 md:py-24 bg-paper">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 mb-10">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">/SAFEGUARDS</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Trust Rules</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.02] text-ink max-w-3xl">
                Four rules we <em className="italic text-stamp">never</em> bend.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {safeguards.map((s, i) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="border-l-4 border-stamp border-t border-r border-b border-ink/10 p-8 bg-manila/10 h-full"
                  >
                    <h4 className="font-display text-2xl md:text-3xl text-ink mb-3 leading-tight">{s.title}</h4>
                    <p className="text-lg text-ink/70 font-extralight leading-relaxed">{s.body}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how_sources" className="py-16 md:py-24 bg-manila/30">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">/SOURCES</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Whitelist</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-ink mb-10 max-w-3xl leading-tight">
                Grounded in real regulators and real science.
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['EFSA', 'FDA', 'FSSAI', 'WHO', 'Codex Alimentarius', 'PubMed', 'Cochrane Reviews', 'JECFA'].map((src) => (
                  <div key={src} className="border-2 border-ink/20 bg-paper p-6 text-center hover:border-ink transition-colors">
                    <div className="font-display text-2xl text-ink">{src}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
