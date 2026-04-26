import { Phase, type CurrentPhaseIF, type PhaseRecordIF } from '../pomodoro';

interface ReportSummaryStats {
  numFocusSessionsCompleted: number;
  numCyclesCompleted: number;
  numSecsFocused: number;
  numSecsOnBreak: number;
}

const getInitialStats = (currentPhase: CurrentPhaseIF): ReportSummaryStats => ({
  numFocusSessionsCompleted: 0,
  numCyclesCompleted: 0,
  numSecsFocused:
    currentPhase.phaseType === Phase.Focus ? currentPhase.elapsedSec : 0,
  numSecsOnBreak:
    currentPhase.phaseType === Phase.Focus ? 0 : currentPhase.elapsedSec,
});

const getStats = (
  history: PhaseRecordIF[],
  currentPhase: CurrentPhaseIF,
): ReportSummaryStats => {
  return history.reduce((stats, { phaseType, elapsedSec }) => {
    switch (phaseType) {
      case Phase.Focus: {
        stats.numFocusSessionsCompleted += 1;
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
    <span className="text-xl">
      {hours}
      <span className="text-sm text-foreground-1">M</span>
    </span>
  ) : (
    <span className="text-xl">
      {hours}
      <span className="text-sm text-foreground-1 mr-2">H</span>
      {String(minutes).padStart(2, '0')}
      <span className="text-sm text-foreground-1">M</span>
    </span>
  );
};

interface ReportSummaryProps {
  currentPhase: CurrentPhaseIF;
  history: PhaseRecordIF[];
}

const ReportSummary = (props: ReportSummaryProps) => {
  const {
    numFocusSessionsCompleted,
    numCyclesCompleted,
    numSecsFocused,
    numSecsOnBreak,
  } = getStats(props.history, props.currentPhase);

  const tiles = [
    {
      value: numFocusSessionsCompleted,
      label: `focus ${numFocusSessionsCompleted === 1 ? 'block' : 'blocks'}`,
      bgClass: 'bg-glass-surface',
    },
    {
      value: numCyclesCompleted,
      label: numCyclesCompleted === 1 ? 'cycle' : 'cycles',
      bgClass: 'bg-accent-surface-2',
    },
    {
      value: formatDurationCompact(numSecsFocused),
      label: 'focused',
      bgClass: 'bg-accent-surface-0',
    },
    {
      value: formatDurationCompact(numSecsOnBreak),
      label: 'on break',
      bgClass: 'bg-accent-surface-1',
    },
  ];

  return (
    <div className="h-full grid grid-cols-2 auto-rows-fr gap-2">
      {tiles.map((tile, i) => (
        <div
          key={i}
          className={`${tile.bgClass} rounded-md flex flex-col items-center justify-center`}
        >
          <div className="text-xl font-mono">{tile.value}</div>

          <div className="text-sm text-foreground-1">{tile.label}</div>
        </div>
      ))}
    </div>
  );
};

export default ReportSummary;
