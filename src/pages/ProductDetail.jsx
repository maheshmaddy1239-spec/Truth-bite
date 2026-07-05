import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { getProduct, products } from '@/data/products';
import StampBadge from '../components/custom/StampBadge.jsx';
import HarmScoreMeter from '../components/custom/HarmScoreMeter.jsx';
import IngredientCard from '../components/custom/IngredientCard.jsx';
import ClaimVsReality from '../components/custom/ClaimVsReality.jsx';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <Navigate to="/search" replace />;

  const similar = product.similar.map((s) => products.find((p) => p.slug === s)).filter(Boolean);

  return (
    <div id="page_product-detail" className="pt-28 md:pt-36 bg-paper">
      {/* Breadcrumb */}
      <div className="max-w-[2400px] mx-auto pb-6">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
            <Link to="/search" className="inline-flex items-center gap-2 font-mono text-lg text-dust hover:text-ink transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to search
            </Link>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section id="product_hero" className="relative pb-16 md:pb-24 overflow-visible">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 gap-y-10">
            <div className="col-span-12 md:col-start-2 md:col-span-5 lg:col-span-4 px-4 md:px-0">
              <div className="relative aspect-[4/5] bg-manila/30 overflow-hidden border border-ink/20">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4">
                  <StampBadge label={product.verdict} rotate={-8} size="md" caseNumber={product.caseNumber} />
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-start-8 md:col-span-4 lg:col-start-7 lg:col-span-5 px-4 md:px-0 flex flex-col justify-center">
              <div className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust mb-4">
                {product.category} · CASE #{product.caseNumber}
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[0.95] text-ink mb-4">
                {product.name}
              </h1>
              <div className="text-xl text-dust mb-8">{product.brand}</div>
              <div className="font-display italic text-2xl md:text-3xl text-ink/70 mb-10 border-l-4 border-stamp pl-6">
                "{product.tagline}"
              </div>

              <div className="flex items-center gap-8 pt-8 border-t border-ink/20">
                <HarmScoreMeter score={product.harmScore} label="HARM SCORE" size={180} />
                <div className="flex-1">
                  <div className="font-mono text-xs uppercase tracking-widest text-dust mb-2">Verdict</div>
                  <div className="font-display text-3xl md:text-4xl text-ink leading-tight mb-3">{product.verdict}</div>
                  <p className="text-lg text-ink/70">Based on ingredient analysis and marketing claim verification.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Claim vs Reality */}
      <section id="product_claim-vs-reality" className="py-16 md:py-24 bg-manila/30 paper-texture">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 mb-10">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">01/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Claim vs Reality</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-ink max-w-3xl leading-tight">
                What they told you. What we found.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <ClaimVsReality claim={product.marketingClaim} reality={product.reality} />
            </div>
          </div>
        </div>
      </section>

      {/* Ingredient breakdown */}
      <section id="product_ingredients" className="py-16 md:py-24 bg-paper">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 mb-10">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">02/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Ingredient Forensics · {product.ingredients.length} items</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-ink max-w-3xl leading-tight">
                Every ingredient. Every risk. Every source.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {product.ingredients.map((ing, i) => (
                  <IngredientCard key={ing.name} ingredient={ing} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Narrative */}
      <section id="product_narrative" className="py-16 md:py-24 bg-ink text-paper overflow-visible">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 lg:col-start-2 lg:col-span-8 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">03/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-manila">AI Analyst Notes</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-paper mb-10 leading-tight">
                The forensic summary.
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display text-2xl md:text-3xl text-paper/85 leading-relaxed font-extralight max-w-3xl"
              >
                {product.aiNarrative}
              </motion.p>
              <div className="mt-12 pt-8 border-t border-carbon flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="font-mono text-lg text-manila">Analysis · GPT-4 · Nov 2024</div>
                <Link to="/how-it-works" className="inline-flex items-center gap-2 text-paper hover:text-stamp text-lg border-b border-paper hover:border-stamp pb-1 transition-colors">
                  How we analyze <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar products */}
      {similar.length > 0 && (
        <section id="product_similar" className="py-16 md:py-24 bg-paper">
          <div className="max-w-[2400px] mx-auto">
            <div className="grid grid-cols-12 mb-10">
              <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono text-lg text-stamp">04/</span>
                  <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Similar Cases</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl text-ink">Related investigations.</h2>
              </div>
            </div>
            <div className="grid grid-cols-12">
              <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {similar.map((p) => (
                    <Link key={p.slug} to={`/product/${p.slug}`} className="group grid grid-cols-3 border-2 border-ink/20 hover:border-ink bg-paper transition-colors">
                      <div className="aspect-square overflow-hidden bg-manila/20">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="col-span-2 p-5 flex flex-col justify-between">
                        <div>
                          <div className="font-mono text-xs uppercase tracking-widest text-dust mb-1">CASE #{p.caseNumber}</div>
                          <h3 className="font-display text-2xl text-ink leading-tight">{p.name}</h3>
                          <div className="text-lg text-dust">{p.brand}</div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <StampBadge label={p.verdict} rotate={-4} size="sm" />
                          <div className="font-mono text-2xl text-ink">{p.harmScore}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
