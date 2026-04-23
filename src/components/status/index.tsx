import { useEffect, useRef, useState } from 'react';
import { Phase, TimerStatus, usePomodoroContext } from '../../pomodoro';

const TYPE_SPEED_MS = 10;

const Status = () => {
  const { state } = usePomodoroContext();
  const nextText = state.currentPhase.phaseType;

  const [displayText, setDisplayText] = useState<string>(nextText);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (displayText === nextText) return;

    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
    }

    let index = 0;
    const maxLength = Math.max(displayText.length, nextText.length);

    intervalRef.current = window.setInterval(() => {
      index += 1;

      setDisplayText(prev => {
        const prefix = nextText.slice(0, index);
        const suffix = prev.slice(index);
        const value = (prefix + suffix).slice(0, maxLength).trimEnd();

        if (index >= maxLength) {
          if (intervalRef.current) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }

          return nextText;
        }

        return value;
      });
    }, TYPE_SPEED_MS);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [nextText, displayText]);

  return (
    <div
      className={[
        'relative flex items-center gap-2',
        'text-sm font-mono uppercase',
        'transition duration-150',
        'before:content-[""] before:h-2 before:w-2 before:rounded-full before:ring-3',
        'before:transition before:duration-150',
        state.timerStatus === TimerStatus.Paused
          ? 'opacity-50 before:bg-foreground-1 before:ring-transparent'
          : state.currentPhase.phaseType === Phase.Focus
            ? 'before:bg-accent-0 before:ring-accent-surface-0'
            : state.currentPhase.phaseType === Phase.ShortBreak
              ? 'before:bg-accent-1 before:ring-accent-surface-1'
              : 'before:bg-accent-2 before:ring-accent-surface-2',
      ].join(' ')}
    >
      <span className="inline-block min-w-[11ch]">{displayText}</span>
    </div>
  );
};

export default Status;
