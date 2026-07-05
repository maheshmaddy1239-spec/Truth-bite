import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search as SearchIcon, Filter, ArrowRight } from 'lucide-react';
import { products } from '@/data/products';
import StampBadge from '../components/custom/StampBadge.jsx';

const categories = ['All', 'Snacks', 'Cereal', 'Beverages', 'Dairy'];

export default function Search() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [cat, setCat] = useState(searchParams.get('cat') ? categories.find(c => c.toLowerCase() === searchParams.get('cat').toLowerCase()) || 'All' : 'All');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesQ = !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.brand.toLowerCase().includes(query.toLowerCase());
      const matchesC = cat === 'All' || p.category === cat;
      return matchesQ && matchesC;
    });
  }, [query, cat]);

  return (
    <div id="page_search" className="pt-32 md:pt-40 bg-paper min-h-screen">
      {/* Hero */}
      <section id="search_hero" className="relative pb-16 md:pb-24 overflow-visible">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">/SEARCH</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Consumer Database</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-ink mb-10 max-w-4xl">
                Look up any <em className="italic text-stamp">product.</em>
              </h1>
              <p className="text-xl md:text-2xl text-ink/75 max-w-2xl mb-12 font-extralight leading-snug">
                Search 12,847 packaged foods, drinks, and snacks. Filter by category. See what's really inside.
              </p>

              <div className="flex flex-col md:flex-row gap-4 max-w-3xl mb-8">
                <div className="flex-1 relative">
                  <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dust" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by product or brand name..."
                    className="w-full pl-12 pr-4 py-4 bg-paper border-2 border-ink text-ink placeholder:text-dust font-sans text-lg outline-none focus:border-stamp transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-ink">
                  <Filter className="w-4 h-4" />
                  <span className="font-mono text-lg uppercase tracking-widest">Filter:</span>
                </div>
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={`px-4 py-2 text-lg border-2 transition-colors ${
                      cat === c
                        ? 'bg-ink text-paper border-ink'
                        : 'bg-paper text-ink border-ink/30 hover:border-ink'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="search_results" className="pb-24 md:pb-32">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 mb-8">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center justify-between border-t border-ink/20 pt-6">
                <div className="font-mono text-lg text-dust">
                  <span className="text-ink">{filtered.length}</span> {filtered.length === 1 ? 'result' : 'results'}
                  {query && <span> for "<span className="text-ink">{query}</span>"</span>}
                </div>
                <div className="font-mono text-lg text-dust hidden md:block">
                  Sorted by harm score →
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              {filtered.length === 0 ? (
                <div className="border-2 border-dashed border-ink/20 p-16 text-center">
                  <div className="font-display italic text-3xl text-dust mb-3">No results.</div>
                  <p className="text-lg text-dust">Try a different search or clear the filter.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.sort((a, b) => b.harmScore - a.harmScore).map((p, i) => (
                    <motion.div
                      key={p.slug}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                    >
                      <Link
                        to={`/product/${p.slug}`}
                        className="block group border-2 border-ink/20 bg-paper hover:border-ink transition-all h-full"
                      >
                        <div className="aspect-[4/5] overflow-hidden bg-manila/20 relative">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute top-3 right-3">
                            <StampBadge label={p.verdict} rotate={-6} size="sm" />
                          </div>
                        </div>
                        <div className="p-5">
                          <div className="font-mono text-xs uppercase tracking-widest text-dust mb-1">
                            {p.category} · CASE #{p.caseNumber}
                          </div>
                          <h3 className="font-display text-2xl text-ink leading-tight mb-1">{p.name}</h3>
                          <div className="text-lg text-dust mb-4">{p.brand}</div>
                          <div className="flex items-center justify-between pt-4 border-t border-ink/10">
                            <div>
                              <div className="font-mono text-xs uppercase tracking-widest text-dust">Harm Score</div>
                              <div className={`font-mono text-3xl font-medium ${p.harmScore >= 70 ? 'text-stamp' : p.harmScore >= 40 ? 'text-ink' : 'text-ink'}`}>{p.harmScore}</div>
                            </div>
                            <div className="flex items-center gap-1 text-ink group-hover:text-stamp transition-colors">
                              <span className="text-lg">View</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
