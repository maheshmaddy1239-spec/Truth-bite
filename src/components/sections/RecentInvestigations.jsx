import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { FocusCards } from '../ui/focus-cards.jsx';
import { investigations } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export default function RecentInvestigations() {
  const cards = investigations.slice(0, 6).map((inv) => ({
    title: inv.title,
    src: inv.image,
    caseNumber: `CASE #${inv.caseNumber}`,
    date: new Date(inv.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase(),
    href: `/investigations`,
  }));

  return (
    <section id="home_recent-investigations" className="relative bg-paper py-24 md:py-32 overflow-visible">
      <div className="max-w-[2400px] mx-auto">
        <div className="grid grid-cols-12 mb-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">05/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Recent Investigations</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.02] text-ink max-w-2xl">
                The <em className="italic text-stamp">stories</em> the industry hopes you'll skip.
              </h2>
            </div>
            <Link
              to="/investigations"
              className="inline-flex items-center gap-2 text-ink text-lg hover:text-stamp transition-colors border-b border-ink hover:border-stamp pb-1 group whitespace-nowrap"
            >
              View all investigations
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Cards bleed to viewport */}
      <div className="px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <FocusCards cards={cards.slice(0, 3)} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4"
        >
          <FocusCards cards={cards.slice(3, 6)} />
        </motion.div>
      </div>
    </section>
  );
}
