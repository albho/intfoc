import type { Dispatch, SetStateAction } from 'react';
import type { SettingsTimerIF } from '../../pomodoro';
import { minToSec, secToMin, strToNum } from '../timer/helpers';
import Switch from './SettingsSwitch';

interface SettingsTimerProps {
  timerSettings: SettingsTimerIF;
  setTimerSettings: Dispatch<SetStateAction<SettingsTimerIF>>;
}

const SettingsTimer = (props: SettingsTimerProps) => {
  return (
    <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:grid-row-2">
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
      ].map((phase, i) => (
        <div
          key={phase.id}
          className={`col-start-${i + 1} row-start-1 flex flex-col`}
        >
          <label htmlFor={phase.id} className="text-sm text-foreground-1">
            {phase.label}
          </label>
          <input
            id={phase.id}
            className="border border-line rounded h-8 px-2"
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
      <div className="col-start-1 col-span-2 row-start-2 flex flex-col">
        <label
          htmlFor="settings-field-num-intervals-per-cycle"
          className="text-sm text-foreground-1"
        >
          Intervals per cycle
        </label>
        <input
          id="settings-field-num-intervals-per-cycle"
          className="border border-line rounded h-8 px-2"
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
      <div className="col-start-3 row-start-2 flex flex-col">
        <label
          id="settings-field-auto-start"
          className="text-sm text-foreground-1"
        >
          Auto start
        </label>
        <Switch
          ariaLabelledBy="settings-field-auto-start"
          checked={props.timerSettings.isAutoStart}
          onClick={() => {
            props.setTimerSettings(prev => ({
              ...prev,
              isAutoStart: !prev.isAutoStart,
            }));
          }}
        />
      </div>
    </div>
  );
};

export default SettingsTimer;
