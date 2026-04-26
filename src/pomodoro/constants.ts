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
    isSoundOn: false,
    volume: 50,
  },
  localStorage: {
    isSaveHistory: false,
    isSaveSettings: false,
  },
} as const;

export const TIMER_LIMITS = {
  focusSec: 120 * 60,
  shortBreakSec: 120 * 60,
  longBreakSec: 120 * 60,
  numIntervalsPerCycle: 20,
} as const;

export const TICK_INTERVAL_MS = 200;

export const SETTINGS_STORAGE_KEY = 'intfoc-settings';

export const HISTORY_STORAGE_KEY = 'intfoc-history';

export const MAX_HISTORY_ENTRIES = 500;
