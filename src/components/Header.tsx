import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { PAGE_ROUTES, PageRoute } from '../data/siteData';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b transition-colors duration-200 ${
        scrolled ? 'border-[#202124]/15 shadow-xs' : 'border-[#202124]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="inline-flex items-center shrink-0 focus-visible:outline-[#C9252C]"
          aria-label="VAN Fire Design Group Home"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {PAGE_ROUTES.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleNavClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#202124] font-semibold'
                    : 'text-[#34383D] hover:text-[#202124]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#C9252C]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleNavClick(e, '/contact')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-150"
          >
            Request a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#202124] hover:bg-[#F4F5F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-b border-[#202124]/15 px-4 sm:px-6 py-5"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {PAGE_ROUTES.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => handleNavClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-3 py-3 text-base font-medium border-b border-[#202124]/5 transition-colors ${
                      isActive
                        ? 'text-[#C9252C] font-semibold bg-[#F4F5F6]'
                        : 'text-[#202124] hover:bg-[#F4F5F6]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                  </a>
                );
              })}
            </nav>
            <div className="mt-5 pt-2">
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase transition-colors"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
