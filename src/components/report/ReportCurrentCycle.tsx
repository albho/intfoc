import {
  Phase,
  type CurrentPhaseIF,
  type PhaseRecordIF,
  type PhaseType,
} from '../../pomodoro';

interface ReportCurrentCycleProps {
  currentPhase: CurrentPhaseIF;
  history: PhaseRecordIF[];
}

const clampProgress = (elapsedSec: number, targetSec: number) => {
  if (targetSec <= 0) return 0;
  return Math.max(0, Math.min(elapsedSec / targetSec, 1));
};

// grid placement mapping
const fillOrderToGridIndex = [4, 0, 5, 1, 6, 2, 7, 3];

const getAccentIdx = (phaseType: PhaseType) => {
  switch (phaseType) {
    case Phase.Focus:
      return 0;
    case Phase.ShortBreak:
      return 1;
    case Phase.LongBreak:
      return 2;
    default:
      return 0;
  }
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
    <div className="h-full grid grid-cols-4 grid-rows-[1fr_5fr] gap-2">
      {cells.map((item, i) => {
        const progress = item
          ? clampProgress(item.elapsedSec, item.targetSec)
          : 0;

        const accentIdx = item ? getAccentIdx(item.phaseType) : 0;
        const isCurrent = item === currentItem;

        const fillClass = isCurrent
          ? `bg-accent-${accentIdx}`
          : `bg-accent-soft-${accentIdx}`;

        return (
          <div
            key={item && 'completedAt' in item ? item.completedAt : `cell-${i}`}
            className="relative overflow-hidden rounded bg-surface-1"
          >
            <div
              className={`absolute inset-x-0 bottom-0 ${fillClass}`}
              style={{ height: `${progress * 100}%` }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default ReportCurrentCycle;
