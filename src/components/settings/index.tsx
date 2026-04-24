import { useEffect, useState } from 'react';
import { Action, usePomodoroContext } from '../../pomodoro';
import BtnDialog from './BtnDialog';
import Notification from './Notification';
import SectionHeader from './SectionHeader';
import Timer from './Timer';
import { SvgNotification, SvgTimer } from './svgs';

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

const Settings = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { state, dispatch } = usePomodoroContext();

  const { timer, notification } = state.settings;

  const [timerSettings, setTimerSettings] = useState(timer);
  const [notifSettings, setNotifSettings] = useState(notification);

  const hasTimerSettingsChanged = !deepEqual(timer, timerSettings);
  const hasNotifSettingsChanged = !deepEqual(notification, notifSettings);

  useEffect(() => {
    if (!isOpen) {
      setTimerSettings(timer);
      setNotifSettings(notification);
    }
  }, [isOpen]);

  return (
    <BtnDialog isOpen={isOpen} setIsOpen={setIsOpen}>
      <div className="py-3 px-4 border-b border-line">
        <h2 className="text-foreground-1">Settings</h2>
      </div>

      <div className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-6 pb-4 border-b border-line">
          {[
            {
              id: 'timer',
              header: (
                <SectionHeader
                  svg={<SvgTimer />}
                  label="Timer"
                  isUndoDisabled={!hasTimerSettingsChanged}
                  handleUndoClick={() => setTimerSettings(timer)}
                />
              ),
              body: (
                <Timer
                  timerSettings={timerSettings}
                  setTimerSettings={setTimerSettings}
                />
              ),
            },
            {
              id: 'notification',
              header: (
                <SectionHeader
                  svg={<SvgNotification />}
                  label="Notification"
                  isUndoDisabled={!hasNotifSettingsChanged}
                  handleUndoClick={() => setNotifSettings(notification)}
                />
              ),
              body: (
                <Notification
                  notifSettings={notifSettings}
                  setNotifSettings={setNotifSettings}
                />
              ),
            },
          ].map(section => (
            <div key={section.id}>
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
            'transition duration-250 ease-out',
          ].join(' ')}
          disabled={!hasTimerSettingsChanged && !hasNotifSettingsChanged}
          onClick={() => {
            dispatch({
              type: Action.UpdateSettings,
              settings: {
                timer: timerSettings,
                notification: notifSettings,
              },
            });
            setIsOpen(false);
          }}
        >
          Save Changes
        </button>
      </div>
    </BtnDialog>
  );
};

export default Settings;
