import { useEffect, useState } from 'react';
import {
  Phase,
  type CurrentPhaseIF,
  type PhaseRecordIF,
  type SettingsTimerIF,
} from '../../../pomodoro';
import PhaseBar from './PhaseBar';
import { PhaseBarSchedule, type PhaseBarIF } from './types';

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
  const [phaseCols, setPhaseCols] = useState<null | PhaseBarIF[][]>(null);

  useEffect(() => {
    setPhaseCols(
      chunkBy2(
        getPhaseBars(
          props.history,
          props.currentPhase,
          props.timerSettings,
          props.focusPhasesInCycle,
        ),
      ),
    );
  }, [
    props.history,
    props.currentPhase,
    props.timerSettings,
    props.focusPhasesInCycle,
  ]);

  return phaseCols === null ? null : (
    <div
      className="grid h-full gap-2"
      style={{
        gridTemplateColumns: `repeat(${phaseCols.length}, minmax(0, 1fr))`,
      }}
    >
      {phaseCols?.map((column, columnIndex) => (
        <div
          key={`column-${columnIndex}`}
          className="grid h-full gap-2"
          style={{
            gridTemplateRows: `${column[1].targetSec}fr ${column[0].targetSec}fr`,
          }}
        >
          <PhaseBar phase={column[1]} isRunning={props.isRunning} />
          <PhaseBar phase={column[0]} isRunning={props.isRunning} />
        </div>
      ))}
    </div>
  );
};

export default CurrentCycle;
