import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { investigations } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export default function Investigations() {
  const featured = investigations[0];
  const rest = investigations.slice(1);

  return (
    <div id="page_investigations" className="pt-32 md:pt-40 bg-paper min-h-screen">
      {/* Hero */}
      <section id="investigations_hero" className="pb-16 md:pb-24">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">/INVESTIGATIONS</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">The Desk</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-ink mb-10 max-w-5xl">
                Long-form investigations into the <em className="italic text-stamp">systemic patterns</em> of packaged food marketing.
              </h1>
              <p className="text-xl md:text-2xl text-ink/75 max-w-3xl font-extralight leading-snug">
                Every story below is the result of weeks of ingredient audits, regulatory research, and industry cross-referencing. No sponsored content. No advertorials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section id="investigations_featured" className="pb-16 md:pb-24 relative overflow-visible">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative border-2 border-ink bg-ink overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative aspect-video lg:aspect-auto lg:h-full min-h-[400px]">
                    <img src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-ink via-ink/30 to-transparent" />
                    <div className="absolute top-6 left-6 border-2 border-stamp text-stamp px-3 py-1 font-mono text-xs uppercase tracking-widest bg-ink/70">
                      Featured · CASE #{featured.caseNumber}
                    </div>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="font-mono text-lg text-stamp mb-4">
                      {new Date(featured.date).toLocaleDateString('en-US', { day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase()}
                    </div>
                    <h2 className="font-display text-3xl md:text-5xl text-paper leading-[1.05] mb-6">
                      {featured.title}
                    </h2>
                    <p className="text-xl text-paper/75 leading-relaxed font-extralight mb-8">{featured.excerpt}</p>
                    <button className="inline-flex items-center gap-3 self-start px-6 py-3 <parameter name="filePath">src/pages/Investigations.jsx</parameter>
 border-2 border-paper text-paper hover:bg-stamp hover:border-stamp transition-colors text-lg group">
                      Read the investigation
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline grid */}
      <section id="investigations_grid" className="pb-24 md:pb-32">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 mb-10">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-end justify-between border-t border-ink/20 pt-6">
                <h3 className="font-display text-3xl md:text-4xl text-ink">Archive</h3>
                <div className="font-mono text-lg text-dust">{rest.length} more stories</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((inv, i) => (
                  <motion.article
                    key={inv.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    whileHover={{ y: -6 }}
                    className="border-2 border-ink/20 hover:border-ink bg-paper h-full flex flex-col transition-colors group"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-manila/30 relative">
                      <img src={inv.image} alt={inv.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-3 left-3 font-mono text-xs uppercase tracking-widest text-paper bg-ink/70 px-2 py-1">
                        CASE #{inv.caseNumber}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="font-mono text-lg text-stamp mb-3">
                        {new Date(inv.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()}
                      </div>
                      <h4 className="font-display text-2xl md:text-3xl text-ink leading-tight mb-4">{inv.title}</h4>
                      <p className="text-lg text-ink/70 leading-relaxed font-extralight flex-1">{inv.excerpt}</p>
                      <div className="mt-6 pt-4 border-t border-ink/10 flex items-center justify-between">
                        <span className="font-mono text-lg text-dust">8 min read</span>
                        <span className="inline-flex items-center gap-1 text-ink group-hover:text-stamp transition-colors text-lg">
                          Read <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="investigations_cta" className="bg-ink text-paper py-20 md:py-28">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <h3 className="font-display text-4xl md:text-5xl leading-tight max-w-2xl">
                  Have a tip? A product you want investigated?
                </h3>
                <p className="mt-4 text-lg text-paper/75 font-extralight">We read every submission.</p>
              </div>
              <Link to="/about" className="inline-flex items-center gap-3 border-2 border-paper text-paper px-8 py-4 hover:bg-stamp hover:border-stamp transition-colors text-lg group whitespace-nowrap">
                Submit a tip <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
