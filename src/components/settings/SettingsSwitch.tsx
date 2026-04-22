import { motion } from 'motion/react';

interface SwitchProps {
  checked: boolean;
  onClick: () => void;
  ariaLabelledBy: string;
}

const Switch = (props: SwitchProps) => {
  return (
    <button
      aria-labelledby={props.ariaLabelledBy}
      aria-checked={props.checked}
      role="switch"
      type="button"
      onClick={props.onClick}
      className="relative inline-flex h-8 w-full items-center rounded border border-line p-1"
    >
      <motion.div
        initial={false}
        animate={{ x: props.checked ? '100%' : '0%' }}
        transition={{ duration: 0.15, ease: 'easeInOut' }}
        className="absolute top-1 left-1 h-[calc(100%-0.5rem)] w-[calc(50%-0.25rem)] rounded bg-surface-2"
      />

      <div className="relative z-10 flex w-full text-xs">
        <span
          className={`font-bold uppercase w-1/2 text-center transition-opacity text-foreground-0 ${
            props.checked ? 'opacity-50' : ''
          }`}
        >
          Off
        </span>
        <span
          className={`font-bold uppercase w-1/2 text-center transition-opacity text-foreground-0 ${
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
