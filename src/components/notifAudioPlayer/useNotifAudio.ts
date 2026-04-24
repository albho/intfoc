import { useEffect, useRef } from 'react';
import { playNotif } from './helpers';

export const useNotifAudio = (
  audioRef: React.RefObject<HTMLAudioElement | null>,
  history: any[],
  volume: number,
  isSoundOn: boolean,
) => {
  const prevHistoryLengthRef = useRef(history.length);

  useEffect(() => {
    if (!isSoundOn) return;

    const historyLength = history.length;
    const lastEntry = history.at(-1);

    const didAddHistoryEntry = historyLength > prevHistoryLengthRef.current;
    const didCompletePhase =
      lastEntry != null && lastEntry.elapsedSec === lastEntry.targetSec;

    if (didAddHistoryEntry && didCompletePhase) {
      playNotif(audioRef.current, volume);
    }

    prevHistoryLengthRef.current = historyLength;
  }, [history, volume, isSoundOn, audioRef]);
};
