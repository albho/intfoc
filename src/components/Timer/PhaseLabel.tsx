import { type PhaseType } from '../../pomodoro';

interface PhaseLabelProps {
  phase: PhaseType;
}

const PhaseLabel = (props: PhaseLabelProps) => {
  return <div>{props.phase}</div>;
};

export default PhaseLabel;
