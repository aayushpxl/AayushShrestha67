import React, { useCallback, useEffect, useState } from 'react';
import { applyColorTheme, getSavedTheme } from '../config/themes';
import { ThemeContext } from './useColorTheme';

export function ThemeProvider({ children }) {
  const [colorTheme, setColorThemeState] = useState(() => getSavedTheme());

  useEffect(() => {
    applyColorTheme(colorTheme);
  }, [colorTheme]);

  const setColorTheme = useCallback((nextId) => {
    const applied = applyColorTheme(nextId);
    setColorThemeState(applied);
  }, []);

  const resetToDefaultTheme = useCallback(() => {
    const applied = applyColorTheme('default');
    setColorThemeState(applied);
  }, []);

  return (
    <ThemeContext.Provider value={{ colorTheme, setColorTheme, resetToDefaultTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
