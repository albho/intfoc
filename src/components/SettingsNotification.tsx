import { type Dispatch, type SetStateAction, useRef } from 'react';
import { type SettingsNotificationIF } from '../pomodoro';
import { playNotif } from './helpers/playNotif';
import NotifAudioEl from './NotfifAudioEl';
import Slider from './Slider';
import Switch from './Switch';

interface SettingsNotificationProps {
  notifSettings: SettingsNotificationIF;
  setNotifSettings: Dispatch<SetStateAction<SettingsNotificationIF>>;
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
          checked={props.notifSettings.isSoundOn}
          onClick={() => {
            props.setNotifSettings(prev => ({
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
        <Slider
          ariaLabelledBy="settings-field-volume"
          value={props.notifSettings.volume}
          onChange={newVolume => {
            props.setNotifSettings(prev => ({
              ...prev,
              volume: newVolume,
            }));
          }}
        />
      </div>
      <div className="flex-1 flex items-end">
        <NotifAudioEl audioRef={audioRef} />
        <button
          className="h-8 rounded w-full text-xs font-semibold uppercase border border-line bg-surface-2 disabled:opacity-25 enabled:hover:bg-surface-3 transition duration-250 ease-out"
          disabled={!props.notifSettings.isSoundOn}
          onClick={() => {
            playNotif(audioRef.current, props.notifSettings.volume);
          }}
        >
          Test
        </button>
      </div>
    </div>
  );
};

export default SettingsNotification;
