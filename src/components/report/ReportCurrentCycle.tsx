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
  settings: {
    timer: {
      focusSec: number;
      shortBreakSec: number;
      longBreakSec: number;
      numIntervalsPerCycle: number;
    };
  };
}

interface CycleCell {
  key: string;
  phaseType: PhaseType;
  targetSec: number;
  elapsedSec: number;
  isCurrent: boolean;
}

const clampProgress = (elapsedSec: number, targetSec: number) => {
  if (targetSec <= 0) return 0;
  return Math.max(0, Math.min(elapsedSec / targetSec, 1));
};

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

const getPlannedPhaseTypeForSlot = (
  slotIndex: number,
  numIntervalsPerCycle: number,
): PhaseType => {
  const isBottomRow = slotIndex % 2 === 0;

  if (isBottomRow) return Phase.Focus;

  const columnIndex = Math.floor(slotIndex / 2);
  const isLastColumn = columnIndex === numIntervalsPerCycle - 1;

  return isLastColumn ? Phase.LongBreak : Phase.ShortBreak;
};

const getPlannedTargetSecForSlot = (
  slotIndex: number,
  settings: ReportCurrentCycleProps['settings'],
): number => {
  const phaseType = getPlannedPhaseTypeForSlot(
    slotIndex,
    settings.timer.numIntervalsPerCycle,
  );

  switch (phaseType) {
    case Phase.Focus:
      return settings.timer.focusSec;
    case Phase.ShortBreak:
      return settings.timer.shortBreakSec;
    case Phase.LongBreak:
      return settings.timer.longBreakSec;
  }
};

const toCycleCell = (
  item: PhaseRecordIF | CurrentPhaseIF,
  fallbackKey: string,
  isCurrent: boolean,
): CycleCell => ({
  key: 'completedAt' in item ? `${item.completedAt}` : fallbackKey,
  phaseType: item.phaseType,
  targetSec: item.targetSec,
  elapsedSec: item.elapsedSec,
  isCurrent,
});

const ReportCurrentCycle = (props: ReportCurrentCycleProps) => {
  const { numIntervalsPerCycle } = props.settings.timer;
  const totalSlots = numIntervalsPerCycle * 2;

  const lastLongBreakIndex = props.history.findLastIndex(
    p => p.phaseType === Phase.LongBreak,
  );

  const cycleHistory = props.history.slice(lastLongBreakIndex + 1);
  const knownItems = [...cycleHistory, props.currentPhase].slice(0, totalSlots);

  const slots: (CycleCell | null)[] = Array.from(
    { length: totalSlots },
    (_, slotIndex) => {
      const item = knownItems[slotIndex];

      if (item) {
        return toCycleCell(
          item,
          `current-${slotIndex}`,
          slotIndex === knownItems.length - 1,
        );
      }

      return null;
    },
  );

  const columns = Array.from(
    { length: numIntervalsPerCycle },
    (_, columnIndex) => {
      const bottomSlotIndex = columnIndex * 2;
      const topSlotIndex = bottomSlotIndex + 1;

      const bottomCell =
        slots[bottomSlotIndex] ??
        ({
          key: `future-${bottomSlotIndex}`,
          phaseType: getPlannedPhaseTypeForSlot(
            bottomSlotIndex,
            numIntervalsPerCycle,
          ),
          targetSec: getPlannedTargetSecForSlot(
            bottomSlotIndex,
            props.settings,
          ),
          elapsedSec: 0,
          isCurrent: false,
        } satisfies CycleCell);

      const topCell =
        slots[topSlotIndex] ??
        ({
          key: `future-${topSlotIndex}`,
          phaseType: getPlannedPhaseTypeForSlot(
            topSlotIndex,
            numIntervalsPerCycle,
          ),
          targetSec: getPlannedTargetSecForSlot(topSlotIndex, props.settings),
          elapsedSec: 0,
          isCurrent: false,
        } satisfies CycleCell);

      return {
        top: topCell,
        bottom: bottomCell,
      };
    },
  );

  const renderCell = (cell: CycleCell) => {
    const progress = clampProgress(cell.elapsedSec, cell.targetSec);

    return (
      <div
        key={cell.key}
        className={[
          'relative overflow-hidden rounded',
          'transition duration-250',
          props.isRunning && cell.isCurrent ? 'bg-surface-2' : 'bg-surface-1',
        ].join(' ')}
      >
        {progress > 0 && (
          <div
            className={`absolute inset-x-0 bottom-0 ${getFillClass(cell.phaseType, cell.isCurrent)}`}
            style={{ height: `${progress * 100}%` }}
          />
        )}
      </div>
    );
  };

  return (
    <div
      className="grid h-full gap-2"
      style={{
        gridTemplateColumns: `repeat(${numIntervalsPerCycle}, minmax(0, 1fr))`,
      }}
    >
      {columns.map((column, columnIndex) => (
        <div
          key={`column-${columnIndex}`}
          className="grid h-full gap-2"
          style={{
            gridTemplateRows: `${column.top.targetSec}fr ${column.bottom.targetSec}fr`,
          }}
        >
          {renderCell(column.top)}
          {renderCell(column.bottom)}
        </div>
      ))}
    </div>
  );
};

export default ReportCurrentCycle;
