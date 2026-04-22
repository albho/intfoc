import { type PhaseType } from '../../pomodoro';

interface TimerPhaseLabelProps {
  phase: PhaseType;
}

const TimerPhaseLabel = (props: TimerPhaseLabelProps) => {
  return <div className="text-sm font-mono uppercase">{props.phase}</div>;
};

export default TimerPhaseLabel;
