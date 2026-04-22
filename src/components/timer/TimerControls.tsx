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
        aria-label="Reset"
        className="p-3 opacity-25 enabled:opacity-100 enabled:hover:text-foreground-1 transition duration-150 ease-out"
        type="button"
        onClick={props.handleReset}
        disabled={!props.isCanReset}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="text-inherit"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
        >
          <path d="M440-122q-121-15-200.5-105.5T160-440q0-66 26-126.5T260-672l57 57q-38 34-57.5 79T240-440q0 88 56 155.5T440-202v80Zm80 0v-80q87-16 143.5-83T720-440q0-100-70-170t-170-70h-3l44 44-56 56-140-140 140-140 56 56-44 44h3q134 0 227 93t93 227q0 121-79.5 211.5T520-122Z" />
        </svg>
      </button>
      <button
        type="button"
        onClick={props.handleToggle}
        className={[
          'flex-grow p-3 rounded-full',
          'text-lg font-mono uppercase bg-surface-2',
          'hover:bg-surface-3 hover:ease-out',
          'transition duration-150',
        ].join(' ')}
      >
        {props.toggleBtnText}
      </button>
      <button
        aria-label="Skip"
        className="p-3 opacity-25 enabled:opacity-100 enabled:hover:text-foreground-1 transition duration-150 ease-out"
        type="button"
        onClick={props.handleSkip}
        disabled={!props.isCanSkip}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
        >
          <path d="M660-240v-480h80v480h-80Zm-440 0v-480l360 240-360 240Zm80-240Zm0 90 136-90-136-90v180Z" />
        </svg>
      </button>
    </div>
  );
};

export default TimerControls;
