import { Phase } from '../../pomodoro';
import { PhaseBarSchedule, type PhaseBarIF } from './CurrentCycle';

const clampProgress = (elapsedSec: number, targetSec: number) => {
  if (targetSec <= 0) return 0;
  return Math.max(0, Math.min(elapsedSec / targetSec, 1));
};

const PHASE_FILL = {
  [Phase.Focus]: {
    solid: 'bg-accent-0',
    light: 'bg-accent-surface-0',
  },
  [Phase.ShortBreak]: {
    solid: 'bg-accent-1',
    light: 'bg-accent-surface-1',
  },
  [Phase.LongBreak]: {
    solid: 'bg-accent-2',
    light: 'bg-accent-surface-2',
  },
};

interface PhaseBarProps {
  phase: PhaseBarIF;
  isRunning: boolean;
}

const MIN_VISIBLE_PROGRESS = 0.01;

const PhaseBar = (props: PhaseBarProps) => {
  const progress = clampProgress(props.phase.elapsedSec, props.phase.targetSec);

  const visibleProgress =
    progress > 0 ? Math.max(progress, MIN_VISIBLE_PROGRESS) : 0;

  const isPastIncomplete =
    props.phase.schedule === PhaseBarSchedule.Past && progress < 1;

  const isCurrent = props.phase.schedule === PhaseBarSchedule.Current;

  return (
    <div
      className={[
        'relative overflow-hidden rounded-md',
        'transition duration-250 ease-out',
        isCurrent && props.isRunning
          ? 'bg-glass-surface--hover'
          : isPastIncomplete
            ? PHASE_FILL[props.phase.phaseType].light
            : 'bg-glass-surface',
      ].join(' ')}
    >
      {visibleProgress > 0 && (
        <div
          className={[
            'absolute inset-x-0 bottom-0',
            'transition-[height] duration-250 ease-out',
            PHASE_FILL[props.phase.phaseType].solid,
          ].join(' ')}
          style={{
            height: `${visibleProgress * 100}%`,
          }}
        />
      )}
    </div>
  );
};

export default PhaseBar;
