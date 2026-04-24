import { motion } from 'motion/react';
import { type ReactNode } from 'react';
import type { Theme } from './helpers';
import { useTheme } from './useTheme';

const THEMES: { label: Theme; svg: ReactNode }[] = [
  {
    label: 'system',
    svg: (
      <path d="M48-144v-72h864v72H48Zm120-120q-29.7 0-50.85-21.15Q96-306.3 96-336v-408q0-29.7 21.15-50.85Q138.3-816 168-816h624q29.7 0 50.85 21.15Q864-773.7 864-744v408q0 29.7-21.15 50.85Q821.7-264 792-264H168Zm0-72h624v-408H168v408Zm0 0v-408 408Z" />
    ),
  },
  {
    label: 'light',
    svg: (
      <path d="M565-395q35-35 35-85t-35-85q-35-35-85-35t-85 35q-35 35-35 85t35 85q35 35 85 35t85-35Zm-221 51q-56-56-56-136t56-136q56-56 136-56t136 56q56 56 56 136t-56 136q-56 56-136 56t-136-56ZM216-444H48v-72h168v72Zm696 0H744v-72h168v72ZM444-744v-168h72v168h-72Zm0 696v-168h72v168h-72ZM269-642 166-742l51-55 102 104-50 51Zm474 475L642-268l49-51 103 101-51 51ZM640-691l102-101 51 49-100 103-53-51ZM163-217l105-99 49 47-98 104-56-52Zm317-263Z" />
    ),
  },
  {
    label: 'dark',
    svg: (
      <path d="M479.96-144Q340-144 242-242t-98-238q0-140 97.93-238t237.83-98q13.06 0 25.65 1 12.59 1 25.59 3-39 29-62 72t-23 92q0 85 58.5 143.5T648-446q49 0 92-23t72-62q2 13 3 25.59t1 25.65q0 139.9-98.04 237.83t-238 97.93Zm.04-72q82 0 148.78-47.07Q695.55-310.15 727-386q-20 5-39.67 8.5Q667.67-374 648-374q-113.86 0-193.93-80.07Q374-534.14 374-648q0-19.67 3.5-39.33Q381-707 386-727q-75.85 31.45-122.93 98.22Q216-562 216-480q0 110 77 187t187 77Zm-14-250Z" />
    ),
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
              className={`relative h-full aspect-square grid place-items-center rounded-full hover:opacity-100 transition duration-150 ${
                isActive ? '' : 'opacity-50'
              }`}
              onClick={() => setTheme(option.label)}
            >
              <svg
                aria-hidden="true"
                focusable="false"
                className="size-4"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 -960 960 960"
              >
                {option.svg}
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeToggle;
