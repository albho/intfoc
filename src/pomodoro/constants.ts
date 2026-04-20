import {
  Phase,
  type PomodoroSettings,
  type PomodoroState,
  TimerStatus,
} from './types';

const DEFAULT_SETTINGS: PomodoroSettings = {
  timer: {
    focusSec: 25 * 60,
    shortBreakSec: 5 * 60,
    longBreakSec: 15 * 60,
    numIntervalsPerCycle: 4,
    isAutoStart: false,
  },
};

export const INITIAL_STATE: PomodoroState = {
  status: TimerStatus.Paused,
  settings: DEFAULT_SETTINGS,
  currentPhase: {
    phaseType: Phase.Focus,
    elapsedSec: 0,
    targetSec: DEFAULT_SETTINGS.timer.focusSec,
  },
  lastTickAt: null,
  totalCyclesCompleted: 0,
  focusPhasesInCycle: 0,
  history: [],
};

export const TICK_INTERVAL_MS = 200;
