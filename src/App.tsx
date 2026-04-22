import IntFocLogo from './components/logo';
import NotificationPlayer from './components/notificationPlayer';
import Report from './components/report';
import Settings from './components/settings';
import ThemeToggle from './components/themeToggle';
import Timer from './components/timer';
import { PomodoroProvider } from './pomodoro';

const IntFoc = () => {
  return (
    <div className="min-w-xs px-3 max-w-5xl mx-auto">
      <h1 className="sr-only">IntFoc: Interval Focus Pomodoro Timer</h1>
      <NotificationPlayer />

      <div className="h-dvh min-h-160 flex flex-col">
        <header className="py-4 flex items-center justify-between">
          <IntFocLogo />
          <div className="flex gap-4 items-center">
            <ThemeToggle />
            <Settings />
          </div>
        </header>
        <main className="flex-1 mb-4 flex flex-col bg-surface-0">
          <div className="flex-1 flex items-end justify-center">
            <Timer />
          </div>
          <div className="flex-1 flex justify-center">
            <Report />
          </div>
        </main>
      </div>

      <footer className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between py-3">
          <span>© 2026 ALBERT HO</span>
          <span>Main / About</span>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <PomodoroProvider>
      <IntFoc />
    </PomodoroProvider>
  );
}
