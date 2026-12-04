import React, { useEffect, useState } from 'react';
import ReelUp from './sections/ReelUp/ReelUp';
import UIUXPage from './pages/UIUXPage';
import CategoryProjectsPage from './pages/CategoryProjectsPage';
import ContentCreationPage from './pages/ContentCreationPage';

const CATEGORY_ROUTES = ['uiux', 'web', 'ai', 'visuals'];

function getPageFromLocation() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (CATEGORY_ROUTES.includes(path)) {
    return path;
  }

  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (CATEGORY_ROUTES.includes(hash)) {
    return hash;
  }

  return 'portfolio';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);

  useEffect(() => {
    // Normalize legacy hash routes (e.g. /#uiux -> /uiux) and handle browser Back/Forward
    const initialPage = getPageFromLocation();
    const expectedPath = initialPage === 'portfolio' ? '/' : `/${initialPage}`;
    if (window.location.pathname !== expectedPath || window.location.hash) {
      window.history.replaceState({ page: initialPage }, '', expectedPath);
    }

    const handlePopState = () => {
      setCurrentPage(getPageFromLocation());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    const handleHashChange = () => {
      const next = getPageFromLocation();
      setCurrentPage(next);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigateTo = (page) => {
    const nextPage = CATEGORY_ROUTES.includes(page) ? page : 'portfolio';
    const nextPath = nextPage === 'portfolio' ? '/' : `/${nextPage}`;

    setCurrentPage(nextPage);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({ page: nextPage }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <main className="app-container">
      {currentPage === 'uiux' ? (
        <UIUXPage onBackToPortfolio={() => navigateTo('portfolio')} />
      ) : currentPage === 'visuals' ? (
        <ContentCreationPage onBackToPortfolio={() => navigateTo('portfolio')} />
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
