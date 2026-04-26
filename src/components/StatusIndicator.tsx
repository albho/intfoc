import { useEffect, useRef, useState } from 'react';
import { Phase, TimerStatus, usePomodoroContext } from '../pomodoro';

const TYPE_SPEED_MS = 50;

const StatusIndicator = () => {
  const { state } = usePomodoroContext();
  const nextText = state.currentPhase.phaseType;

  const [displayText, setDisplayText] = useState<string>(nextText);

  const intervalRef = useRef<number | null>(null);
  const currentTextRef = useRef(displayText);

  useEffect(() => {
    currentTextRef.current = displayText;
  }, [displayText]);

  useEffect(() => {
    const prevText = currentTextRef.current;

    if (prevText === nextText) return;

    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
    }

    let index = 0;
    const maxLength = Math.max(prevText.length, nextText.length);

    const paddedNextText = nextText.padEnd(maxLength, ' ');

    intervalRef.current = window.setInterval(() => {
      index += 1;

      const prefix = paddedNextText.slice(0, index);
      const suffix = currentTextRef.current.padEnd(maxLength, ' ').slice(index);
      const value = prefix + suffix;

      currentTextRef.current = value;
      setDisplayText(value);

      if (index >= maxLength) {
        window.clearInterval(intervalRef.current!);
        intervalRef.current = null;

        currentTextRef.current = nextText;
        setDisplayText(nextText);
      }
    }, TYPE_SPEED_MS);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [nextText]);

  return (
    <div
      className={[
        'relative flex items-center gap-2',
        'text-sm font-mono uppercase',
        'transition duration-250 ease-out',
        'before:content-[""] before:h-2 before:w-2 before:rounded-full before:ring-3',
        'before:transition before:duration-250 before:ease-out',
        state.timerStatus === TimerStatus.Paused
          ? 'opacity-25 before:bg-foreground-1 before:ring-transparent'
          : state.currentPhase.phaseType === Phase.Focus
            ? 'before:bg-accent-0 before:ring-accent-surface-0'
            : state.currentPhase.phaseType === Phase.ShortBreak
              ? 'before:bg-accent-1 before:ring-accent-surface-1'
              : 'before:bg-accent-2 before:ring-accent-surface-2',
      ].join(' ')}
    >
      {displayText}
    </div>
  );
};

export default StatusIndicator;
