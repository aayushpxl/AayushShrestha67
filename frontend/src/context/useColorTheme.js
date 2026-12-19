import { createContext, useContext } from 'react';

export const ThemeContext = createContext({
  colorTheme: 'default',
  setColorTheme: () => {},
  resetToDefaultTheme: () => {},
});

export function useColorTheme() {
  return useContext(ThemeContext);
}
