import {
  Phase,
  type CurrentPhaseIF,
  type PhaseRecordIF,
} from '../../pomodoro';

interface ReportCurrentCycleProps {
  currentPhase: CurrentPhaseIF;
  history: PhaseRecordIF[];
}

const ReportCurrentCycle = (props: ReportCurrentCycleProps) => {
  const lastLongBreakIndex = props.history.findLastIndex(
    phase => phase.phaseType === Phase.LongBreak,
  );

  const currentCycleHistory =
    lastLongBreakIndex === -1
      ? props.history
      : props.history.slice(lastLongBreakIndex + 1);

  return (
    <div>
      <div>
        {currentCycleHistory.map(phase => (
          <div key={phase.completedAt}>
            {phase.elapsedSec} / {phase.targetSec}
          </div>
        ))}

        <div>
          {props.currentPhase.elapsedSec} / {props.currentPhase.targetSec}
        </div>
      </div>
    </div>
  );
};

export default ReportCurrentCycle;
