import { useEffect, useState } from 'react';
import { Action, usePomodoroContext } from '../pomodoro';
import SettingsDialogAndBtn from './SettingsDialogAndBtn';
import SettingsLocalStorage from './SettingsLocalStorage';
import SettingsNotification from './SettingsNotification';
import SettingsSectionHeader from './SettingsSectionHeader';
import SettingsTimer from './SettingsTimer';
import { SvgLocalStorage, SvgNotification, SvgTimer } from './assets/svgs';

const deepEqual = (a: Record<any, any>, b: Record<any, any>): boolean => {
  if (a === b) return true;

  if (
    typeof a !== 'object' ||
    a === null ||
    typeof b !== 'object' ||
    b === null
  ) {
    return false;
  }

  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);

  if (aKeys.length !== bKeys.length) return false;

  return aKeys.every(key => deepEqual(a[key], b[key]));
};

const SettingsContainer = () => {
  const [isOpen, setIsOpen] = useState(false);

  const {
    state: {
      settings: { timer, notification, localStorage },
    },
    dispatch,
  } = usePomodoroContext();

  const [timerSettings, setTimerSettings] = useState(timer);
  const [notifSettings, setNotifSettings] = useState(notification);
  const [locStSettings, setLocStSettings] = useState(localStorage);

  const hasTimerSettingsChanged = !deepEqual(timer, timerSettings);
  const hasNotifSettingsChanged = !deepEqual(notification, notifSettings);
  const hasLocStSettingsChanged = !deepEqual(localStorage, locStSettings);

  useEffect(() => {
    if (!isOpen) {
      setTimerSettings(timer);
      setNotifSettings(notification);
      setLocStSettings(localStorage);
    }
  }, [isOpen]);

  return (
    <SettingsDialogAndBtn isOpen={isOpen} setIsOpen={setIsOpen}>
      <div className="py-3 px-4 border-b border-line">
        <h2 className="text-foreground-1">Settings</h2>
      </div>

      <div className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-5 pb-4 border-b border-line">
          {[
            {
              id: 'timer',
              header: (
                <SettingsSectionHeader
                  svg={<SvgTimer />}
                  label="Timer"
                  isUndoDisabled={!hasTimerSettingsChanged}
                  handleUndoClick={() => setTimerSettings(timer)}
                />
              ),
              body: (
                <SettingsTimer
                  timerSettings={timerSettings}
                  setTimerSettings={setTimerSettings}
                />
              ),
            },
            {
              id: 'notification',
              header: (
                <SettingsSectionHeader
                  svg={<SvgNotification />}
                  label="Notification"
                  isUndoDisabled={!hasNotifSettingsChanged}
                  handleUndoClick={() => setNotifSettings(notification)}
                />
              ),
              body: (
                <SettingsNotification
                  notifSettings={notifSettings}
                  setNotifSettings={setNotifSettings}
                />
              ),
            },
            {
              id: 'localStorage',
              header: (
                <SettingsSectionHeader
                  svg={<SvgLocalStorage />}
                  label="Local Storage"
                  isUndoDisabled={!hasLocStSettingsChanged}
                  handleUndoClick={() => setLocStSettings(localStorage)}
                />
              ),
              body: (
                <SettingsLocalStorage
                  localStorageSettings={locStSettings}
                  setLocalStorageSettings={setLocStSettings}
                />
              ),
            },
          ].map(section => (
            <div
              key={section.id}
              className="[&:not(:first-child)]:border-t border-line [&:not(:first-child)]:pt-4"
            >
              {section.header}
              {section.body}
            </div>
          ))}
        </div>
        <button
          type="button"
          className={[
            'w-full p-3 rounded',
            'font-mono font-semibold uppercase bg-surface-2 opacity-25',
            'enabled:opacity-100 enabled:bg-accent-surface-0 enabled:text-accent-0 enabled:hover:bg-accent-surface-0--hover',
            'transition duration-100 ease-out',
          ].join(' ')}
          disabled={
            !hasTimerSettingsChanged &&
            !hasNotifSettingsChanged &&
            !hasLocStSettingsChanged
          }
          onClick={() => {
            dispatch({
              type: Action.UpdateSettings,
              settings: {
                timer: timerSettings,
                notification: notifSettings,
                localStorage: locStSettings,
              },
            });
            setIsOpen(false);
          }}
        >
          Save Changes
        </button>
      </div>
    </SettingsDialogAndBtn>
  );
};

export default SettingsContainer;
