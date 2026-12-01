import React, { useState, useEffect } from 'react';
import ReelUp from './sections/ReelUp/ReelUp';
import UIUXPage from './pages/UIUXPage';
import CategoryProjectsPage from './pages/CategoryProjectsPage';

// ── Preserved Section & Component References (Not deleted, ready to re-add) ──
// import GlassNavbar from './components/GlassNavbar/GlassNavbar';
// import Hero from './sections/Hero';
// import About from './sections/About';
// import Work from './sections/Work';
// import ContentSocials from './sections/ContentSocials';
// import Certificates from './sections/Certificates';
// import Contact from './sections/Contact';
// import Footer from './components/Footer/Footer';
// import NewLu from './sections/NewLu';

const CATEGORY_ROUTES = ['uiux', 'web', 'ai', 'visuals'];

export default function App() {
  const getRouteFromHash = () => {
    const hash = window.location.hash.replace('#', '');
    return CATEGORY_ROUTES.includes(hash) ? hash : 'portfolio';
  };

  const [currentPage, setCurrentPage] = useState(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (CATEGORY_ROUTES.includes(hash)) {
        setCurrentPage(hash);
      } else if (hash === '' || hash === 'portfolio') {
        setCurrentPage('portfolio');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    if (CATEGORY_ROUTES.includes(page)) {
      window.location.hash = page;
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  return (
    <main className="app-container">
      {currentPage === 'uiux' ? (
        <UIUXPage onBackToPortfolio={() => navigateTo('portfolio')} />
      ) : CATEGORY_ROUTES.includes(currentPage) ? (
        <CategoryProjectsPage
          key={currentPage}
          categoryId={currentPage}
          onBackToPortfolio={() => navigateTo('portfolio')}
        />
      ) : (
        <ReelUp
          onOpenUIUXPage={() => navigateTo('uiux')}
          onOpenCategory={(categoryId) => navigateTo(categoryId)}
        />
      )}
    </main>
  );
}
