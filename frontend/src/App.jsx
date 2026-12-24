import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import ReelUp from './sections/ReelUp/ReelUp';
import {
  loadCategoryProjectsPage,
  loadContentCreationPage,
  loadUIUXPage,
} from './lib/routePrefetch';

const UIUXPage = lazy(loadUIUXPage);
const CategoryProjectsPage = lazy(loadCategoryProjectsPage);
const ContentCreationPage = lazy(loadContentCreationPage);

const CATEGORY_ROUTES = ['uiux', 'web', 'ai', 'visuals'];

function parseLocation() {
  const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  const source = rawPath || rawHash;

  if (!source) {
    return { page: 'portfolio', itemId: null };
  }

  const [firstSegment, ...rest] = source.split('/');
  const page = firstSegment.toLowerCase();

  if (CATEGORY_ROUTES.includes(page)) {
    const itemSlug = rest.join('/');
    return {
      page,
      itemId: itemSlug ? decodeURIComponent(itemSlug) : null,
    };
  }

  return { page: 'portfolio', itemId: null };
}

function buildPath(page, itemId = null) {
  if (!CATEGORY_ROUTES.includes(page)) {
    return '/';
  }
  return itemId ? `/${page}/${encodeURIComponent(itemId)}` : `/${page}`;
}

export default function App() {
  const [route, setRoute] = useState(parseLocation);

  useEffect(() => {
    const initial = parseLocation();
    const expectedPath = buildPath(initial.page, initial.itemId);
    const currentState = window.history.state || {};

    if (window.location.pathname !== expectedPath || window.location.hash) {
      window.history.replaceState(
        { ...currentState, page: initial.page, itemId: initial.itemId },
        '',
        expectedPath
      );
    } else if (!currentState.page) {
      window.history.replaceState(
        { ...currentState, page: initial.page, itemId: initial.itemId },
        '',
        expectedPath
      );
    }

    const handlePopState = (event) => {
      const nextRoute = parseLocation();
      setRoute(nextRoute);
      const savedScrollY =
        typeof event.state?.scrollY === 'number' ? event.state.scrollY : null;

      window.requestAnimationFrame(() => {
        window.scrollTo({
          top: savedScrollY !== null ? savedScrollY : 0,
          behavior: 'instant',
        });
      });
    };

    const handleHashChange = () => {
      const nextRoute = parseLocation();
      setRoute(nextRoute);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigateTo = useCallback((page, itemId = null) => {
    const nextPage = CATEGORY_ROUTES.includes(page) ? page : 'portfolio';
    const nextItemId = nextPage === 'portfolio' ? null : itemId;
    const nextPath = buildPath(nextPage, nextItemId);

    // Preserve current scroll position on the active history entry before leaving
    const prevState = window.history.state || {};
    window.history.replaceState(
      { ...prevState, scrollY: window.scrollY },
      '',
      window.location.pathname
    );

    setRoute({ page: nextPage, itemId: nextItemId });

    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(
        { page: nextPage, itemId: nextItemId, canGoBack: true, scrollY: 0 },
        '',
        nextPath
      );
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const replaceItemRoute = useCallback((page, itemId = null) => {
    if (!CATEGORY_ROUTES.includes(page)) return;
    const nextPath = buildPath(page, itemId);
    const currentState = window.history.state || {};
    setRoute({ page, itemId });
    window.history.replaceState(
      { ...currentState, page, itemId },
      '',
      nextPath
    );
  }, []);

  const goBackFromCategory = useCallback(() => {
    if (window.history.state?.canGoBack) {
      window.history.back();
      return;
    }
    navigateTo('portfolio');
  }, [navigateTo]);

  const goBackFromItem = useCallback(
    (categoryPage) => {
      if (window.history.state?.itemOpenedInApp) {
        window.history.back();
        return;
      }
      replaceItemRoute(categoryPage, null);
    },
    [replaceItemRoute]
  );

  const openItemRoute = useCallback((categoryPage, itemId) => {
    if (!CATEGORY_ROUTES.includes(categoryPage) || !itemId) return;
    const nextPath = buildPath(categoryPage, itemId);

    const prevState = window.history.state || {};
    window.history.replaceState(
      { ...prevState, scrollY: window.scrollY },
      '',
      window.location.pathname
    );

    setRoute({ page: categoryPage, itemId });
    window.history.pushState(
      { page: categoryPage, itemId, itemOpenedInApp: true, canGoBack: true },
      '',
      nextPath
    );
  }, []);

  return (
    <main className="app-container">
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        {route.page === 'uiux' ? (
          <UIUXPage
            selectedItemId={route.itemId}
            onSelectItem={(id) => openItemRoute('uiux', id)}
            onReplaceItem={(id) => replaceItemRoute('uiux', id)}
            onCloseItem={() => goBackFromItem('uiux')}
            onBackToPortfolio={goBackFromCategory}
          />
        ) : route.page === 'visuals' ? (
          <ContentCreationPage
            selectedVideoId={route.itemId}
            onSelectVideo={(id) => openItemRoute('visuals', id)}
            onCloseVideo={() => goBackFromItem('visuals')}
            onBackToPortfolio={goBackFromCategory}
          />
        ) : CATEGORY_ROUTES.includes(route.page) ? (
          <CategoryProjectsPage
            key={route.page}
            categoryId={route.page}
            selectedItemId={route.itemId}
            onSelectItem={(id) => openItemRoute(route.page, id)}
            onReplaceItem={(id) => replaceItemRoute(route.page, id)}
            onCloseItem={() => goBackFromItem(route.page)}
            onBackToPortfolio={goBackFromCategory}
          />
        ) : (
          <ReelUp
            onOpenUIUXPage={() => navigateTo('uiux')}
            onOpenCategory={(categoryId) => navigateTo(categoryId)}
          />
        )}
      </Suspense>
    </main>
  );
}
