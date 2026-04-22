import { type SettingsIF } from './types';

export const DEFAULT_SETTINGS: SettingsIF = {
  timer: {
    focusSec: 25 * 60,
    shortBreakSec: 5 * 60,
    longBreakSec: 15 * 60,
    numIntervalsPerCycle: 4,
    isAutoStart: false,
  },
};

export const TICK_INTERVAL_MS = 200;
