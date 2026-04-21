import { useState } from 'react';
import {
  Action,
  usePomodoroContext,
  type SettingsTimerIF,
} from '../../pomodoro';
import SettingsTimer from './SettingsTimer';

const Settings = () => {
  const { state, dispatch } = usePomodoroContext();

  const { timer } = state.settings;

  const [timerSettings, setTimerSettings] = useState<SettingsTimerIF>({
    focusSec: timer.focusSec,
    shortBreakSec: timer.shortBreakSec,
    longBreakSec: timer.longBreakSec,
    numIntervalsPerCycle: timer.numIntervalsPerCycle,
    isAutoStart: timer.isAutoStart,
  });

  return (
    <section>
      <div>
        <SettingsTimer
          timerSettings={timerSettings}
          setTimerSettings={setTimerSettings}
        />
      </div>
      <button
        type="button"
        onClick={() => {
          dispatch({
            type: Action.UpdateSettings,
            settings: { timer: timerSettings },
          });
        }}
      >
        Save Changes
      </button>
    </section>
  );
};

export default Settings;
