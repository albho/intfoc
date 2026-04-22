interface VolumeSliderProps {
  value: number;
  onChange: (value: number) => void;
  ariaLabelledBy: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const VolumeSlider = (props: VolumeSliderProps) => {
  const updateFromClientX = (clientX: number, element: HTMLButtonElement) => {
    const rect = element.getBoundingClientRect();
    const percent = clamp((clientX - rect.left) / rect.width, 0, 1);
    props.onChange(Math.round(percent * 100));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    const element = event.currentTarget;

    updateFromClientX(event.clientX, element);

    const handlePointerMove = (moveEvent: PointerEvent) => {
      updateFromClientX(moveEvent.clientX, element);
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        event.preventDefault();
        props.onChange(clamp(props.value - 5, 0, 100));
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        event.preventDefault();
        props.onChange(clamp(props.value + 5, 0, 100));
        break;
      case 'Home':
        event.preventDefault();
        props.onChange(0);
        break;
      case 'End':
        event.preventDefault();
        props.onChange(100);
        break;
    }
  };

  return (
    <button
      type="button"
      role="slider"
      aria-labelledby={props.ariaLabelledBy}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={props.value}
      aria-valuetext={`${props.value}%`}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      className="relative inline-flex h-8 w-full items-center overflow-hidden rounded border border-line select-none touch-none"
    >
      <div
        className="absolute top-0 left-0 h-full bg-surface-2"
        style={{ width: `${props.value}%` }}
      />

      <div className="relative z-10 flex w-full items-center justify-center">
        <span className="text-xs font-bold text-foreground-0">
          {props.value}
        </span>
      </div>
    </button>
  );
};

export default VolumeSlider;
