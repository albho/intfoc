import { useRef } from 'react';
import { SvgIntFocLogo } from './components/assets/svgs';
import BgWrapperAndBtn from './components/BgWrapperAndBtn';
import Footer from './components/Footer';
import FullScreenBtn from './components/FullScreenBtn';
import MainTimerDisplay from './components/MainTimerDisplay';
import NotifAudioAutoPlayer from './components/NotifAudioAutoPlayer';
import ReportsContainer from './components/ReportsContainer';
import SettingsContainer from './components/SettingsContainer';
import StatusIndicator from './components/StatusIndicator';
import ThemeSelect from './components/ThemeSelect';
import { PomodoroProvider } from './pomodoro';

const IntFoc = () => {
  const fullScreenRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="mx-auto min-w-xs max-w-5xl px-3">
      <h1 className="sr-only">IntFoc: Interval Focus Pomodoro Timer</h1>
      <NotifAudioAutoPlayer />

      <div className="flex h-dvh min-h-160 flex-col">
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
          <div className="absolute top-1 right-1 m-px flex flex-col gap-2">
            <FullScreenBtn fullScreenRef={fullScreenRef} />
            <BgWrapperAndBtn />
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
