import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';

const values = [
  { num: '01', title: 'Consumer first', body: 'Every editorial and product decision is made from the perspective of the person about to eat the food. Not the person selling it.' },
  { num: '02', title: 'Radical citation', body: 'Every claim, verdict, and rating is traced back to a source. If it cannot be cited, it does not go on the site.' },
  { num: '03', title: 'Uncomfortable honesty', body: 'We publish findings that annoy manufacturers we like. That is the entire job description.' },
  { num: '04', title: 'No sponsored analysis', body: 'No brand pays for review, placement, verdict, or removal. Ever.' },
];

const team = [
  { name: 'Priya Sharma', role: 'Managing Editor', image: 'https://content-studio.biela.dev/cover/1600x2000/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273629637.png/editorial-documentary-portrait-of-a-managing-editor-woman-in-her-forties-wearing-neutral-earth-tones-warm-natural-lighting-cream-background-journalistic-aesthetic-allow-only-white-person-european-1600x2000.webp?search_term=woman,editor,portrait,professional&img_prompt=Editorial+documentary+portrait+of+a+managing+editor+woman+in+her+forties+wearing+neutral+earth+tones+warm+natural+lighting+cream+background+journalistic+aesthetic&w=800&h=1000&type=image' },
  { name: 'James Okonkwo', role: 'Head of Research', image: 'https://content-studio.biela.dev/cover/1600x2000/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273629632.png/editorial-documentary-portrait-of-a-male-researcher-in-his-thirties-wearing-neutral-earth-tones-warm-natural-lighting-cream-background-professional-aesthetic-allow-only-white-person-european-1600x2000.webp?search_term=man,researcher,portrait,professional&img_prompt=Editorial+documentary+portrait+of+a+male+researcher+in+his+thirties+wearing+neutral+earth+tones+warm+natural+lighting+cream+background+professional+aesthetic&w=800&h=1000&type=image' },
  { name: 'Yuki Tanaka', role: 'AI Analyst Lead', image: 'https://content-studio.biela.dev/cover/1600x2000/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273629859.png/editorial-documentary-portrait-of-a-female-ai-analyst-in-her-thirties-wearing-neutral-earth-tones-warm-natural-lighting-cream-background-technical-professional-aesthetic-allow-only-white-person-european-1600x2000.webp?search_term=asian,woman,professional,portrait,analyst&img_prompt=Editorial+documentary+portrait+of+a+female+AI+analyst+in+her+thirties+wearing+neutral+earth+tones+warm+natural+lighting+cream+background+technical+professional+aesthetic&w=800&h=1000&type=image' },
  { name: 'Marco Fischer', role: 'Regulatory Counsel', image: 'https://content-studio.biela.dev/cover/1600x2000/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273629852.png/editorial-documentary-portrait-of-a-male-regulatory-lawyer-in-his-fifties-wearing-neutral-earth-tones-warm-natural-lighting-cream-background-professional-aesthetic-allow-only-white-person-european-1600x2000.webp?search_term=man,lawyer,professional,portrait,serious&img_prompt=Editorial+documentary+portrait+of+a+male+regulatory+lawyer+in+his+fifties+wearing+neutral+earth+tones+warm+natural+lighting+cream+background+professional+aesthetic&w=800&h=1000&type=image' },
];

export default function About() {
  return (
    <div id="page_about" className="pt-32 md:pt-40 bg-paper min-h-screen">
      <section id="about_hero" className="pb-16 md:pb-24 relative">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">/ABOUT</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">The Newsroom</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-ink mb-10 max-w-5xl">
                We are a small team, doing an <em className="italic text-stamp">unreasonable</em> amount of research.
              </h1>
              <p className="text-xl md:text-2xl text-ink/75 max-w-3xl font-extralight leading-snug">
                Truth Bite began as a private database maintained by four researchers frustrated by the gap between what a package advertised and what it actually contained. Today it serves consumers, journalists, and public health advocates worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about_mission" className="py-16 md:py-24 bg-ink text-paper relative overflow-visible">
        <div className="absolute top-0 right-0 h-full w-[40vw] bg-stamp/10 pointer-events-none" style={{ clipPath: 'polygon(40% 0, 100% 0, 100% 100%, 0 100%)' }} />
        <div className="max-w-[2400px] mx-auto relative z-10">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 lg:col-start-2 lg:col-span-8 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">01/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-manila">Mission</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.02] text-paper mb-10">
                Give every person a full-time, unbiased food analyst in their pocket.
              </h2>
              <p className="text-xl md:text-2xl text-paper/85 font-extralight leading-snug max-w-3xl">
                Regulation moves slowly. Marketing moves fast. Consumers are left with a decade of gap in between. Our mission is to close that gap, one product at a time, using structured research and honest labels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about_values" className="py-16 md:py-24 bg-paper">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 mb-10">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">02/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Values</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl text-ink max-w-2xl leading-tight">
                Four things we believe.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {values.map((v, i) => (
                  <motion.div
                    key={v.num}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="slash-corner-tr bg-ink text-paper p-8 h-full"
                  >
                    <div className="flex items-start gap-6">
                      <div className="font-mono text-3xl text-stamp font-medium">{v.num}</div>
                      <div>
                        <h4 className="font-display text-2xl md:text-3xl text-paper mb-3 leading-tight">{v.title}</h4>
                        <p className="text-lg text-paper/75 font-extralight leading-relaxed">{v.body}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about_team" className="py-16 md:py-24 bg-manila/30">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12 mb-10">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">03/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">The Editors</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl text-ink max-w-2xl leading-tight">
                Small newsroom, deep bench.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {team.map((m, i) => (
                  <motion.div
                    key={m.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="group"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-manila/40 mb-4 border border-ink/20 group-hover:border-ink transition-colors">
                      <img src={m.image} alt={m.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <h4 className="font-display text-xl md:text-2xl text-ink leading-tight">{m.name}</h4>
                    <div className="font-mono text-lg text-dust mt-1">{m.role}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about_contact" className="py-24 md:py-32 bg-paper">
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 lg:col-start-2 lg:col-span-8 md:px-0">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">04/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-dust">Contact</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl text-ink mb-10 leading-tight">
                Tip line always open.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <a href="mailto:tips@truthbite.example" className="border-2 border-ink bg-paper hover:bg-ink hover:text-paper transition-colors p-8 group">
                  <div className="flex items-center gap-4 mb-4">
                    <Mail className="w-6 h-6" />
                    <span className="font-mono text-xs uppercase tracking-widest">Newsroom</span>
                  </div>
                  <div className="font-display text-2xl md:text-3xl">tips@truthbite.example</div>
                  <div className="mt-4 text-lg opacity-70">Encrypted submissions welcome.</div>
                </a>
                <Link to="/search" className="border-2 border-ink bg-ink text-paper hover:bg-stamp hover:border-stamp transition-colors p-8 group flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-manila mb-4">Get started</div>
                    <div className="font-display text-2xl md:text-3xl">Search a product now</div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-lg">
                    Go to search <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
