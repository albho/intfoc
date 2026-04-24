import { motion } from 'motion/react';
import { type ReactNode } from 'react';
import type { Theme } from './helpers';
import { SvgDark, SvgLight, SvgSystem } from './svgs';
import { useTheme } from './useTheme';

const THEMES: { label: Theme; svg: ReactNode }[] = [
  {
    label: 'system',
    svg: <SvgSystem />,
  },
  {
    label: 'light',
    svg: <SvgLight />,
  },
  {
    label: 'dark',
    svg: <SvgDark />,
  },
];

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  const activeIndex = THEMES.findIndex(option => option.label === theme);

  return (
    <div className="flex flex-col gap-2">
      <div
        role="group"
        aria-label="Theme"
        className="relative h-8 rounded-full bg-surface-0 border border-line inline-grid grid-cols-3"
      >
        <motion.div
          initial={false}
          animate={{ x: `${activeIndex * 100}%` }}
          transition={{ duration: 0.15, ease: 'easeInOut' }}
          className="absolute top-0 left-0 aspect-square h-full rounded-full bg-surface-2"
        />

        {THEMES.map(option => {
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
              className={`relative h-full aspect-square grid place-items-center rounded-full hover:opacity-100 transition duration-250 ease-out ${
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

export default ThemeToggle;
