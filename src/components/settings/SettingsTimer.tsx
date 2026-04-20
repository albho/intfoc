import type { Dispatch, SetStateAction } from 'react';
import type { PomodoroSettingsTimer } from '../../pomodoro';
import { minToSec, secToMin, strToNum } from '../../util/helpers';

interface SettingsTimerProps {
  timerSettings: PomodoroSettingsTimer;
  setTimerSettings: Dispatch<SetStateAction<PomodoroSettingsTimer>>;
}

const SettingsTimer = (props: SettingsTimerProps) => {
  return (
    <div>
      <div>
        {[
          {
            id: 'settings-field-focus-min',
            label: 'Focus',
            value: props.timerSettings.focusSec,
            field: 'focusSec',
          },
          {
            id: 'settings-field-short-break-min',
            label: 'Short break',
            value: props.timerSettings.shortBreakSec,
            field: 'shortBreakSec',
          },
          {
            id: 'settings-field-long-break-min',
            label: 'Long break',
            value: props.timerSettings.longBreakSec,
            field: 'longBreakSec',
          },
        ].map(phase => (
          <div key={phase.id}>
            <label htmlFor={phase.id}>{phase.label}</label>
            <input
              id={phase.id}
              type="number"
              min={0}
              value={secToMin(phase.value)}
              onChange={e => {
                props.setTimerSettings(prev => ({
                  ...prev,
                  [phase.field]: minToSec(strToNum(e.target.value)),
                }));
              }}
            />
          </div>
        ))}
      </div>
      <div>
        <div>
          <label htmlFor="settings-field-num-intervals-per-cycle">
            Intervals before long break
          </label>
          <input
            id="settings-field-num-intervals-per-cycle"
            type="number"
            min={0}
            value={props.timerSettings.numIntervalsPerCycle}
            onChange={e => {
              props.setTimerSettings(prev => ({
                ...prev,
                numIntervalsPerCycle: strToNum(e.target.value),
              }));
            }}
          />
        </div>
        <div>
          <label htmlFor="settings-field-is-auto-start">
            Auto-start new phases
          </label>
          <input
            id="settings-field-is-auto-start"
            type="checkbox"
            checked={props.timerSettings.isAutoStart}
            onChange={e => {
              props.setTimerSettings(prev => ({
                ...prev,
                isAutoStart: e.target.checked,
              }));
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SettingsTimer;
