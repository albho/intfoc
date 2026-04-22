import {
  Action,
  isCanResetPhase,
  isCanSkipPhase,
  TimerStatus,
  usePomodoroContext,
} from '../../pomodoro';
import { formatHHMMSS } from './helpers';
import TimerControls from './TimerControls';
import PhaseLabel from './TimerPhaseLabel';

const Timer = () => {
  const { state, dispatch } = usePomodoroContext();

  const remainingSec =
    state.currentPhase.targetSec - state.currentPhase.elapsedSec;

  const isPaused = state.timerStatus === TimerStatus.Paused;

  return (
    <section className="w-100 flex flex-col items-center">
      <PhaseLabel phase={state.currentPhase.phaseType} />
      <time aria-live="polite" className="font-mono text-timer">
        {formatHHMMSS(remainingSec)}
      </time>
      <TimerControls
        isCanReset={isCanResetPhase(
          state.timerStatus,
          state.currentPhase.elapsedSec,
        )}
        isCanSkip={isCanSkipPhase(
          state.timerStatus,
          state.currentPhase.elapsedSec,
        )}
        toggleBtnText={isPaused ? 'Start' : 'Pause'}
        handleReset={() => dispatch({ type: Action.Reset, now: Date.now() })}
        handleSkip={() => dispatch({ type: Action.Skip, now: Date.now() })}
        handleToggle={() =>
          isPaused
            ? dispatch({ type: Action.Start, now: Date.now() })
            : dispatch({ type: Action.Pause })
        }
      />
    </section>
  );
};

export default Timer;
