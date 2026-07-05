import React from 'react';
import Hero from '../components/Hero.jsx';
import Manifesto from '../components/sections/Manifesto.jsx';
import LiveInvestigation from '../components/sections/LiveInvestigation.jsx';
import AIProcess from '../components/sections/AIProcess.jsx';
import FeaturedExpose from '../components/sections/FeaturedExpose.jsx';
import RecentInvestigations from '../components/sections/RecentInvestigations.jsx';
import ExpertTestimonials from '../components/sections/ExpertTestimonials.jsx';
import SearchCTA from '../components/sections/SearchCTA.jsx';

export default function Home() {
  return (
    <div id="page_home">
      <Hero />
      <Manifesto />
      <LiveInvestigation />
      <AIProcess />
      <FeaturedExpose />
      <RecentInvestigations />
      <ExpertTestimonials />
      <SearchCTA />
    </div>
  );
}
