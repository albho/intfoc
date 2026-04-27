import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { SvgIntFocLogo } from './components/assets/svgs';
import BgCanvas from './components/BgCanvas';
import BgToggleBtn from './components/BgToggleBtn';
import Footer from './components/Footer';
import FullScreenBtn from './components/FullScreenBtn';
import MainTimerDisplay from './components/MainTimerDisplay';
import NotifAudioAutoPlayer from './components/NotifAudioAutoPlayer';
import ReportsContainer from './components/ReportsContainer';
import SettingsContainer from './components/SettingsContainer';
import StatusIndicator from './components/StatusIndicator';
import ThemeSelect from './components/ThemeSelect';
import { PomodoroProvider } from './pomodoro';

const BG_IS_SHOW_STORAGE_KEY = 'intfoc-show-background';

const getInitialIsShow = () => {
  if (typeof window === 'undefined') return true;

  const stored = window.localStorage.getItem(BG_IS_SHOW_STORAGE_KEY);

  return stored === null ? true : stored === 'true';
};

const IntFoc = () => {
  const [isShowBg, setIsShowBg] = useState(getInitialIsShow);

  const handleToggleBg = () => {
    setIsShowBg(prev => {
      const next = !prev;
      window.localStorage.setItem(BG_IS_SHOW_STORAGE_KEY, String(next));
      return next;
    });
  };

  const fullScreenRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="mx-auto min-w-xs max-w-5xl px-3">
      <h1 className="sr-only">IntFoc: Interval Focus Pomodoro Timer</h1>
      <NotifAudioAutoPlayer />

      <div className="flex h-svh min-h-120 flex-col">
        <header className="flex items-center justify-between py-4">
          <SvgIntFocLogo />
          <div className="flex items-center gap-4">
            <ThemeSelect />
            <SettingsContainer />
          </div>
        </header>

        <main
          ref={fullScreenRef}
          className="relative mb-4 flex flex-1 flex-col bg-surface-0"
        >
          <AnimatePresence>
            {isShowBg && (
              <motion.div
                key="canvas-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute inset-0"
              >
                <BgCanvas />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute top-1 right-1 m-px flex flex-col gap-2">
            <FullScreenBtn fullScreenRef={fullScreenRef} />
            <BgToggleBtn isShowBg={isShowBg} handleToggle={handleToggleBg} />
          </div>
          <div className="absolute top-2 left-3 z-20">
            <StatusIndicator />
          </div>

          <div className="flex flex-5 items-end justify-center z-10">
            <MainTimerDisplay />
          </div>
          <div className="flex flex-4 justify-center z-10">
            <ReportsContainer />
          </div>
        </main>
      </div>

      <Footer />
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
