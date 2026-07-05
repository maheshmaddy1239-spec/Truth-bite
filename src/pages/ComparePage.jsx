import React, { useState } from 'react';
import { motion } from 'motion/react';
import { products } from '@/data/products';
import { ArrowLeftRight } from 'lucide-react';
import StampBadge from '../components/custom/StampBadge.jsx';
import HarmScoreMeter from '../components/custom/HarmScoreMeter.jsx';

export default function ComparePage() {
  const [leftSlug, setLeftSlug] = useState('snacko-crunch');
  const [rightSlug, setRightSlug] = useState('crispo-flakes');
  const left = products.find((p) => p.slug === leftSlug);
  const right = products.find((p) => p.slug === rightSlug);

  const rows = [
    { label: 'Verdict', fn: (p) => p.verdict },
    { label: 'Harm score', fn: (p) => p.harmScore },
    { label: 'Category', fn: (p) => p.category },
    { label: 'Ingredients flagged', fn: (p) => p.ingredients.filter((i) => i.risk === 'avoid').length },
    { label: 'Marketing claims', fn: (p) => p.reality.length },
    { label: 'Case number', fn: (p) => `#${p.caseNumber}` },
  ];

  return (
    <div id="page_compare" className="pt-32 md:pt-40 bg-paper min-h-screen">
      <section id="compare_hero" className="pb-16">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">/COMPARE</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Side by Side</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl leading-[0.95] text-ink mb-8 max-w-4xl">
                Two products. One <em className="italic text-stamp">unflinching</em> comparison.
              </h1>
              <p className="text-xl md:text-2xl text-ink/75 max-w-3xl font-extralight leading-snug">
                Pick any two products. See how they stack up on ingredients, marketing claims, and our overall harm score.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="compare_selector" className="pb-16">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-start-2 md:col-span-5 px-4 md:px-0">
              <label className="font-mono text-xs uppercase tracking-widest text-dust mb-2 block">Product A</label>
              <select
                value={leftSlug}
                onChange={(e) => setLeftSlug(e.target.value)}
                className="w-full p-4 border-2 border-ink bg-paper text-ink text-lg font-display outline-none focus:border-stamp"
              >
                {products.map((p) => (
                  <option key={p.slug} value={p.slug}>{p.name} — {p.brand}</option>
                ))}
              </select>
            </div>
            <div className="col-span-12 md:col-span-5 md:col-start-7 lg:col-start-7 lg:col-span-5 px-4 md:px-0">
              <label className="font-mono text-xs uppercase tracking-widest text-dust mb-2 block">Product B</label>
              <select
                value={rightSlug}
                onChange={(e) => setRightSlug(e.target.value)}
                className="w-full p-4 border-2 border-ink bg-paper text-ink text-lg font-display outline-none focus:border-stamp"
              >
                {products.map((p) => (
                  <option key={p.slug} value={p.slug}>{p.name} — {p.brand}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {left && right && (
        <>
          <section id="compare_visual" className="pb-16">
            <div className="max-w-[2400px] mx-auto">
              <div className="grid grid-cols-12 gap-6">
                {[left, right].map((p, idx) => (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`col-span-12 md:col-span-5 ${idx === 0 ? 'md:col-start-2' : 'md:col-start-7 lg:col-start-7 lg:col-span-5'} px-4 md:px-0`}
                  >
                    <div className="border-2 border-ink bg-paper p-6 h-full">
                      <div className="aspect-[4/3] overflow-hidden bg-manila/30 relative mb-6">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3">
                          <StampBadge label={p.verdict} rotate={-6} size="sm" />
                        </div>
                      </div>
                      <div className="font-mono text-xs uppercase tracking-widest text-dust mb-1">{p.category}</div>
                      <h3 className="font-display text-3xl text-ink leading-tight mb-1">{p.name}</h3>
                      <div className="text-lg text-dust mb-6">{p.brand}</div>
                      <div className="flex justify-center pt-6 border-t border-ink/10">
                        <HarmScoreMeter score={p.harmScore} label="HARM SCORE" size={160} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* VS badge */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 mt-[-200px] pointer-events-none">
                <div className="w-16 h-16 bg-stamp text-paper flex items-center justify-center border-4 border-paper">
                  <ArrowLeftRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </section>

          <section id="compare_table" className="py-16 bg-ink text-paper">
            <div className="max-w-[2400px] mx-auto">
              <div className="grid grid-cols-12 mb-8">
                <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-mono text-lg text-stamp">01/</span>
                    <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-manila">Diff Table</span>
                  </div>
                  <h3 className="font-display text-4xl md:text-5xl leading-tight">The head-to-head.</h3>
                </div>
              </div>
              <div className="grid grid-cols-12">
                <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
                  <div className="border-2 border-carbon">
                    {rows.map((row, i) => (
                      <div key={row.label} className={`grid grid-cols-3 border-b border-carbon last:border-b-0 ${i % 2 === 0 ? 'bg-ink' : 'bg-carbon/30'}`}>
                        <div className="p-5 font-mono text-xs md:text-lg uppercase tracking-widest text-manila border-r border-carbon">{row.label}</div>
                        <div className="p-5 font-display text-xl md:text-2xl text-paper border-r border-carbon">{row.fn(left)}</div>
                        <div className="p-5 font-display text-xl md:text-2xl text-paper">{row.fn(right)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="compare_verdict" className="py-24 md:py-32">
            <div className="max-w-[2400px] mx-auto">
              <div className="grid grid-cols-12">
                <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 lg:col-start-2 lg:col-span-8 md:px-0">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-mono text-lg text-stamp">02/</span>
                    <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Editorial Verdict</span>
                  </div>
                  <h3 className="font-display text-4xl md:text-6xl leading-[1.02] text-ink">
                    {left.harmScore > right.harmScore
                      ? <><em className="italic text-stamp">{right.name}</em> is the less-worse of the two — by {left.harmScore - right.harmScore} harm points.</>
                      : left.harmScore < right.harmScore
                      ? <><em className="italic text-stamp">{left.name}</em> is the less-worse of the two — by {right.harmScore - left.harmScore} harm points.</>
                      : <>Both products carry the same harm score. Neither wins.</>}
                  </h3>
                  <p className="mt-8 text-xl text-ink/75 max-w-2xl font-extralight leading-snug">
                    Neither result endorses the winner. A lower harm score is not a recommendation — it is a comparison. Whole foods, when available, outperform every ultra-processed product in this catalog.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
