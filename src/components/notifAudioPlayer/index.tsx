import { useRef, type RefObject } from 'react';
import { usePomodoroContext } from '../../pomodoro';
import { playNotif } from './helpers';
import mp3Eleven from './sounds/ElevenLabs_Timer_alert_beep,_marking_end_of_countdown.mp3';
import { useNotifAudio } from './useNotifAudio';

const NotifAudio = (props: NotifAudioProps) => (
  <audio ref={props.audioRef} src={mp3Eleven} preload="auto" />
);

const NotifAudioPlayer = () => {
  const { state } = usePomodoroContext();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useNotifAudio(
    audioRef,
    state.history,
    state.settings.notification.volume,
    state.settings.notification.isSoundOn,
  );

  if (!state.settings.notification.isSoundOn) return null;

  return <NotifAudio audioRef={audioRef} />;
};

interface NotifAudioProps {
  audioRef: RefObject<HTMLAudioElement | null>;
}

export default NotifAudioPlayer;

export { mp3Eleven, NotifAudio, playNotif, useNotifAudio };
