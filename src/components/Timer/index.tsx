import {
  Action,
  isCanResetPhase,
  isCanSkipPhase,
  TimerStatus,
  usePomodoroContext,
} from '../../pomodoro';
import { formatHHMMSS } from '../../util/helpers';
import PhaseLabel from './PhaseLabel';
import TimerControls from './TimerControls';

const Timer = () => {
  const { state, dispatch } = usePomodoroContext();

  const remainingSec =
    state.currentPhase.targetTime - state.currentPhase.elapsed;

  const isPaused = state.status === TimerStatus.Paused;

  return (
    <section>
      <PhaseLabel phase={state.currentPhase.phaseType} />
      <time aria-live="polite">{formatHHMMSS(remainingSec)}</time>
      <TimerControls
        isCanReset={isCanResetPhase(state.status, state.currentPhase.elapsed)}
        isCanSkip={isCanSkipPhase(state.status, state.currentPhase.elapsed)}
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
