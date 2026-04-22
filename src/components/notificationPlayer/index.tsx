import { useEffect, useRef } from 'react';
import { usePomodoroContext } from '../../pomodoro';
import sound from '../../sounds/ElevenLabs_Timer_alert_beep,_marking_end_of_countdown.mp3';

// TODO: should not be exported from here
export const volumePercentToGain = (value: number) => {
  const normalized = value / 100;

  if (normalized <= 0) return 0;

  return Math.pow(normalized, 2);
};

const NotificationPlayer = () => {
  const { state } = usePomodoroContext();

  if (!state.settings.notification.isSoundOn) return null;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const prevHistoryLengthRef = useRef(state.history.length);

  useEffect(() => {
    const historyLength = state.history.length;
    const lastEntry = state.history.at(-1);

    const didAddHistoryEntry = historyLength > prevHistoryLengthRef.current;
    const didCompletePhase =
      lastEntry != null && lastEntry.elapsedSec === lastEntry.targetSec;

    if (didAddHistoryEntry && didCompletePhase) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        audio.volume = volumePercentToGain(state.settings.notification.volume);
        audio.play().catch(() => {});
      }
    }

    prevHistoryLengthRef.current = historyLength;
  }, [state.history]);

  return <audio ref={audioRef} src={sound} preload="auto" />;
};

export default NotificationPlayer;
