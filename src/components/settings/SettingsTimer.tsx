import type { Dispatch, SetStateAction } from 'react';
import { type SettingsTimerIF, TIMER_LIMITS } from '../../pomodoro';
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
          max: TIMER_LIMITS.focusSec,
        },
        {
          id: 'settings-field-short-break-min',
          label: 'Short break',
          value: props.timerSettings.shortBreakSec,
          field: 'shortBreakSec',
          max: TIMER_LIMITS.shortBreakSec,
        },
        {
          id: 'settings-field-long-break-min',
          label: 'Long break',
          value: props.timerSettings.longBreakSec,
          field: 'longBreakSec',
          max: TIMER_LIMITS.longBreakSec,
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
            max={secToMin(phase.max)} // UI cap (minutes)
            value={secToMin(phase.value)}
            onChange={e => {
              const minutes = strToNum(e.target.value);
              const sec = minToSec(minutes);

              props.setTimerSettings(prev => ({
                ...prev,
                [phase.field]: Math.min(sec, phase.max), // state cap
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
          min={1}
          max={TIMER_LIMITS.numIntervalsPerCycle}
          value={props.timerSettings.numIntervalsPerCycle}
          onChange={e => {
            const value = strToNum(e.target.value);

            props.setTimerSettings(prev => ({
              ...prev,
              numIntervalsPerCycle: Math.min(
                Math.max(1, value),
                TIMER_LIMITS.numIntervalsPerCycle,
              ),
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
