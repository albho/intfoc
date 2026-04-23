import { useEffect, useRef, useState } from 'react';
import IntFocLogo from './components/logo';
import NotificationPlayer from './components/notificationPlayer';
import Report from './components/report';
import Settings from './components/settings';
import Status from './components/status';
import ThemeToggle from './components/themeToggle';
import Timer from './components/timer';
import { PomodoroProvider } from './pomodoro';

type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type FullscreenElement = HTMLDivElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

const IntFoc = () => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const syncFullscreenState = () => {
      const doc = document as FullscreenDocument;
      const fullscreenElement =
        doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;

      setIsFullscreen(fullscreenElement === divRef.current);
    };

    syncFullscreenState();

    document.addEventListener('fullscreenchange', syncFullscreenState);
    document.addEventListener(
      'webkitfullscreenchange',
      syncFullscreenState as EventListener,
    );

    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreenState);
      document.removeEventListener(
        'webkitfullscreenchange',
        syncFullscreenState as EventListener,
      );
    };
  }, []);

  const enterFullscreen = async () => {
    const el = divRef.current as FullscreenElement | null;
    if (!el) return;

    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
    } catch {
      // noop
    }
  };

  const exitFullscreen = async () => {
    const doc = document as FullscreenDocument;

    try {
      if (doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
    } catch {
      // noop
    }
  };

  return (
    <div className="mx-auto min-w-xs max-w-5xl px-3">
      <h1 className="sr-only">IntFoc: Interval Focus Pomodoro Timer</h1>
      <NotificationPlayer />

      <div className="flex h-dvh min-h-160 flex-col">
        <header className="flex items-center justify-between py-4">
          <IntFocLogo />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Settings />
          </div>
        </header>

        <main
          ref={divRef}
          className="relative mb-4 flex flex-1 flex-col bg-surface-0"
        >
          <div className="absolute top-2 left-3">
            <Status />
          </div>
          {isFullscreen ? (
            <button
              type="button"
              onClick={exitFullscreen}
              className="absolute top-0 right-0 m-1 opacity-25 transition duration-150 hover:opacity-50"
              aria-label="Exit fullscreen"
              title="Exit fullscreen"
            >
              <svg
                aria-hidden="true"
                className="text-foreground-1"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 -960 960 960"
                width="24"
              >
                <path d="M240-120v-120H120v-80h200v200h-80Zm400 0v-200h200v80H720v120h-80ZM120-640v-80h120v-120h80v200H120Zm520 0v-200h80v120h120v80H640Z" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onClick={enterFullscreen}
              className="absolute top-0 right-0 m-1 opacity-25 transition duration-150 hover:opacity-50"
              aria-label="Enter fullscreen"
              title="Enter fullscreen"
            >
              <svg
                aria-hidden="true"
                className="text-foreground-1"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 -960 960 960"
                width="24"
              >
                <path d="M120-120v-200h80v120h120v80H120Zm520 0v-80h120v-120h80v200H640ZM120-640v-200h200v80H200v120h-80Zm640 0v-120H640v-80h200v200h-80Z" />
              </svg>
            </button>
          )}

          <div className="flex flex-5 items-end justify-center">
            <Timer />
          </div>
          <div className="flex flex-4 justify-center">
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
