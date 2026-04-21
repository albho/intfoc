import type { Theme } from './helpers';
import { useTheme } from './useTheme';

const THEMES: Theme[] = ['system', 'light', 'dark'];

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div role="group" aria-label="Theme">
      {THEMES.map(option => (
        <button
          key={option}
          type="button"
          onClick={() => setTheme(option)}
          aria-pressed={theme === option}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;
