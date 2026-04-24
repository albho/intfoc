import type { Dispatch, SetStateAction } from 'react';
import { type SettingsTimerIF, TIMER_LIMITS } from '../../pomodoro';
import Switch from './Switch';

const secToMin = (sec: number) => sec / 60;

const minToSec = (min: number) => min * 60;

const strToNum = (value: string) => {
  const num = Number(value);
  return Number.isNaN(num) ? 0 : num;
};

interface TimerProps {
  timerSettings: SettingsTimerIF;
  setTimerSettings: Dispatch<SetStateAction<SettingsTimerIF>>;
}

const Timer = (props: TimerProps) => {
  return (
    <div className="grid grid-cols-3 grid-row-2 gap-3">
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
          className={`col-start-${i + 1} row-start-1 flex flex-col gap-1`}
        >
          <label htmlFor={phase.id} className="text-sm text-foreground-1">
            {phase.label}
          </label>
          <input
            id={phase.id}
            className="h-8 px-2 border border-line rounded"
            type="number"
            min={0}
            max={secToMin(phase.max)}
            value={secToMin(phase.value)}
            onChange={e => {
              const min = strToNum(e.target.value);
              const sec = minToSec(min);

              props.setTimerSettings(prev => ({
                ...prev,
                [phase.field]: Math.min(sec, phase.max),
              }));
            }}
          />
        </div>
      ))}

      <div className="col-start-1 col-span-2 row-start-2 flex flex-col gap-1">
        <label
          htmlFor="settings-field-num-intervals-per-cycle"
          className="text-sm text-foreground-1"
        >
          Intervals per cycle
        </label>
        <input
          id="settings-field-num-intervals-per-cycle"
          className="h-8 px-2 border border-line rounded"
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

      <div className="col-start-3 row-start-2 flex flex-col gap-1">
        <label
          id="settings-field-auto-start"
          className="text-sm text-foreground-1"
        >
          Auto-start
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

export default Timer;
