import {
  Phase,
  type CurrentPhaseStats,
  type PhaseRecord,
} from '../../pomodoro';

interface ReportSummaryProps {
  currentPhase: CurrentPhaseStats;
  history: PhaseRecord[];
}

interface SummaryStats {
  numCyclesCompleted: number;
  numSecsFocused: number;
  numSecsOnBreak: number;
}

const getInitialStats = (currentPhase: CurrentPhaseStats): SummaryStats => ({
  numCyclesCompleted: 0,
  numSecsFocused:
    currentPhase.phaseType === Phase.Focus ? currentPhase.elapsedSec : 0,
  numSecsOnBreak:
    currentPhase.phaseType === Phase.Focus ? 0 : currentPhase.elapsedSec,
});

const getStats = (
  history: PhaseRecord[],
  currentPhase: CurrentPhaseStats,
): SummaryStats => {
  return history.reduce((stats, { phaseType, elapsedSec }) => {
    switch (phaseType) {
      case Phase.Focus: {
        stats.numSecsFocused += elapsedSec;
        break;
      }

      case Phase.ShortBreak: {
        stats.numSecsOnBreak += elapsedSec;
        break;
      }

      case Phase.LongBreak: {
        stats.numSecsOnBreak += elapsedSec;
        stats.numCyclesCompleted += 1;
        break;
      }
    }

    return stats;
  }, getInitialStats(currentPhase));
};

const formatDurationCompact = (totalSec: number) => {
  const totalMinutes = Math.floor(totalSec / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return hours === 0 ? (
    <span>
      {minutes}
      <span>M</span>
    </span>
  ) : (
    <span>
      {hours}
      <span>H</span>
      {String(minutes).padStart(2, '0')}
      <span>M</span>
    </span>
  );
};

const ReportSummary = (props: ReportSummaryProps) => {
  const { numCyclesCompleted, numSecsFocused, numSecsOnBreak } = getStats(
    props.history,
    props.currentPhase,
  );

  return (
    <div>
      <div>
        <div>{numCyclesCompleted}</div>
        <div>cycles completed</div>
      </div>

      <div>
        <div>{formatDurationCompact(numSecsFocused)}</div>
        <div>focused</div>
      </div>

      <div>
        <div>{formatDurationCompact(numSecsOnBreak)}</div>
        <div>on break</div>
      </div>
    </div>
  );
};

export default ReportSummary;
