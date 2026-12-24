export const loadUIUXPage = () => import('../pages/UIUXPage');
export const loadCategoryProjectsPage = () => import('../pages/CategoryProjectsPage');
export const loadContentCreationPage = () => import('../pages/ContentCreationPage');

export function prefetchCategoryRoute(categoryId) {
  if (categoryId === 'uiux') {
    loadUIUXPage();
  } else if (categoryId === 'visuals') {
    loadContentCreationPage();
  } else {
    loadCategoryProjectsPage();
  }
}
