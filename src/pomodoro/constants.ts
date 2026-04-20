import {
  Phase,
  type SettingsIF,
  type AppStateIF,
  TimerStatus,
} from './types';

const DEFAULT_SETTINGS: SettingsIF = {
  timer: {
    focusSec: 25 * 60,
    shortBreakSec: 5 * 60,
    longBreakSec: 15 * 60,
    numIntervalsPerCycle: 4,
    isAutoStart: false,
  },
};

export const INITIAL_STATE: AppStateIF = {
  timerStatus: TimerStatus.Paused,
  settings: DEFAULT_SETTINGS,
  currentPhase: {
    phaseType: Phase.Focus,
    elapsedSec: 0,
    targetSec: DEFAULT_SETTINGS.timer.focusSec,
  },
  lastTickAt: null,
  focusPhasesInCycle: 0,
  history: [],
};

export const TICK_INTERVAL_MS = 200;
