import { type SettingsIF } from './types';

export const DEFAULT_SETTINGS: SettingsIF = {
  timer: {
    focusSec: 25 * 60,
    shortBreakSec: 5 * 60,
    longBreakSec: 15 * 60,
    numIntervalsPerCycle: 4,
    isAutoStart: false,
  },
  notification: {
    isSoundOn: true,
    volume: 50,
  },
} as const;

export const TIMER_LIMITS = {
  focusSec: 90 * 60,
  shortBreakSec: 20 * 60,
  longBreakSec: 60 * 60,
  numIntervalsPerCycle: 10,
} as const;

export const TICK_INTERVAL_MS = 200;
