import {
  Phase,
  type CurrentPhaseIF,
  type PhaseRecordIF,
  type PhaseType,
  type SettingsTimerIF,
} from '../pomodoro';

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

const PhaseBarSchedule = {
  Past: 'Past',
  Current: 'Current',
  Future: 'Future',
} as const;

type PhaseBarScheduleType =
  (typeof PhaseBarSchedule)[keyof typeof PhaseBarSchedule];

interface PhaseBarIF {
  phaseType: PhaseType;
  targetSec: number;
  elapsedSec: number;
  schedule: PhaseBarScheduleType;
}

const clampProgress = (elapsedSec: number, targetSec: number) => {
  if (targetSec <= 0) return 0;
  return Math.max(0, Math.min(elapsedSec / targetSec, 1));
};

const phaseBar = (phase: PhaseBarIF, isRunning: boolean) => {
  const progress = clampProgress(phase.elapsedSec, phase.targetSec);

  const isPastIncomplete =
    phase.schedule === PhaseBarSchedule.Past && progress < 1;

  const isCurrent = phase.schedule === PhaseBarSchedule.Current;

  return (
    <div
      className={[
        'relative overflow-hidden rounded-md',
        'transition duration-100 ease-out',
        isCurrent && isRunning
          ? 'bg-glass-surface--hover'
          : isPastIncomplete
            ? PHASE_FILL[phase.phaseType].light
            : 'bg-glass-surface',
      ].join(' ')}
    >
      {progress > 0 && (
        <div
          className={[
            'absolute inset-x-0 bottom-0',
            'transition-[height] duration-100 ease-out',
            PHASE_FILL[phase.phaseType].solid,
          ].join(' ')}
          style={{
            height: progress < 0.01 ? '1px' : `${progress * 100}%`,
          }}
        />
      )}
    </div>
  );
};

const getPhaseBars = (
  history: PhaseRecordIF[],
  currentPhase: CurrentPhaseIF,
  timerSettings: SettingsTimerIF,
  focusPhasesInCycle: number,
): PhaseBarIF[] => {
  const lastLbIndx = history.findLastIndex(
    p => p.phaseType === Phase.LongBreak,
  );
  const currCyclePast = history.slice(lastLbIndx + 1);
  const phaseBars: PhaseBarIF[] = currCyclePast.map(p => ({
    phaseType: p.phaseType,
    targetSec: p.targetSec,
    elapsedSec: p.elapsedSec,
    schedule: PhaseBarSchedule.Past,
  }));

  phaseBars.push({
    phaseType: currentPhase.phaseType,
    targetSec: currentPhase.targetSec,
    elapsedSec: currentPhase.elapsedSec,
    schedule: PhaseBarSchedule.Current,
  });

  if (currentPhase.phaseType === Phase.LongBreak) {
    return phaseBars;
  }

  const PHASE_BAR_S = {
    phaseType: Phase.ShortBreak,
    targetSec: timerSettings.shortBreakSec,
    elapsedSec: 0,
    schedule: PhaseBarSchedule.Future,
  };
  const PHASE_BAR_L = {
    phaseType: Phase.LongBreak,
    targetSec: timerSettings.longBreakSec,
    elapsedSec: 0,
    schedule: PhaseBarSchedule.Future,
  };
  const PHASE_BAR_F = {
    phaseType: Phase.Focus,
    targetSec: timerSettings.focusSec,
    elapsedSec: 0,
    schedule: PhaseBarSchedule.Future,
  };

  const isCurrInLastInterval =
    focusPhasesInCycle >= timerSettings.numIntervalsPerCycle;

  const numFullCyclesToAdd =
    timerSettings.numIntervalsPerCycle - focusPhasesInCycle - 1;

  if (currentPhase.phaseType === Phase.ShortBreak) {
    if (isCurrInLastInterval) {
      return phaseBars.concat([PHASE_BAR_F, PHASE_BAR_L]);
    } else {
      const newPb = phaseBars.concat(
        repeatArr([PHASE_BAR_F, PHASE_BAR_S], numFullCyclesToAdd),
      );
      return newPb.concat([PHASE_BAR_F, PHASE_BAR_L]);
    }
  } else {
    if (isCurrInLastInterval) {
      phaseBars.push(PHASE_BAR_L);
      return phaseBars;
    } else {
      const newPb = phaseBars.concat(
        repeatArr([PHASE_BAR_S, PHASE_BAR_F], numFullCyclesToAdd),
      );
      newPb.push(PHASE_BAR_L);
      return newPb;
    }
  }
};

const repeatArr = (arr: PhaseBarIF[], n: number): PhaseBarIF[] => {
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(...arr);
  }
  return result;
};

const chunkBy2 = (arr: PhaseBarIF[]): PhaseBarIF[][] => {
  const result = [];
  for (let i = 0; i < arr.length; i += 2) {
    result.push([arr[i], arr[i + 1]]);
  }
  return result;
};

interface ReportCurrentCycleProps {
  isRunning: boolean;
  currentPhase: CurrentPhaseIF;
  history: PhaseRecordIF[];
  timerSettings: SettingsTimerIF;
  focusPhasesInCycle: number;
}

const ReportCurrentCycle = (props: ReportCurrentCycleProps) => {
  const phaseCols = chunkBy2(
    getPhaseBars(
      props.history,
      props.currentPhase,
      props.timerSettings,
      props.focusPhasesInCycle,
    ),
  );

  return (
    <div
      className="grid h-full gap-2"
      style={{
        gridTemplateColumns: `repeat(${phaseCols.length}, minmax(0, 1fr))`,
      }}
    >
      {phaseCols?.map((column, columnIndex) => {
        const [bottom, top] = column;

        const key = [
          bottom.schedule,
          bottom.phaseType,
          top.schedule,
          top.phaseType,
          columnIndex,
        ].join('-');

        return (
          <div
            key={key}
            id={key}
            className="grid h-full gap-2"
            style={{
              gridTemplateRows: `${column[1].targetSec}fr ${column[0].targetSec}fr`,
            }}
          >
            {phaseBar(column[1], props.isRunning)}
            {phaseBar(column[0], props.isRunning)}
          </div>
        );
      })}
    </div>
  );
};

export default ReportCurrentCycle;
