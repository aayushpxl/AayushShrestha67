export const THEME_STORAGE_KEY = 'portfolio-color-theme';

/**
 * Curated portfolio color modes.
 * "ember" is derived directly from the Dino mascot logo (#E83527 + #FFF4DF).
 */
export const COLOR_THEMES = [
  {
    id: 'default',
    name: 'Default',
    shortLabel: 'Default',
    hex: '#FAFAFA',
    accentHex: '#09090B',
    swatchBg: 'linear-gradient(135deg, #ffffff 50%, #09090b 50%)',
    metaColor: '#fafafa',
    description: 'Clean studio monochrome',
  },
  {
    id: 'ember',
    name: 'Dino Red',
    shortLabel: 'Dino Red',
    hex: '#E83527',
    accentHex: '#FFF4DF',
    swatchBg: 'linear-gradient(135deg, #e83527 62%, #fff4df 62%)',
    metaColor: '#e83527',
    description: 'Vibrant #E83527 & warm cream #FFF4DF',
  },
  {
    id: 'obsidian',
    name: 'Dark',
    shortLabel: 'Dark',
    hex: '#09090B',
    accentHex: '#A78BFA',
    swatchBg: 'linear-gradient(135deg, #09090b 65%, #27272a 65%)',
    metaColor: '#09090b',
    description: 'Midnight obsidian dark mode',
  },
];

const VALID_THEME_IDS = new Set(COLOR_THEMES.map((t) => t.id));

export function getThemeMeta(themeId) {
  return COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];
}

export function getSavedTheme() {
  if (typeof window === 'undefined') return 'default';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && VALID_THEME_IDS.has(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage read errors in restricted contexts.
  }
  return 'default';
}

export function applyColorTheme(themeId) {
  const safeId = VALID_THEME_IDS.has(themeId) ? themeId : 'default';
  const meta = getThemeMeta(safeId);

  if (typeof document !== 'undefined') {
    if (safeId === 'default') {
      document.documentElement.removeAttribute('data-color-theme');
    } else {
      document.documentElement.setAttribute('data-color-theme', safeId);
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', meta.metaColor);
    }
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, safeId);
    } catch {
      // Ignore storage write errors in restricted contexts.
    }
  }

  return safeId;
}
