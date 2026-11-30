import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LegalModal, LegalModalType } from './components/LegalModal';
import { PAGE_ROUTES, PageRoute } from './data/siteData';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES = new Set<PageRoute>(PAGE_ROUTES.map((p) => p.route));

function resolveRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(clean as PageRoute) ? (clean as PageRoute) : '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : '/'
  );
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO document title, meta description, OpenGraph, and canonical URL per page
  useEffect(() => {
    const meta = PAGE_ROUTES.find((p) => p.route === currentRoute) || PAGE_ROUTES[0];
    document.title = meta.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.setAttribute('href', `${window.location.origin}${currentRoute}`);
    }
  }, [currentRoute]);

  const navigate = (route: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${route}#${hash}` : route;
    if (typeof window !== 'undefined' && window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(route);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#202124]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C9252C] focus:text-white focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>

        <Header currentRoute={currentRoute} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          {currentRoute === '/' && <HomePage onNavigate={navigate} />}
          {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
          {currentRoute === '/services' && <ServicesPage onNavigate={navigate} />}
          {currentRoute === '/industries' && <IndustriesPage onNavigate={navigate} />}
          {currentRoute === '/careers' && <CareersPage />}
          {currentRoute === '/contact' && <ContactPage />}
        </main>

        <Footer
          onNavigate={navigate}
          onOpenLegal={(type) => setLegalModal(type)}
        />

        <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      </div>
    </MotionConfig>
  );
}
