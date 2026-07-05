import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ArrowRight } from 'lucide-react';
import { MovingBorderButton } from '../ui/moving-border.jsx';

export default function SearchCTA() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    navigate(`/search${query ? `?q=${encodeURIComponent(query)}` : ''}`);
  };

  return (
    <section id="home_cta" className="relative bg-ink text-paper py-32 md:py-40 overflow-visible">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-40"
        animate={{
          background: [
            'radial-gradient(ellipse at 20% 30%, rgba(217,58,38,0.35) 0%, transparent 50%)',
            'radial-gradient(ellipse at 80% 70%, rgba(217,58,38,0.35) 0%, transparent 50%)',
            'radial-gradient(ellipse at 20% 30%, rgba(217,58,38,0.35) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      {/* Diagonal slash */}
      <div className="absolute top-8 left-0 w-full h-[1px] bg-stamp origin-left" style={{ transform: 'rotate(-2deg)' }} />

      <div className="max-w-[2400px] mx-auto relative z-10">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 lg:col-start-2 lg:col-span-8 md:px-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="font-mono text-lg text-stamp">07/</span>
              <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-manila">Your Turn</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-paper mb-10"
            >
              Type a product.<br />
              <em className="italic text-stamp">See what's really inside.</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl text-paper/85 max-w-2xl mb-12 font-extralight leading-snug"
            >
              12,847 products already analyzed. Search by brand, category, or product name. Every result is evidence-backed and citation-linked.
            </motion.p>

            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 max-w-2xl mb-8"
            >
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-manila" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try 'Snacko Crunch' or 'protein bar'..."
                  className="w-full pl-12 pr-4 py-4 bg-carbon border-2 border-carbon focus:border-stamp text-paper placeholder:text-manila/60 font-sans text-lg outline-none transition-colors"
                />
              </div>
              <MovingBorderButton type="submit" duration={2500}>
                <span className="flex items-center gap-2 text-lg text-paper">
                  Investigate <ArrowRight className="w-4 h-4" />
                </span>
              </MovingBorderButton>
            </motion.form>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-lg text-manila">Popular:</span>
              {['snacko-crunch', 'crispo-flakes', 'morning-melody', 'zapfizz-cola'].map((slug) => (
                <Link
                  key={slug}
                  to={`/product/${slug}`}
                  className="px-3 py-1.5 border border-manila/40 text-manila hover:border-stamp hover:text-stamp text-lg transition-colors"
                >
                  {slug}
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
