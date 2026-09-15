import { useState, useEffect } from 'react';
import GlassNavbar from './components/GlassNavbar/GlassNavbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Footer from './components/Footer/Footer';
import UIUXPage from './pages/UIUXPage';

function getInitialRoute() {
  const path = window.location.pathname;
  const hash = window.location.hash;
  if (path === '/ui-ux' || path === '/work/ui-ux' || hash === '#ui-ux' || hash === '#/ui-ux') {
    return '/ui-ux';
  }
  return '/';
}

function App() {
  const [currentRoute, setCurrentRoute] = useState(getInitialRoute);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateTo = (route, scrollTargetId) => {
    if (route === '/ui-ux') {
      window.history.pushState({}, '', '/ui-ux');
      setCurrentRoute('/ui-ux');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      window.history.pushState({}, '', '/');
      setCurrentRoute('/');
      if (scrollTargetId) {
        setTimeout(() => {
          const el = document.getElementById(scrollTargetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      }
    }
  };

  const handleSelectCategory = (slug) => {
    if (slug === 'ui-ux') {
      navigateTo('/ui-ux');
    }
  };

  if (currentRoute === '/ui-ux') {
    return (
      <UIUXPage
        onBackToPortfolio={() => navigateTo('/', 'work')}
      />
    );
  }

  return (
    <div className="app-container">
      <GlassNavbar />
      <Hero />
      <About />
      <Work onSelectCategory={handleSelectCategory} />
      <Certificates />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
