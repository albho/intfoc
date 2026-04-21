import { useEffect, useState } from 'react';
import { applyTheme, getInitialTheme, type Theme } from './helpers';

export const useTheme = () => {
  const [theme, setThemeState] = useState<Theme>(() => getInitialTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (theme !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = () => {
      applyTheme('system');
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [theme]);

  const setTheme = (nextTheme: Theme) => {
    localStorage.setItem('theme', nextTheme);
    setThemeState(nextTheme);
  };

  return {
    theme,
    setTheme,
  };
};
