import { type Dispatch, type SetStateAction } from 'react';
import { type SettingsLocalStorageIF } from '../../pomodoro';
import Switch from './Switch';

interface LocalStorageProps {
  localStorageSettings: SettingsLocalStorageIF;
  setLocalStorageSettings: Dispatch<SetStateAction<SettingsLocalStorageIF>>;
}

const LocalStorage = (props: LocalStorageProps) => {
  return (
    <div className="flex gap-3">
      <div className="flex-1 flex flex-col gap-1">
        <label
          id="settings-field-save-settings"
          className="text-sm text-foreground-1"
        >
          Persist settings
        </label>
        <Switch
          ariaLabelledBy="settings-field-save-settings"
          checked={props.localStorageSettings.isSaveSettings}
          onClick={() => {
            props.setLocalStorageSettings(prev => ({
              ...prev,
              isSaveSettings: !prev.isSaveSettings,
            }));
          }}
        />
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <label
          id="settings-field-save-history"
          className="text-sm text-foreground-1"
        >
          Persist history
        </label>
        <Switch
          ariaLabelledBy="settings-field-save-history"
          checked={props.localStorageSettings.isSaveHistory}
          onClick={() => {
            props.setLocalStorageSettings(prev => ({
              ...prev,
              isSaveHistory: !prev.isSaveHistory,
            }));
          }}
        />
      </div>
    </div>
  );
};

export default LocalStorage;
