import { type Dispatch, type SetStateAction, useRef } from 'react';
import { type SettingsNotificationIF } from '../../pomodoro';
import { NotifAudio, playNotif } from '../notifAudioPlayer';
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
        <NotifAudio audioRef={audioRef} />
        <button
          className="h-8 rounded w-full text-xs font-bold uppercase border border-line bg-surface-2 disabled:opacity-25 enabled:hover:bg-surface-3 transition duration-150"
          disabled={!props.notificationSettings.isSoundOn}
          onClick={() => {
            playNotif(audioRef.current, props.notificationSettings.volume);
          }}
        >
          Test
        </button>
      </div>
    </div>
  );
};

export default SettingsNotification;
