import { useEffect, useRef } from 'react';
import { usePomodoroContext } from '../pomodoro';
import { disposeAudio, initAudio, playNotif } from './helpers/playNotif';

const NotifAudioAutoPlayer = () => {
  const { state: {
    history,
    settings: {
      notification: { volume, isSoundOn },
    },
  } } = usePomodoroContext();

  const prevHistoryLengthRef = useRef(history.length);

  useEffect(() => {
    initAudio();
    return () => disposeAudio();
  }, []);

  useEffect(() => {
    const didAddEntry = history.length > prevHistoryLengthRef.current;
    const lastEntry = history.at(-1);
    const didComplete =
      lastEntry != null && lastEntry.elapsedSec === lastEntry.targetSec;

    if (didAddEntry && didComplete && isSoundOn) {
      playNotif(volume).catch(console.error);
    }

    prevHistoryLengthRef.current = history.length;
  }, [history, volume, isSoundOn]);

  return null;
};

export default NotifAudioAutoPlayer;
