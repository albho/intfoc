import { type Dispatch, type SetStateAction, useRef } from 'react';
import { type SettingsNotificationIF } from '../../pomodoro';
import sound from '../../sounds/ElevenLabs_Timer_alert_beep,_marking_end_of_countdown.mp3';
import { volumePercentToGain } from '../notificationPlayer';
import SettingsSlider from './SettingsSlider';
import Switch from './SettingsSwitch';

interface SettingsNotificationProps {
  notificationSettings: SettingsNotificationIF;
  setNotificationSettings: Dispatch<SetStateAction<SettingsNotificationIF>>;
}

const SettingsNotification = (props: SettingsNotificationProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  return (
    <div className="flex gap-3">
      <div className="flex-1 flex flex-col gap-1">
        <label
          id="settings-field-sound-on"
          className="text-sm text-foreground-1"
        >
          Sound
        </label>
        <Switch
          ariaLabelledBy="settings-field-sound-on"
          checked={props.notificationSettings.isSoundOn}
          onClick={() => {
            props.setNotificationSettings(prev => ({
              ...prev,
              isSoundOn: !prev.isSoundOn,
            }));
          }}
        />
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <label id="settings-field-volume" className="text-sm text-foreground-1">
          Volume
        </label>
        <SettingsSlider
          ariaLabelledBy="settings-field-volume"
          value={props.notificationSettings.volume}
          onChange={newVolume => {
            props.setNotificationSettings(prev => ({
              ...prev,
              volume: newVolume,
            }));
          }}
        />
      </div>
      <div className="flex-1 flex items-end">
        <audio ref={audioRef} src={sound} preload="auto" />
        <button
          className="h-8 rounded w-full bg-surface-2 border border-line text-xs font-bold uppercase hover:bg-surface-3 transition duration-150"
          onClick={() => {
            const audio = audioRef.current;
            if (audio) {
              audio.currentTime = 0;
              audio.volume = volumePercentToGain(
                props.notificationSettings.volume,
              );
              audio.play().catch(() => {});
            }
          }}
        >
          Test
        </button>
      </div>
    </div>
  );
};

export default SettingsNotification;
