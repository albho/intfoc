import {
  Phase,
  type CurrentPhaseIF,
  type PhaseRecordIF,
  type PhaseType,
} from '../../pomodoro';

interface ReportCurrentCycleProps {
  isRunning: boolean;
  currentPhase: CurrentPhaseIF;
  history: PhaseRecordIF[];
}

const clampProgress = (elapsedSec: number, targetSec: number) => {
  if (targetSec <= 0) return 0;
  return Math.max(0, Math.min(elapsedSec / targetSec, 1));
};

// grid placement mapping
const fillOrderToGridIndex = [4, 0, 5, 1, 6, 2, 7, 3];

const PHASE_FILL_CLASS: Record<
  PhaseType,
  { current: string; complete: string }
> = {
  [Phase.Focus]: {
    current: 'bg-accent-0',
    complete: 'bg-accent-surface-0',
  },
  [Phase.ShortBreak]: {
    current: 'bg-accent-1',
    complete: 'bg-accent-surface-1',
  },
  [Phase.LongBreak]: {
    current: 'bg-accent-2',
    complete: 'bg-accent-surface-2',
  },
};

const getFillClass = (phaseType: PhaseType, isCurrent: boolean) => {
  const phaseClasses = PHASE_FILL_CLASS[phaseType];
  return isCurrent ? phaseClasses.current : phaseClasses.complete;
};

const ReportCurrentCycle = (props: ReportCurrentCycleProps) => {
  const allItems = [...props.history, props.currentPhase];

  const lastLongBreakIndex = props.history.findLastIndex(
    p => p.phaseType === Phase.LongBreak,
  );

  const items = allItems.slice(
    lastLongBreakIndex + 1,
    lastLongBreakIndex + 1 + 8,
  );

  const cells: (PhaseRecordIF | CurrentPhaseIF | null)[] = Array(8).fill(null);

  items.forEach((item, i) => {
    cells[fillOrderToGridIndex[i]] = item;
  });

  const currentItem = items[items.length - 1];

  return (
    <div className="grid h-full grid-cols-4 grid-rows-[1fr_5fr] gap-2">
      {cells.map((item, i) => {
        const progress = item
          ? clampProgress(item.elapsedSec, item.targetSec)
          : 0;

        const isCurrent = item === currentItem;

        return (
          <div
            key={item && 'completedAt' in item ? item.completedAt : `cell-${i}`}
            className={[
              'relative overflow-hidden rounded',
              'transition duration-250',
              props.isRunning && isCurrent ? 'bg-surface-2' : 'bg-surface-1',
            ].join(' ')}
          >
            {item && (
              <div
                className={`absolute inset-x-0 bottom-0 ${getFillClass(item.phaseType, isCurrent)}`}
                style={{ height: `${progress * 100}%` }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ReportCurrentCycle;
