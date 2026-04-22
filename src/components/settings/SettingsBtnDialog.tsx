import { AnimatePresence, motion } from 'motion/react';
import {
  useEffect,
  useId,
  useRef,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';

interface SettingsBtnDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  children: ReactNode;
}

const SettingsBtnDialog = (props: SettingsBtnDialogProps) => {
  const dialogId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);

  const closeDialog = () => {
    props.setIsOpen(false);
    btnRef.current?.focus();
  };

  useEffect(() => {
    if (!props.isOpen) return;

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
            'relative z-50 aspect-square rounded-full border border-line bg-surface-0 p-1',
            'ring-2 transition-[box-shadow] duration-150 ease-out',
            props.isOpen ? 'ring-[var(--color-outline)]' : 'ring-transparent',
            'hover:ring-[var(--color-outline)]',
          ].join(' ')}
          onClick={() => props.setIsOpen(prev => !prev)}
        >
          <AnimatePresence mode="wait" initial={false}>
            {!props.isOpen ? (
              <motion.svg
                key="gear"
                aria-hidden="true"
                focusable="false"
                className="text-foreground-1"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                height="20"
                viewBox="0 -960 960 960"
                width="20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
              >
                <path d="m403-96-22-114q-23-9-44.5-21T296-259l-110 37-77-133 87-76q-2-12-3-24t-1-25q0-13 1-25t3-24l-87-76 77-133 110 37q19-16 40.5-28t44.5-21l22-114h154l22 114q23 9 44.5 21t40.5 28l110-37 77 133-87 76q2 12 3 24t1 25q0 13-1 25t-3 24l87 76-77 133-110-37q-19 16-40.5 28T579-210L557-96H403Zm77-240q60 0 102-42t42-102q0-60-42-102t-102-42q-60 0-102 42t-42 102q0 60 42 102t102 42Z" />
              </motion.svg>
            ) : (
              <motion.svg
                key="close"
                aria-hidden="true"
                focusable="false"
                className="text-foreground-1"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                height="20"
                viewBox="0 -960 960 960"
                width="20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
              >
                <path d="m291-240-51-51 189-189-189-189 51-51 189 189 189-189 51 51-189 189 189 189-51 51-189-189-189 189Z" />
              </motion.svg>
            )}
          </AnimatePresence>
        </button>

        <AnimatePresence>
          {props.isOpen && (
            <motion.section
              id={dialogId}
              ref={dialogRef}
              role="dialog"
              aria-label="Settings"
              tabIndex={-1}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="absolute top-full right-0 z-50 mt-2 w-[min(calc(100dvw-1.5rem),480px)] rounded-md border border-line bg-surface-0 shadow-md"
            >
              {props.children}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default SettingsBtnDialog;
