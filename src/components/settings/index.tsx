import { useEffect, useMemo, useState } from 'react';
import { Action, usePomodoroContext } from '../../pomodoro';
import SettingsBtnDialog from './SettingsBtnDialog';
import SettingsNotification from './SettingsNotification';
import SettingsSectionHeader from './SettingsSectionHeader';
import SettingsTimer from './SettingsTimer';

const Settings = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { state, dispatch } = usePomodoroContext();

  const { timer, notification } = state.settings;

  const initialTimerSettings = useMemo(
    () => ({
      focusSec: timer.focusSec,
      shortBreakSec: timer.shortBreakSec,
      longBreakSec: timer.longBreakSec,
      numIntervalsPerCycle: timer.numIntervalsPerCycle,
      isAutoStart: timer.isAutoStart,
    }),
    [
      timer.focusSec,
      timer.shortBreakSec,
      timer.longBreakSec,
      timer.numIntervalsPerCycle,
      timer.isAutoStart,
    ],
  );

  const initialNotificationSettings = useMemo(
    () => ({
      isSoundOn: notification.isSoundOn,
      volume: notification.volume,
    }),
    [notification.isSoundOn, notification.volume],
  );

  const [timerSettings, setTimerSettings] = useState(initialTimerSettings);
  const [notificationSettings, setNotificationSettings] = useState(
    initialNotificationSettings,
  );

  const hasTimerSettingsChanged =
    initialTimerSettings.focusSec !== timerSettings.focusSec ||
    initialTimerSettings.shortBreakSec !== timerSettings.shortBreakSec ||
    initialTimerSettings.longBreakSec !== timerSettings.longBreakSec ||
    initialTimerSettings.numIntervalsPerCycle !==
      timerSettings.numIntervalsPerCycle ||
    initialTimerSettings.isAutoStart !== timerSettings.isAutoStart;

  const hasNotificationSettingsChanged =
    initialNotificationSettings.isSoundOn !== notificationSettings.isSoundOn ||
    initialNotificationSettings.volume !== notificationSettings.volume;

  useEffect(() => {
    console.log(notificationSettings);
  }, [notificationSettings]);

  useEffect(() => {
    if (!isOpen) {
      setTimerSettings(initialTimerSettings);
      setNotificationSettings(initialNotificationSettings);
    }
  }, [isOpen]);

  const sections = [
    {
      id: 'timer',
      header: (
        <SettingsSectionHeader
          svgPath={
            <path d="M360-816v-72h240v72H360Zm84 432h72v-240h-72v240Zm-94.92 261.49q-60.92-26.5-106.49-72.08-45.58-45.57-72.08-106.49Q144-362 144-432q0-70 26.51-130.92 26.5-60.92 72.08-106.49 45.57-45.58 106.49-72.08Q410-768 479.56-768q58.28 0 111.86 19.5T691-694l52-51 50 50-51 52q35 45 54.5 98.81T816-431.86q0 69.86-26.51 130.78-26.5 60.92-72.08 106.49-45.57 45.58-106.49 72.08Q550-96 480-96q-70 0-130.92-26.51ZM667-245q77-77 77-187t-77-187q-77-77-187-77t-187 77q-77 77-77 187t77 187q77 77 187 77t187-77ZM480-432Z" />
          }
          label="Timer"
          isUndoDisabled={!hasTimerSettingsChanged}
          handleUndoClick={() => setTimerSettings(initialTimerSettings)}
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
          svgPath={
            <path d="M518-492ZM479.79-96Q450-96 429-117.15T408-168h144q0 30-21.21 51t-51 21ZM192-216v-72h48v-240q0-87 53.5-153T432-763v-53q0-20 14-34t34-14q20 0 34 14t14 34v53q32 6 60.5 20.5T640-708l-52 51q-22-19-49.59-29-27.59-10-58.37-10Q410-696 361-647t-49 119v240h456v72H192Zm483-222-51-51q11-11 16-24t5-27q0-14-5-26.5T624-590l51-51q20 20 31 46t11 55q0 29-11 55.5T675-438Zm51 51q31-30 47-69.55 16-39.54 16-82.95 0-43.41-16-82.95Q757-662 726-693l51-51q41 41 62.5 93.5t21.5 110q0 57.5-21.5 110.5T777-336l-51-51Z" />
          }
          label="Notification"
          isUndoDisabled={!hasNotificationSettingsChanged}
          handleUndoClick={() =>
            setNotificationSettings(initialNotificationSettings)
          }
        />
      ),
      body: (
        <SettingsNotification
          notificationSettings={notificationSettings}
          setNotificationSettings={setNotificationSettings}
        />
      ),
    },
  ];

  return (
    <SettingsBtnDialog isOpen={isOpen} setIsOpen={setIsOpen}>
      <div className="py-3 px-4 border-b border-line">
        <h2 className="text-foreground-1">Settings</h2>
      </div>

      <div className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-6 pb-4 border-b border-line">
          {sections.map(section => (
            <div key={section.id}>
              {section.header}
              {section.body}
            </div>
          ))}
        </div>
        <button
          className={[
            'w-full p-3 rounded',
            'font-mono font-semibold uppercase bg-surface-2 opacity-50',
            'enabled:opacity-100 enabled:bg-accent-surface-0 enabled:text-accent-0 enabled:hover:bg-accent-surface-0--hover',
            'transition duration-150 ease-out',
          ].join(' ')}
          type="button"
          disabled={!hasTimerSettingsChanged && !hasNotificationSettingsChanged}
          onClick={() => {
            dispatch({
              type: Action.UpdateSettings,
              settings: {
                timer: timerSettings,
                notification: notificationSettings,
              },
            });
            setIsOpen(false);
          }}
        >
          Save Changes
        </button>
      </div>
    </SettingsBtnDialog>
  );
};

export default Settings;
