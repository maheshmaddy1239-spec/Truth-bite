import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import BlurText from './ui/blur-text.jsx';
import { FlipWords } from './ui/flip-words.jsx';

export default function Hero() {
  return (
    <section id="home_hero" className="relative w-full h-screen min-h-[720px] overflow-hidden bg-ink">
      {/* Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://content-studio.biela.dev/cover/3840x2160/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273389302.png/cinematic-macro-shot-of-food-ingredients-forensic-lighting-cream-background-allow-only-white-person-european-3840x2160.webp?search_term=food,ingredients,macro,laboratory,cooking&img_prompt=Cinematic+macro+shot+of+food+ingredients+forensic+lighting+cream+background&w=1920&h=1080&type=image"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://content-studio.biela.dev/videos-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273449593.mp4?search_term=food,ingredients,macro,laboratory,cooking&img_prompt=Cinematic+overhead+macro+dolly+shot+of+colorful+processed+food+ingredients+being+forensically+dissected+on+a+warm+cream+laboratory+surface+ultra+slow+motion+of+powdered+dyes+scattering+syrupy+corn+syrups+being+poured+breakfast+cereals+cascading+in+slow+motion+forensic+directional+lighting+with+strong+warm+shadows+scientific+inspection+atmosphere+small+dust+particles+and+pollen+floating+in+warm+beams+of+light+hyper-realistic+8k+texture+detail+professional+food+commercial+cinematography+with+investigative+documentary+feel+muted+earthy+palette+with+pops+of+warning+red+and+mustard+yellow&w=1920&h=1080&type=video"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink/85" />

      {/* Diagonal slash motif */}
      <motion.div
        className="absolute top-1/2 left-0 w-full h-[1px] bg-stamp origin-left"
        style={{ rotate: '-8deg' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.6, ease: [0.87, 0, 0.13, 1] }}
      />

      {/* Hero content */}
      <div className="relative z-10 h-full max-w-[2400px] mx-auto">
        <div className="grid grid-cols-12 h-full">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 lg:col-start-2 lg:col-span-8 md:px-0 h-full flex flex-col justify-end pb-20 md:pb-28">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-16 h-[2px] bg-stamp" />
              <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-paper">
                Consumer transparency · Est. Now
              </span>
            </motion.div>

            {/* Headline */}
            <div className="max-w-4xl">
              <BlurText
                text="Read what they"
                as="h1"
                className="font-display font-extralight text-paper text-[14vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.9] tracking-tight"
                delay={80}
                stepDuration={0.45}
              />
              <BlurText
                text="don't want you to"
                as="h1"
                className="font-display italic text-paper text-[14vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.9] tracking-tight -mt-2"
                delay={80}
                stepDuration={0.45}
              />
              <div className="flex items-baseline flex-wrap mt-1">
                <span className="font-display text-paper text-[14vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.9] tracking-tight">read</span>
                <span className="font-display italic text-stamp text-[14vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.9] tracking-tight ml-4">.</span>
              </div>
            </div>

            {/* Subcopy + CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="mt-10 max-w-2xl"
            >
              <p className="text-xl md:text-2xl text-paper/85 font-extralight leading-relaxed mb-8">
                We break down every ingredient, verify every marketing claim, and expose what's really inside the food on your shelf. Search any product — get an AI-powered forensic report.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <Link
                  to="/search"
                  className="inline-flex items-center gap-3 bg-stamp text-paper px-8 py-4 border-2 border-stamp hover:bg-transparent hover:text-stamp transition-all text-lg group"
                >
                  <Search className="w-5 h-5" />
                  Search a product
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/investigations"
                  className="inline-flex items-center gap-2 text-paper text-lg hover:text-stamp transition-colors border-b border-paper hover:border-stamp pb-1"
                >
                  Read latest exposés
                </Link>
              </div>

              {/* Live flip line */}
              <div className="mt-10 flex flex-wrap items-baseline gap-2 text-paper">
                <span className="font-mono text-xs md:text-lg uppercase tracking-widest text-manila">Currently exposing:</span>
                <FlipWords
                  words={['artificial dyes', 'hidden sugars', 'fake protein claims', 'palm oil deception', 'phantom fruit', 'aspartame myths']}
                  className="font-display italic text-2xl md:text-3xl text-stamp"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom mono strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
        className="absolute bottom-0 left-0 right-0 bg-ink/80 border-t border-carbon py-3 z-20"
      >
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0 flex flex-wrap items-center justify-between gap-4 text-paper">
              <span className="font-mono text-sm md:text-lg text-manila">// LIVE FEED · Products analyzed today: <span className="text-paper">1,247</span></span>
              <span className="font-mono text-sm md:text-lg text-manila hidden md:inline">Scroll to enter →</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
