import { useEffect } from 'react';
import {
  Action,
  isCanResetPhase,
  isCanSkipPhase,
  TimerStatus,
  usePomodoroContext,
} from '../pomodoro';
import MainTimerControls from './MainTimerControls';
import { unlockAudio } from './helpers/playNotif';

const formatHHMMSS = (totalSec: number): string => {
  const safe = Math.max(0, Math.ceil(totalSec));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
};

const MainTimerDisplay = () => {
  const { state, dispatch } = usePomodoroContext();

  const remainingSec =
    state.currentPhase.targetSec - state.currentPhase.elapsedSec;

  const isPaused = state.timerStatus === TimerStatus.Paused;

  const formattedTime = formatHHMMSS(remainingSec);

  useEffect(() => {
    const prevTitle = document.title;

    document.title = `IntFoc • ${state.currentPhase.phaseType} ${formattedTime}`;

    return () => {
      document.title = prevTitle;
    };
  }, [formattedTime, state.currentPhase.phaseType]);

  return (
    <section className="w-100 flex flex-col items-center">
      <time aria-live="polite" className="font-mono text-timer">
        {formattedTime}
      </time>
      <MainTimerControls
        isCanReset={isCanResetPhase(state.currentPhase.elapsedSec)}
        isCanSkip={isCanSkipPhase(state.currentPhase.elapsedSec)}
        toggleBtnText={isPaused ? 'Start' : 'Pause'}
        handleReset={() => dispatch({ type: Action.Reset, now: Date.now() })}
        handleSkip={() => dispatch({ type: Action.Skip, now: Date.now() })}
        handleToggle={() => {
          if (isPaused) {
            unlockAudio();
            dispatch({ type: Action.Start, now: Date.now() });
          } else {
            dispatch({ type: Action.Pause });
          }
        }}
      />
    </section>
  );
};

export default MainTimerDisplay;
