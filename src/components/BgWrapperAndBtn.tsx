import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import BgCanvas from './BgCanvas';

const BG_IS_SHOW_STORAGE_KEY = 'intfoc-show-background';

const getInitialIsShow = () => {
  if (typeof window === 'undefined') return true;

  const stored = window.localStorage.getItem(BG_IS_SHOW_STORAGE_KEY);

  return stored === null ? true : stored === 'true';
};

const BgWrapperAndBtn = () => {
  const [isShow, setIsShow] = useState(getInitialIsShow);

  const handleToggle = () => {
    setIsShow(prev => {
      const next = !prev;
      window.localStorage.setItem(BG_IS_SHOW_STORAGE_KEY, String(next));
      return next;
    });
  };

  return (
    <>
      <AnimatePresence>
        {isShow && (
          <motion.div
            key="canvas-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <BgCanvas />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        title={isShow ? 'Hide background' : 'Show background'}
        aria-label={isShow ? 'Hide background' : 'Show background'}
        className="absolute top-8 right-1 m-px z-20 opacity-50 hover:opacity-100 transition duration-250 ease-out"
        onClick={handleToggle}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isShow ? (
            <motion.svg
              key="cluster-show"
              aria-hidden="true"
              focusable="false"
              className="size-5"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              <path d="M480-144 144-408l58-46 278 218 278-218 58 46-336 264Zm0-192L144-600l336-264 336 264-336 264Zm0-258Zm0 166 219-172-219-172-219 172 219 172Z" />
            </motion.svg>
          ) : (
            <motion.svg
              key="cluster-hide"
              aria-hidden="true"
              focusable="false"
              className="size-5"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              <path d="m631-455-51-51 119-94-219-173-93 74-51-51 144-114 336 264-185 145Zm108 108-52-52 71-55 58 46-77 61Zm29 233L624-258 480-144 144-408l58-46 278 218 93-73-56-57-37 30-336-264 77-61L90-793l51-51 678 679-51 51ZM480-603Z" />
            </motion.svg>
          )}
        </AnimatePresence>
      </button>
    </>
  );
};

export default BgWrapperAndBtn;
