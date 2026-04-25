import { AnimatePresence, motion } from 'motion/react';
import {
  useEffect,
  useId,
  useRef,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { MotionSvgClose, MotionSvgGear } from './svgs';

interface BtnDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  children: ReactNode;
}

const BtnDialog = (props: BtnDialogProps) => {
  const dialogId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!props.isOpen) return;

    const closeDialog = () => {
      props.setIsOpen(false);
      btnRef.current?.focus();
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeDialog();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDialog();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [props.isOpen]);

  return (
    <>
      <AnimatePresence>
        {props.isOpen && (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/10 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      <div ref={rootRef} className="relative z-50">
        <button
          ref={btnRef}
          type="button"
          title="Settings"
          aria-label="Settings"
          aria-haspopup="dialog"
          aria-expanded={props.isOpen}
          aria-controls={props.isOpen ? dialogId : undefined}
          className={[
            'relative z-50 aspect-square rounded-full border border-line bg-surface-0 p-1 text-foreground-1',
            'ring-2 transition duration-250 ease-out',
            props.isOpen ? 'ring-outline' : 'ring-transparent',
            'hover:ring-outline',
          ].join(' ')}
          onClick={() => props.setIsOpen(prev => !prev)}
        >
          <AnimatePresence mode="wait" initial={false}>
            {!props.isOpen ? <MotionSvgGear /> : <MotionSvgClose />}
          </AnimatePresence>
        </button>

        <AnimatePresence>
          {props.isOpen && (
            <motion.section
              id={dialogId}
              ref={dialogRef}
              role="dialog"
              tabIndex={-1}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="absolute right-0 z-50 mt-2 w-[clamp(300px,calc(100dvw-1.5rem),480px)] rounded-lg border border-line bg-surface-1 shadow-md"
            >
              {props.children}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default BtnDialog;
