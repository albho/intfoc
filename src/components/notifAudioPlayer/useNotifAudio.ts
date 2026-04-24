import { useEffect, useRef } from 'react';
import { type PhaseRecordIF } from '../../pomodoro';
import { playNotif } from './helpers';

export const useNotifAudio = (
  audioRef: React.RefObject<HTMLAudioElement | null>,
  history: PhaseRecordIF[],
  volume: number,
  isSoundOn: boolean,
) => {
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
};
