interface TimerControlsProps {
  isCanReset: boolean;
  isCanSkip: boolean;
  toggleBtnText: string;
  handleReset: () => void;
  handleSkip: () => void;
  handleToggle: () => void;
}

const TimerControls = (props: TimerControlsProps) => {
  return (
    <div className="w-full flex items-center gap-2 px-4">
      <button
        type="button"
        aria-label="Reset"
        title="Reset"
        className="p-3 opacity-25 enabled:opacity-100 enabled:hover:opacity-50 transition duration-150 ease-out"
        disabled={!props.isCanReset}
        onClick={props.handleReset}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="size-5"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
        >
          <path d="M440-122q-121-15-200.5-105.5T160-440q0-66 26-126.5T260-672l57 57q-38 34-57.5 79T240-440q0 88 56 155.5T440-202v80Zm80 0v-80q87-16 143.5-83T720-440q0-100-70-170t-170-70h-3l44 44-56 56-140-140 140-140 56 56-44 44h3q134 0 227 93t93 227q0 121-79.5 211.5T520-122Z" />
        </svg>
      </button>
      <button
        type="button"
        onClick={props.handleToggle}
        className={[
          'flex-grow p-3 rounded-full',
          'text-lg font-mono uppercase bg-glass-card border border-glass-card-border',
          'hover:bg-glass-card--hover hover:border-glass-card-border--hover hover:ease-out',
          'transition duration-150',
        ].join(' ')}
      >
        {props.toggleBtnText}
      </button>
      <button
        type="button"
        aria-label="Skip"
        title="Skip"
        className="p-3 opacity-25 enabled:opacity-100 enabled:hover:opacity-50 transition duration-150 ease-out"
        disabled={!props.isCanSkip}
        onClick={props.handleSkip}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="size-5"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
        >
          <path d="M660-240v-480h80v480h-80Zm-440 0v-480l360 240-360 240Zm80-240Zm0 90 136-90-136-90v180Z" />
        </svg>
      </button>
    </div>
  );
};

export default TimerControls;
