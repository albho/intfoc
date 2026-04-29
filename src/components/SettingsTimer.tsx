import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import {
  Phase,
  TIMER_LIMITS,
  type PhaseType,
  type SettingsTimerIF,
} from '../pomodoro';
import Switch from './Switch';

const INTERVALS_KEY = 'intervals';

type TimerField = 'focusSec' | 'shortBreakSec' | 'longBreakSec';

const isValidNumberInput = (value: string, min: number, max: number) => {
  if (value.trim() === '') return false;

  const num = Number(value);

  return Number.isFinite(num) && num >= min && num <= max;
};

const clampNumber = (value: string, min: number, max: number) => {
  const num = Number(value);

  if (!Number.isFinite(num)) return min;

  return Math.min(Math.max(num, min), max);
};

const secToMin = (sec: number) => sec / 60;
const minToSec = (min: number) => min * 60;

interface SettingsTimerProps {
  timerSettings: SettingsTimerIF;
  setTimerSettings: Dispatch<SetStateAction<SettingsTimerIF>>;
}

const SettingsTimer = (props: SettingsTimerProps) => {
  const [inputs, setInputs] = useState({
    [Phase.Focus]: String(secToMin(props.timerSettings.focusSec)),
    [Phase.ShortBreak]: String(secToMin(props.timerSettings.shortBreakSec)),
    [Phase.LongBreak]: String(secToMin(props.timerSettings.longBreakSec)),
    [INTERVALS_KEY]: String(props.timerSettings.numIntervalsPerCycle),
  });

  useEffect(() => {
    setInputs({
      [Phase.Focus]: String(secToMin(props.timerSettings.focusSec)),
      [Phase.ShortBreak]: String(secToMin(props.timerSettings.shortBreakSec)),
      [Phase.LongBreak]: String(secToMin(props.timerSettings.longBreakSec)),
      [INTERVALS_KEY]: String(props.timerSettings.numIntervalsPerCycle),
    });
  }, [
    props.timerSettings.focusSec,
    props.timerSettings.shortBreakSec,
    props.timerSettings.longBreakSec,
    props.timerSettings.numIntervalsPerCycle,
  ]);

  const phases = [
    {
      id: 'settings-field-focus-min',
      label: 'Focus',
      field: 'focusSec',
      key: Phase.Focus,
      max: TIMER_LIMITS.focusSec,
    },
    {
      id: 'settings-field-short-break-min',
      label: 'Short break',
      field: 'shortBreakSec',
      key: Phase.ShortBreak,
      max: TIMER_LIMITS.shortBreakSec,
    },
    {
      id: 'settings-field-long-break-min',
      label: 'Long break',
      field: 'longBreakSec',
      key: Phase.LongBreak,
      max: TIMER_LIMITS.longBreakSec,
    },
  ] as const;

  const handleTimerInputChange = (
    inputKey: PhaseType,
    field: TimerField,
    value: string,
    maxSec: number,
  ) => {
    setInputs(prev => ({
      ...prev,
      [inputKey]: value,
    }));

    const maxMin = secToMin(maxSec);

    if (!isValidNumberInput(value, 1, maxMin)) return;

    props.setTimerSettings(prev => ({
      ...prev,
      [field]: minToSec(Number(value)),
    }));
  };

  const handleTimerInputBlur = (
    inputKey: PhaseType,
    field: TimerField,
    maxSec: number,
  ) => {
    const maxMin = secToMin(maxSec);
    const clampedMin = clampNumber(inputs[inputKey], 1, maxMin);

    setInputs(prev => ({
      ...prev,
      [inputKey]: String(clampedMin),
    }));

    props.setTimerSettings(prev => ({
      ...prev,
      [field]: minToSec(clampedMin),
    }));
  };

  const handleIntervalsChange = (value: string) => {
    setInputs(prev => ({
      ...prev,
      [INTERVALS_KEY]: value,
    }));

    if (!isValidNumberInput(value, 1, TIMER_LIMITS.numIntervalsPerCycle)) {
      return;
    }

    props.setTimerSettings(prev => ({
      ...prev,
      numIntervalsPerCycle: Number(value),
    }));
  };

  const handleIntervalsBlur = () => {
    const clamped = clampNumber(
      inputs[INTERVALS_KEY],
      1,
      TIMER_LIMITS.numIntervalsPerCycle,
    );

    setInputs(prev => ({
      ...prev,
      [INTERVALS_KEY]: String(clamped),
    }));

    props.setTimerSettings(prev => ({
      ...prev,
      numIntervalsPerCycle: clamped,
    }));
  };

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
            className="h-8 px-2 border border-line rounded"
            type="number"
            min={1}
            max={secToMin(phase.max)}
            value={inputs[phase.key]}
            onChange={e => {
              handleTimerInputChange(
                phase.key,
                phase.field,
                e.target.value,
                phase.max,
              );
            }}
            onBlur={() => {
              handleTimerInputBlur(phase.key, phase.field, phase.max);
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
          value={inputs[INTERVALS_KEY]}
          onChange={e => {
            handleIntervalsChange(e.target.value);
          }}
          onBlur={handleIntervalsBlur}
        />
      </div>

      <div className="col-start-3 row-start-2 flex flex-col gap-1">
        <label
          id="settings-field-auto-continue"
          className="text-sm text-foreground-1"
        >
          Auto-continue
        </label>

        <Switch
          ariaLabelledBy="settings-field-auto-continue"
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
