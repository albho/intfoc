import {
  Action,
  isCanResetPhase,
  isCanSkipPhase,
  Phase,
  TimerStatus,
  usePomodoroContext,
} from '../../pomodoro';
import { formatHHMMSS } from './helpers';
import TimerControls from './TimerControls';

const Timer = () => {
  const { state, dispatch } = usePomodoroContext();

  const remainingSec =
    state.currentPhase.targetSec - state.currentPhase.elapsedSec;

  const isPaused = state.timerStatus === TimerStatus.Paused;

  return (
    <section className="w-100 flex flex-col items-center">
      <div
        className={[
          'relative flex gap-2 items-center',
          'text-sm font-mono uppercase',
          'transition duration-150',
          'before:content-[""] before:w-2 before:h-2 before:rounded-full before:ring-3',
          'before:transition before:duration-150',
          state.timerStatus === TimerStatus.Paused
            ? 'opacity-50 before:bg-foreground-1 before:ring-transparent'
            : state.currentPhase.phaseType === Phase.Focus
              ? 'before:bg-accent-0 before:ring-accent-surface-0'
              : state.currentPhase.phaseType === Phase.ShortBreak
                ? 'before:bg-accent-1 before:ring-accent-surface-1'
                : 'before:bg-accent-2 before:ring-accent-surface-2',
        ].join(' ')}
      >
        {state.currentPhase.phaseType}
      </div>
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
