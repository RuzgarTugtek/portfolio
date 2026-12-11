import React, { useState, useEffect } from 'react';
import { Lang, RouteView } from './types/portfolio';
import { DEMO_SPECS } from './data/demosData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PortfolioHome } from './components/PortfolioHome';
import { DemoWrapper } from './components/DemoWrapper';
import { RestaurantDemo } from './demos/RestaurantDemo';
import { AutomationDemo } from './demos/AutomationDemo';
import { CompanyDemo } from './demos/CompanyDemo';
import { ShopDemo } from './demos/ShopDemo';
import { AppointmentDemo } from './demos/AppointmentDemo';
import { VideoStudioDemo } from './demos/VideoStudioDemo';

function parseRouteFromLocation(): RouteView {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  const search = new URLSearchParams(window.location.search).get('demo')?.toLowerCase();

  if (hash.includes('/demos/restaurant') || search === 'restaurant') return 'demo-restaurant';
  if (hash.includes('/demos/automation') || search === 'automation') return 'demo-automation';
  if (hash.includes('/demos/video') || search === 'video') return 'demo-video';
  if (hash === '#/demos/company' || search === 'company') return 'demo-company';
  if (hash === '#/demos/shop' || search === 'shop') return 'demo-shop';
  if (hash === '#/demos/appointments' || search === 'appointments') return 'demo-appointments';
  return 'home';
}

export function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const [currentRoute, setCurrentRoute] = useState<RouteView>(() => parseRouteFromLocation());
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseRouteFromLocation());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (route: RouteView, sectionId?: string) => {
    setCurrentRoute(route);

    if (route === 'home') {
      if (window.location.hash.startsWith('#/demos/') || new URLSearchParams(window.location.search).has('demo')) {
        window.history.replaceState(null, '', window.location.pathname);
      }
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      const targetHash =
        route === 'demo-restaurant'
          ? '#/demos/restaurant'
          : route === 'demo-automation'
          ? '#/demos/automation'
          : route === 'demo-appointments' ? '#/demos/appointments' : route === 'demo-shop' ? '#/demos/shop' : route === 'demo-company' ? '#/demos/company' : '#/demos/video';
      window.location.hash = targetHash;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRequestSimilar = (projectTitle: string) => {
    setPreselectedService(projectTitle);
    navigate('home', 'quote');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#060B16] text-slate-100">
      <Navbar lang={lang} setLang={setLang} currentRoute={currentRoute} navigate={navigate} />

      <main className="flex-1">
        {currentRoute === 'home' && (
          <PortfolioHome
            lang={lang}
            navigate={navigate}
            preselectedService={preselectedService}
          />
        )}

        {currentRoute === 'demo-restaurant' && (
          <DemoWrapper
            spec={DEMO_SPECS.restaurant}
            lang={lang}
            navigate={navigate}
            onRequestSimilar={handleRequestSimilar}
          >
            <RestaurantDemo lang={lang} />
          </DemoWrapper>
        )}

        {currentRoute === 'demo-automation' && (
          <DemoWrapper
            spec={DEMO_SPECS.automation}
            lang={lang}
            navigate={navigate}
            onRequestSimilar={handleRequestSimilar}
          >
            <AutomationDemo lang={lang} />
          </DemoWrapper>
        )}

        {currentRoute === 'demo-company' && <CompanyDemo lang={lang} />}
        {currentRoute === 'demo-shop' && <ShopDemo lang={lang} />}
        {currentRoute === 'demo-appointments' && <AppointmentDemo lang={lang} />}
        {currentRoute === 'demo-video' && (
          <DemoWrapper
            spec={DEMO_SPECS.video}
            lang={lang}
            navigate={navigate}
            onRequestSimilar={handleRequestSimilar}
          >
            <VideoStudioDemo lang={lang} />
          </DemoWrapper>
        )}
      </main>

      <Footer lang={lang} navigate={navigate} />
    </div>
  );
}

export default App;
