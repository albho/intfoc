import { type Dispatch, type SetStateAction } from 'react';
import { type SettingsLocalStorageIF } from '../pomodoro';
import Switch from './Switch';

interface SettingsLocalStorageProps {
  localStorageSettings: SettingsLocalStorageIF;
  setLocalStorageSettings: Dispatch<SetStateAction<SettingsLocalStorageIF>>;
}

const SettingsLocalStorage = (props: SettingsLocalStorageProps) => {
  return (
    <div className="flex flex-col gap-1 w-[calc((100%-theme(spacing.3)*2)/3)]">
      <label
        id="settings-field-save-history"
        className="text-sm text-foreground-1"
      >
        Store history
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
  );
};

export default SettingsLocalStorage;
