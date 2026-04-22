import { Fragment, useEffect, useMemo, useState } from 'react';
import {
  Action,
  usePomodoroContext,
  type SettingsTimerIF,
} from '../../pomodoro';
import SettingsBtnDialog from './SettingsBtnDialog';
import SettingsSectionHeader from './SettingsSectionHeader';
import SettingsTimer from './SettingsTimer';

const Settings = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { state, dispatch } = usePomodoroContext();

  const { timer } = state.settings;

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

  const [timerSettings, setTimerSettings] =
    useState<SettingsTimerIF>(initialTimerSettings);

  const hasTimerSettingsChanged =
    timerSettings.focusSec !== timer.focusSec ||
    timerSettings.shortBreakSec !== timer.shortBreakSec ||
    timerSettings.longBreakSec !== timer.longBreakSec ||
    timerSettings.numIntervalsPerCycle !== timer.numIntervalsPerCycle ||
    timerSettings.isAutoStart !== timer.isAutoStart;

  useEffect(() => {
    if (!isOpen) {
      setTimerSettings(initialTimerSettings);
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
  ];

  return (
    <SettingsBtnDialog isOpen={isOpen} setIsOpen={setIsOpen}>
      <div className="py-3 px-4 border-b border-line">
        <h2 className="text-foreground-1">Settings</h2>
      </div>

      <div className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-3 pb-4 border-b border-line">
          {sections.map(section => (
            <Fragment key={section.id}>
              {section.header}
              {section.body}
            </Fragment>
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
          disabled={!hasTimerSettingsChanged}
          onClick={() => {
            dispatch({
              type: Action.UpdateSettings,
              settings: { timer: timerSettings },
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
