import { useState } from 'react';
import {
  Action,
  usePomodoroContext,
  type PomodoroSettingsTimer,
} from '../../pomodoro';
import SettingsTimer from './SettingsTimer';

const Settings = () => {
  const { state, dispatch } = usePomodoroContext();

  const { timer } = state.settings;

  const [timerSettings, setTimerSettings] = useState<PomodoroSettingsTimer>({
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
