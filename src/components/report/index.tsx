import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { TimerStatus, usePomodoroContext } from '../../pomodoro';
import ReportCurrentCycle from './ReportCurrentCycle';
import ReportSummary from './ReportSummary';

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 10 : -10,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -10 : 10,
    opacity: 0,
  }),
};

const Report = () => {
  const { state } = usePomodoroContext();
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const reportPages = [
    {
      id: 'report-current-cycle',
      label: 'Current cycle',
      component: (
        <ReportCurrentCycle
          settings={state.settings}
          isRunning={state.timerStatus === TimerStatus.Running}
          currentPhase={state.currentPhase}
          history={state.history}
        />
      ),
    },
    {
      id: 'report-summary',
      label: 'Summary',
      component: (
        <ReportSummary
          currentPhase={state.currentPhase}
          history={state.history}
        />
      ),
    },
  ];

  const isFirstPage = pageIndex === 0;
  const isLastPage = pageIndex === reportPages.length - 1;

  const goPrev = () => {
    if (isFirstPage) return;
    setDirection(-1);
    setPageIndex(prev => prev - 1);
  };

  const goNext = () => {
    if (isLastPage) return;
    setDirection(1);
    setPageIndex(prev => prev + 1);
  };

  const activePage = reportPages[pageIndex];

  return (
    <section className="flex-1 max-w-sm m-4 p-4 grid grid-rows-[auto_1fr] gap-4 rounded-xl bg-glass-card border border-glass-card-border">
      <div className="relative flex justify-center">
        <button
          type="button"
          aria-label="Previous report"
          className="absolute left-0 disabled:opacity-25 enabled:hover:opacity-50 transition duration-150"
          disabled={isFirstPage}
          onClick={goPrev}
        >
          <svg
            className="size-4"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
          >
            <path d="M576-240 336-480l240-240 51 51-189 189 189 189-51 51Z" />
          </svg>
        </button>

        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activePage.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="text-center text-sm font-mono uppercase"
          >
            {activePage.label}
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          aria-label="Next report"
          className="absolute right-0 disabled:opacity-25 enabled:hover:opacity-50 transition duration-150"
          disabled={isLastPage}
          onClick={goNext}
        >
          <svg
            className="size-4"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
          >
            <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
          </svg>
        </button>
      </div>

      <div className="relative min-h-0">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activePage.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="h-full"
          >
            {activePage.component}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Report;
