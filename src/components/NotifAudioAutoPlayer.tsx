import { useEffect, useRef } from 'react';
import { usePomodoroContext } from '../pomodoro';
import { playNotif } from './helpers/playNotif';
import NotifAudioEl from './NotfifAudioEl';

const NotifAudioAutoPlayer = () => {
  const { state } = usePomodoroContext();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const {
    history,
    settings: {
      notification: { volume, isSoundOn },
    },
  } = state;

  const prevHistoryLengthRef = useRef(history.length);

  useEffect(() => {
    if (!isSoundOn) return;

    const historyLength = history.length;
    const lastEntry = historyLength > 0 ? history.at(-1) : null;

    const didAddHistoryEntry = historyLength > prevHistoryLengthRef.current;
    const didCompletePhase =
      lastEntry != null && lastEntry.elapsedSec === lastEntry.targetSec;

    if (didAddHistoryEntry && didCompletePhase) {
      playNotif(audioRef.current, volume);
    }

    prevHistoryLengthRef.current = historyLength;
  }, [history, volume, isSoundOn, audioRef]);

  if (!state.settings.notification.isSoundOn) return null;

  return <NotifAudioEl audioRef={audioRef} />;
};

export default NotifAudioAutoPlayer;
