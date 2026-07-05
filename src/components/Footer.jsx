import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer id="global_footer" className="bg-ink text-paper mt-0 relative overflow-hidden">
      {/* Torn top edge */}
      <div className="absolute -top-6 left-0 right-0 h-8 bg-ink" style={{
        clipPath: 'polygon(0 24px, 6% 0, 14% 20px, 24% 4px, 34% 22px, 46% 8px, 58% 24px, 68% 6px, 78% 22px, 88% 10px, 100% 24px, 100% 100%, 0 100%)',
      }} />

      <div className="max-w-[2400px] mx-auto pt-24 pb-8">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
            {/* Big signature */}
            <div className="mb-16 border-b border-carbon pb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display text-[12vw] md:text-[8vw] leading-[0.9] tracking-tight text-paper"
              >
                Truth<span className="text-stamp italic">.</span>Bite
              </motion.h2>
              <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <p className="font-display text-2xl md:text-3xl max-w-xl leading-tight">
                  Because reading the label shouldn't require a chemistry degree.
                </p>
                <Link
                  to="/search"
                  className="inline-flex items-center gap-3 px-8 py-4 border-2 border-paper text-paper hover:bg-stamp hover:border-stamp transition-all text-lg group"
                >
                  Start investigating
                  <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-dust mb-4">Platform</div>
                <ul className="space-y-3">
                  <li><Link to="/search" className="text-lg hover:text-stamp transition-colors">Search products</Link></li>
                  <li><Link to="/compare" className="text-lg hover:text-stamp transition-colors">Compare</Link></li>
                  <li><Link to="/investigations" className="text-lg hover:text-stamp transition-colors">Investigations</Link></li>
                  <li><Link to="/how-it-works" className="text-lg hover:text-stamp transition-colors">How it works</Link></li>
                </ul>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-dust mb-4">Categories</div>
                <ul className="space-y-3">
                  <li><Link to="/search?cat=cereal" className="text-lg hover:text-stamp transition-colors">Cereals</Link></li>
                  <li><Link to="/search?cat=snacks" className="text-lg hover:text-stamp transition-colors">Snacks</Link></li>
                  <li><Link to="/search?cat=drinks" className="text-lg hover:text-stamp transition-colors">Beverages</Link></li>
                  <li><Link to="/search?cat=dairy" className="text-lg hover:text-stamp transition-colors">Dairy</Link></li>
                </ul>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-dust mb-4">Company</div>
                <ul className="space-y-3">
                  <li><Link to="/about" className="text-lg hover:text-stamp transition-colors">About</Link></li>
                  <li><a href="#" className="text-lg hover:text-stamp transition-colors">Methodology</a></li>
                  <li><a href="#" className="text-lg hover:text-stamp transition-colors">Press</a></li>
                  <li><a href="#" className="text-lg hover:text-stamp transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-dust mb-4">Legal</div>
                <ul className="space-y-3">
                  <li><a href="#" className="text-lg hover:text-stamp transition-colors">Privacy</a></li>
                  <li><a href="#" className="text-lg hover:text-stamp transition-colors">Terms</a></li>
                  <li><a href="#" className="text-lg hover:text-stamp transition-colors">Sources</a></li>
                  <li><a href="#" className="text-lg hover:text-stamp transition-colors">Disclosures</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-carbon pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="font-mono text-lg text-dust">
                © {new Date().getFullYear()} Truth Bite · Consumer intelligence
              </div>
              <div className="font-mono text-lg text-dust">
                AI vibe coded development by{' '}
                <a href="https://biela.dev/" target="_blank" rel="noopener noreferrer" className="text-manila hover:text-stamp underline underline-offset-4">
                  Biela.dev
                </a>
                , powered by{' '}
                <a href="https://teachmecode.ae/" target="_blank" rel="noopener noreferrer" className="text-manila hover:text-stamp underline underline-offset-4">
                  TeachMeCode® Institute
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
