import { type RefObject } from 'react';
import mp3Eleven from './assets/notification_sounds/ElevenLabs_Timer_alert_beep,_marking_end_of_countdown.mp3';

interface NotifAudioElProps {
  audioRef: RefObject<HTMLAudioElement | null>;
}

const NotifAudioEl = (props: NotifAudioElProps) => (
  <audio ref={props.audioRef} src={mp3Eleven} />
);

export default NotifAudioEl;
