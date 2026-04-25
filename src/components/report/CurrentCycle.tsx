import {
  Phase,
  type CurrentPhaseIF,
  type PhaseRecordIF,
  type PhaseType,
  type SettingsTimerIF,
} from '../../pomodoro';
import PhaseBar from './PhaseBar';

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

export const PhaseBarSchedule = {
  Past: 'Past',
  Current: 'Current',
  Future: 'Future',
} as const;

export type PhaseBarScheduleType =
  (typeof PhaseBarSchedule)[keyof typeof PhaseBarSchedule];

export interface PhaseBarIF {
  phaseType: PhaseType;
  targetSec: number;
  elapsedSec: number;
  schedule: PhaseBarScheduleType;
}

const PHASE_BAR_FUTURE = {
  elapsedSec: 0,
  schedule: PhaseBarSchedule.Future,
};

interface CurrentCycleProps {
  isRunning: boolean;
  currentPhase: CurrentPhaseIF;
  history: PhaseRecordIF[];
  timerSettings: SettingsTimerIF;
  focusPhasesInCycle: number;
}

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
    ...PHASE_BAR_FUTURE,
  };
  const PHASE_BAR_L = {
    phaseType: Phase.LongBreak,
    targetSec: timerSettings.longBreakSec,
    ...PHASE_BAR_FUTURE,
  };
  const PHASE_BAR_F = {
    phaseType: Phase.Focus,
    targetSec: timerSettings.focusSec,
    ...PHASE_BAR_FUTURE,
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

const CurrentCycle = (props: CurrentCycleProps) => {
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
            <PhaseBar phase={column[1]} isRunning={props.isRunning} />
            <PhaseBar phase={column[0]} isRunning={props.isRunning} />
          </div>
        );
      })}
    </div>
  );
};

export default CurrentCycle;
