import { type PhaseType } from '../../pomodoro';

interface TimerPhaseLabelProps {
  phase: PhaseType;
}

const TimerPhaseLabel = (props: TimerPhaseLabelProps) => {
  return <div>{props.phase}</div>;
};

export default TimerPhaseLabel;
