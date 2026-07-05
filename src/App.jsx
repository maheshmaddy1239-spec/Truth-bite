import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import HeroEntrance from './components/HeroEntrance.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import Home from './pages/Home.jsx';
import Search from './pages/Search.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Investigations from './pages/Investigations.jsx';
import ComparePage from './pages/ComparePage.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import About from './pages/About.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [entranceDone, setEntranceDone] = useState(false);

  useEffect(() => {
    const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
    const alreadyPlayed = sessionStorage.getItem('tb_entrance_played');
    if (!isReload && alreadyPlayed) {
      setEntranceDone(true);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    } else {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    }
  }, []);

  const handleEntranceComplete = () => {
    sessionStorage.setItem('tb_entrance_played', 'true');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    setEntranceDone(true);
  };

  return (
    <div id="app-root" className="min-h-screen bg-paper text-ink font-sans font-extralight">
      {!entranceDone && <HeroEntrance onComplete={handleEntranceComplete} />}
      <CustomCursor />
      <ScrollToTop />
      <Nav />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/investigations" element={<Investigations />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
