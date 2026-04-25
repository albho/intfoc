import { SvgReset, SvgSkip } from './svgs';

interface ControlsProps {
  isCanReset: boolean;
  isCanSkip: boolean;
  toggleBtnText: string;
  handleReset: () => void;
  handleSkip: () => void;
  handleToggle: () => void;
}

const Controls = (props: ControlsProps) => {
  return (
    <div className="w-full flex items-center gap-2 px-4">
      <button
        type="button"
        aria-label="Reset"
        title="Reset"
        className="p-3 opacity-25 enabled:opacity-100 enabled:hover:opacity-50 transition duration-250 ease-out"
        disabled={!props.isCanReset}
        onClick={props.handleReset}
      >
        <SvgReset />
      </button>
      <button
        type="button"
        onClick={props.handleToggle}
        className={[
          'flex-grow p-3 rounded-full',
          'text-lg font-mono uppercase bg-glass-card backdrop-blur-sm border border-glass-card-border',
          'hover:bg-glass-card--hover hover:border-glass-card-border--hover hover:ease-out',
          'transition duration-250 ease-out',
        ].join(' ')}
      >
        {props.toggleBtnText}
      </button>
      <button
        type="button"
        aria-label="Skip"
        title="Skip"
        className="p-3 opacity-25 enabled:opacity-100 enabled:hover:opacity-50 transition duration-250 ease-out"
        disabled={!props.isCanSkip}
        onClick={props.handleSkip}
      >
        <SvgSkip />
      </button>
    </div>
  );
};

export default Controls;
