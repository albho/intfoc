import { motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { SvgDark, SvgLight, SvgSystem } from './assets/svgs';

const THEME_STORAGE_KEY = 'theme';
const THEME_CHANGING_CLASS = 'data-theme-changing';

const Theme = {
  System: 'system',
  Dark: 'dark',
  Light: 'light',
} as const;

type ThemeType = (typeof Theme)[keyof typeof Theme];
type ResolvedTheme = typeof Theme.Dark | typeof Theme.Light;

const THEME_SVG: { label: ThemeType; svg: ReactNode }[] = [
  {
    label: Theme.System,
    svg: <SvgSystem />,
  },
  {
    label: Theme.Light,
    svg: <SvgLight />,
  },
  {
    label: Theme.Dark,
    svg: <SvgDark />,
  },
];

const getSystemTheme = (): ResolvedTheme => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? Theme.Dark
    : Theme.Light;
};

const resolveTheme = (theme: ThemeType): ResolvedTheme => {
  return theme === Theme.System ? getSystemTheme() : theme;
};

const getStoredTheme = (): ThemeType | null => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);

  if (
    stored === Theme.Light ||
    stored === Theme.Dark ||
    stored === Theme.System
  ) {
    return stored;
  }

  return null;
};

const getInitialTheme = (): ThemeType => {
  return getStoredTheme() ?? Theme.System;
};

const applyTheme = (theme: ThemeType) => {
  const resolvedTheme = resolveTheme(theme);
  const root = document.documentElement;

  root.setAttribute(THEME_CHANGING_CLASS, '');

  void root.offsetHeight;

  root.classList.toggle(Theme.Dark, resolvedTheme === Theme.Dark);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.removeAttribute(THEME_CHANGING_CLASS);
    });
  });
};

const ThemeSelect = () => {
  const [theme, setThemeState] = useState<ThemeType>(() => getInitialTheme());

  const setTheme = (nextTheme: ThemeType) => {
    applyTheme(nextTheme);
    setThemeState(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  };

  const activeIndex = THEME_SVG.findIndex(option => option.label === theme);

  return (
    <div className="flex flex-col gap-2">
      <div
        role="group"
        aria-label="Theme"
        className="relative h-8 w-23 rounded-full bg-surface-0 border border-line inline-grid grid-cols-3"
      >
        <motion.div
          initial={false}
          animate={{ x: `${activeIndex * 100}%` }}
          transition={{ duration: 0.15, ease: 'easeInOut' }}
          className="absolute top-0 left-0 aspect-square h-full rounded-full bg-surface-2"
        />

        {THEME_SVG.map(option => {
          const isActive = theme === option.label;
          const labelCapitalized =
            option.label.charAt(0).toUpperCase() + option.label.slice(1);

          return (
            <button
              key={option.label}
              type="button"
              aria-label={option.label}
              aria-pressed={isActive}
              title={labelCapitalized}
              className={`relative h-full aspect-square grid place-items-center rounded-full hover:opacity-100 transition duration-100 ease-out ${
                isActive ? '' : 'opacity-50'
              }`}
              onClick={() => setTheme(option.label)}
            >
              {option.svg}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSelect;
