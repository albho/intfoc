import { useState, type Dispatch, type SetStateAction } from 'react';
import { TIMER_LIMITS, type SettingsTimerIF } from '../../pomodoro';
import Switch from './Switch';

const secToMin = (sec: number) => sec / 60;
const minToSec = (min: number) => min * 60;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

interface TimerProps {
  timerSettings: SettingsTimerIF;
  setTimerSettings: Dispatch<SetStateAction<SettingsTimerIF>>;
}

const Timer = (props: TimerProps) => {
  const [inputs, setInputs] = useState({
    focus: String(secToMin(props.timerSettings.focusSec)),
    short: String(secToMin(props.timerSettings.shortBreakSec)),
    long: String(secToMin(props.timerSettings.longBreakSec)),
    intervals: String(props.timerSettings.numIntervalsPerCycle),
  });

  const phases = [
    {
      id: 'settings-field-focus-min',
      label: 'Focus',
      field: 'focusSec' as const,
      key: 'focus' as const,
      max: TIMER_LIMITS.focusSec,
    },
    {
      id: 'settings-field-short-break-min',
      label: 'Short break',
      field: 'shortBreakSec' as const,
      key: 'short' as const,
      max: TIMER_LIMITS.shortBreakSec,
    },
    {
      id: 'settings-field-long-break-min',
      label: 'Long break',
      field: 'longBreakSec' as const,
      key: 'long' as const,
      max: TIMER_LIMITS.longBreakSec,
    },
  ];

  return (
    <div className="grid grid-cols-3 grid-row-2 gap-3">
      {phases.map((phase, i) => (
        <div
          key={phase.id}
          className={`col-start-${i + 1} row-start-1 flex flex-col gap-1`}
        >
          <label htmlFor={phase.id} className="text-sm text-foreground-1">
            {phase.label}
          </label>

          <input
            id={phase.id}
            type="number"
            min={1}
            max={secToMin(phase.max)}
            className="h-8 px-2 border border-line rounded"
            value={inputs[phase.key]}
            onChange={e => {
              const value = e.target.value;
              setInputs(prev => ({ ...prev, [phase.key]: value }));
            }}
            onBlur={e => {
              const raw = Number(e.target.value);

              const clampedMin = clamp(
                Number.isNaN(raw) ? 1 : raw,
                1,
                secToMin(phase.max),
              );

              props.setTimerSettings(prev => ({
                ...prev,
                [phase.field]: minToSec(clampedMin),
              }));

              setInputs(prev => ({
                ...prev,
                [phase.key]: String(clampedMin),
              }));
            }}
          />
        </div>
      ))}

      {/* Intervals */}
      <div className="col-start-1 col-span-2 row-start-2 flex flex-col gap-1">
        <label
          htmlFor="settings-field-num-intervals-per-cycle"
          className="text-sm text-foreground-1"
        >
          Intervals per cycle
        </label>

        <input
          id="settings-field-num-intervals-per-cycle"
          type="number"
          min={1}
          max={TIMER_LIMITS.numIntervalsPerCycle}
          className="h-8 px-2 border border-line rounded"
          value={inputs.intervals}
          onChange={e => {
            setInputs(prev => ({ ...prev, intervals: e.target.value }));
          }}
          onBlur={e => {
            const raw = Number(e.target.value);

            const clamped = clamp(
              Number.isNaN(raw) ? 1 : raw,
              1,
              TIMER_LIMITS.numIntervalsPerCycle,
            );

            props.setTimerSettings(prev => ({
              ...prev,
              numIntervalsPerCycle: clamped,
            }));

            setInputs(prev => ({
              ...prev,
              intervals: String(clamped),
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
