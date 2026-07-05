import React from 'react';
import { motion } from 'motion/react';
import { AnimatedTestimonials } from '../ui/animated-testimonials.jsx';

const testimonials = [
  {
    name: 'Dr. Anya Kaur',
    designation: 'Nutritional Epidemiologist · Fellow, INSA',
    quote: 'The gap between what a package advertises and what it actually delivers is one of the most under-reported public health problems of our decade. Tools like Truth Bite move the ball for consumers in a way regulation has failed to.',
    src: 'https://content-studio.biela.dev/cover/1600x2000/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273458544.png/editorial-documentary-portrait-of-a-female-scientist-in-her-forties-wearing-neutral-earth-tones-warm-natural-lighting-cream-background-professional-journalistic-aesthetic-allow-only-white-person-european-1600x2000.webp?search_term=doctor,scientist,woman,portrait,professional&img_prompt=Editorial+documentary+portrait+of+a+female+scientist+in+her+forties+wearing+neutral+earth+tones+warm+natural+lighting+cream+background+professional+journalistic+aesthetic&w=800&h=1000&type=image',
  },
  {
    name: 'Ravi Menon',
    designation: 'Investigative Food Journalist · Author, "The Additive"',
    quote: 'I have spent fifteen years chasing what these companies put on your shelf. What Truth Bite compresses into a single search would have taken me weeks of freedom-of-information requests to piece together.',
    src: 'https://content-studio.biela.dev/cover/1600x2000/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273459046.png/editorial-documentary-portrait-of-a-male-journalist-in-his-fifties-wearing-neutral-earth-tones-warm-natural-lighting-cream-background-investigative-aesthetic-allow-only-white-person-european-1600x2000.webp?search_term=journalist,man,portrait,professional,serious&img_prompt=Editorial+documentary+portrait+of+a+male+journalist+in+his+fifties+wearing+neutral+earth+tones+warm+natural+lighting+cream+background+investigative+aesthetic&w=800&h=1000&type=image',
  },
  {
    name: 'Dr. Farida Osman',
    designation: 'Consumer Advocate · Former FDA Advisor',
    quote: 'The regulatory language on the back of a pack was never designed for the person eating the food. It was designed for the person shipping it. Truth Bite finally translates one to the other.',
    src: 'https://content-studio.biela.dev/cover/1600x2000/i/images-library/6a4a91c801c57f09b5d19ef3/1783271900638-6a4a91c801c57f09b5d19ef3/originals/1783273458737.png/editorial-documentary-portrait-of-a-female-doctor-consumer-advocate-in-her-fifties-wearing-neutral-earth-tones-warm-natural-lighting-cream-background-professional-aesthetic-allow-only-white-person-european-1600x2000.webp?search_term=woman,doctor,professional,portrait,serious&img_prompt=Editorial+documentary+portrait+of+a+female+doctor+consumer+advocate+in+her+fifties+wearing+neutral+earth+tones+warm+natural+lighting+cream+background+professional+aesthetic&w=800&h=1000&type=image',
  },
];

export default function ExpertTestimonials() {
  return (
    <section id="home_testimonials" className="relative bg-ink text-paper py-24 md:py-32 overflow-visible">
      {/* Vertical label */}
      <div className="absolute left-4 top-24 -rotate-90 origin-top-left z-10 pointer-events-none hidden md:block">
        <span className="font-mono text-xs uppercase tracking-[0.4em] text-manila/50">EXPERTS AGREE</span>
      </div>

      <div className="max-w-[2400px] mx-auto">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-14 max-w-3xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-lg text-stamp">06/</span>
                <span className="font-mono text-xs md:text-lg uppercase tracking-[0.3em] text-manila">Verified Voices</span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.02] text-paper">
                What the people who <em className="italic text-stamp">actually study this</em> have to say.
              </h2>
            </motion.div>

            <AnimatedTestimonials testimonials={testimonials} autoplay />
          </div>
        </div>
      </div>
    </section>
  );
}
