import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { TimerStatus, usePomodoroContext } from '../pomodoro';
import { SvgNext, SvgPrev } from './assets/svgs';
import ReportCurrentCycle from './ReportCurrentCycle';
import ReportSummary from './ReportSummary';

const transitionVariants = {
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

const ReportsContainer = () => {
  const { state } = usePomodoroContext();
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const reportPages = [
    {
      id: 'report-current-cycle',
      label: 'Current cycle',
      component: (
        <ReportCurrentCycle
          timerSettings={state.settings.timer}
          isRunning={state.timerStatus === TimerStatus.Running}
          currentPhase={state.currentPhase}
          history={state.history}
          focusPhasesInCycle={state.focusPhasesInCycle}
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
    <section className="flex-1 max-w-sm m-4 p-4 grid grid-rows-[auto_1fr] gap-4 rounded-xl bg-glass-card backdrop-blur-sm border border-glass-card-border">
      <div className="relative flex justify-center">
        <button
          type="button"
          aria-label="Previous report"
          className="absolute left-0 disabled:opacity-25 enabled:hover:opacity-50 transition duration-250 ease-out"
          disabled={isFirstPage}
          onClick={goPrev}
        >
          <SvgPrev className="size-4" />
        </button>

        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activePage.id}
            custom={direction}
            variants={transitionVariants}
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
          className="absolute right-0 disabled:opacity-25 enabled:hover:opacity-50 transition duration-250 ease-out"
          disabled={isLastPage}
          onClick={goNext}
        >
          <SvgNext className="size-4" />
        </button>
      </div>

      <div className="relative min-h-0">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activePage.id}
            custom={direction}
            variants={transitionVariants}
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

export default ReportsContainer;
