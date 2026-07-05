import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Search as SearchIcon } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/search', label: 'Search' },
  { to: '/investigations', label: 'Investigations' },
  { to: '/compare', label: 'Compare' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isDarkNav = isHome && !scrolled;

  return (
    <>
      {/* Gradient shield for hero legibility */}
      {isHome && !scrolled && (
        <div className="fixed top-0 left-0 right-0 h-32 bg-gradient-to-b from-ink/70 via-ink/20 to-transparent z-40 pointer-events-none" />
      )}
      <motion.nav
        id="global_nav"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled ? 'bg-paper/95 backdrop-blur-md border-b border-manila/40' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[2400px] mx-auto">
          <div className="grid grid-cols-12">
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 md:px-0 flex items-center justify-between py-5">
              <Link to="/" className="flex items-center gap-3 group">
                <div className={`w-10 h-10 flex items-center justify-center border-2 ${isDarkNav ? 'border-paper' : 'border-ink'} transition-colors`}>
                  <span className={`font-display font-medium text-xl ${isDarkNav ? 'text-paper' : 'text-ink'}`}>TB</span>
                </div>
                <div className="hidden sm:block">
                  <div className={`font-display text-xl leading-none ${isDarkNav ? 'text-paper' : 'text-ink'}`}>Truth Bite</div>
                  <div className={`font-mono text-[10px] uppercase tracking-[0.3em] ${isDarkNav ? 'text-manila' : 'text-dust'}`}>Est. Consumer Intel</div>
                </div>
              </Link>

              <div className="hidden lg:flex items-center gap-8">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `text-lg font-extralight tracking-wide transition-colors relative ${
                        isDarkNav ? 'text-paper hover:text-stamp' : 'text-ink hover:text-stamp'
                      } ${isActive ? 'after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-stamp' : ''}`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <Link
                  to="/search"
                  className={`flex items-center gap-2 px-5 py-2 border-2 transition-all text-lg ${
                    isDarkNav
                      ? 'border-paper text-paper hover:bg-paper hover:text-ink'
                      : 'border-ink text-ink hover:bg-ink hover:text-paper'
                  }`}
                >
                  <SearchIcon className="w-4 h-4" />
                  Search
                </Link>
              </div>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden ${isDarkNav ? 'text-paper' : 'text-ink'}`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[76px] left-0 right-0 z-40 bg-paper border-b border-manila/40 lg:hidden"
          >
            <div className="grid grid-cols-12">
              <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 py-6 flex flex-col gap-4">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `text-2xl font-display ${isActive ? 'text-stamp' : 'text-ink'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
