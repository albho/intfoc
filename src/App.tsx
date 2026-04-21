import './App.css';
import IntFocLogo from './components/logo';
import Report from './components/report';
import Settings from './components/settings';
import ThemeToggle from './components/themeToggle';
import Timer from './components/timer';
import { PomodoroProvider } from './pomodoro';

const IntFoc = () => {
  return (
    <>
      <h1 className="sr-only">IntFoc: Interval Focus Pomodoro Timer</h1>

      <div className="min-w-xs px-3">
        <header className="max-w-5xl mx-auto h-16 flex items-center justify-between">
          <IntFocLogo />
          <div className="flex gap-4 items-center">
            <ThemeToggle />
            <Settings />
          </div>
        </header>
      </div>

      <div className="min-w-xs px-3">
        <main className="max-w-5xl mx-auto h-[calc(100dvh-4rem)] flex flex-col">
          <div className="flex-3 flex items-end justify-center">
            <Timer />
          </div>
          <div className="flex-2 flex justify-center">
            <Report />
          </div>
        </main>
      </div>

      <div className="min-w-xs px-3 bg-surface-1">
        <footer className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between py-3">
            <span>© 2026 ALBERT HO</span>
            <span>Main / About</span>
          </div>
        </footer>
      </div>
    </>
  );
};

export default function App() {
  return (
    <PomodoroProvider>
      <IntFoc />
    </PomodoroProvider>
  );
}
