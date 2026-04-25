import { useRef } from 'react';
import BackgroundClusters from './components/BackgroundClusters';
import FullScreen from './components/FullScreen';
import IntFocLogo from './components/IntFocLogo';
import NotifAudioPlayer from './components/NotifAudioPlayer';
import Report from './components/Report';
import Settings from './components/Settings';
import Status from './components/Status';
import ThemeToggle from './components/ThemeToggle';
import Timer from './components/Timer';
import { PomodoroProvider } from './pomodoro';

const IntFoc = () => {
  const fullScreenRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="mx-auto min-w-xs max-w-5xl px-3">
      <h1 className="sr-only">IntFoc: Interval Focus Pomodoro Timer</h1>
      <NotifAudioPlayer />

      <div className="flex h-dvh min-h-160 flex-col">
        <header className="flex items-center justify-between py-4">
          <IntFocLogo />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Settings />
          </div>
        </header>

        <main
          ref={fullScreenRef}
          className="relative mb-4 flex flex-1 flex-col bg-surface-0"
        >
          <BackgroundClusters />
          <FullScreen fullScreenRef={fullScreenRef} />
          <div className="absolute top-2 left-3 z-20">
            <Status />
          </div>

          <div className="flex flex-5 items-end justify-center z-10">
            <Timer />
          </div>
          <div className="flex flex-4 justify-center z-10">
            <Report />
          </div>
        </main>
      </div>

      <footer className="mx-auto max-w-5xl">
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
