import { type Dispatch, type SetStateAction } from 'react';
import { type SettingsNotificationIF } from '../pomodoro';
import Slider from './Slider';
import Switch from './Switch';
import { playNotif } from './helpers/playNotif';

interface SettingsNotificationProps {
  notifSettings: SettingsNotificationIF;
  setNotifSettings: Dispatch<SetStateAction<SettingsNotificationIF>>;
}

const SettingsNotification = (props: SettingsNotificationProps) => {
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
        <button
          className={[
            'h-8 rounded w-full',
            'text-xs font-semibold uppercase border border-line',
            'bg-surface-2 disabled:opacity-25 enabled:hover:bg-surface-3',
            'transition duration-150 ease-out',
          ].join(' ')}
          disabled={!props.notifSettings.isSoundOn}
          onClick={() => playNotif(props.notifSettings.volume)}
        >
          Test
        </button>
      </div>
    </div>
  );
};

export default SettingsNotification;
