import { motion } from 'motion/react';

interface SwitchProps {
  checked: boolean;
  onClick: () => void;
  ariaLabelledBy: string;
}

const Switch = (props: SwitchProps) => {
  return (
    <button
      type="button"
      role="switch"
      aria-labelledby={props.ariaLabelledBy}
      aria-checked={props.checked}
      className="relative h-8 w-full flex items-center rounded border border-line p-1"
      onClick={props.onClick}
    >
      <motion.div
        initial={false}
        animate={{ x: props.checked ? '100%' : '0%' }}
        transition={{ duration: 0.15, ease: 'easeInOut' }}
        className="absolute top-1 left-1 h-[calc(100%-0.5rem)] w-[calc(50%-0.25rem)] rounded bg-surface-2"
      />

      <div className="relative flex w-full text-xs">
        <span
          className={`font-semibold uppercase w-1/2 text-center transition duration-250 ease-out ${
            props.checked ? 'opacity-50' : ''
          }`}
        >
          Off
        </span>
        <span
          className={`font-semibold uppercase w-1/2 text-center transition duration-250 ease-out ${
            props.checked ? '' : 'opacity-50'
          }`}
        >
          On
        </span>
      </div>
    </button>
  );
};

export default Switch;
