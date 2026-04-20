import {
  type PomodoroSettings,
  type PomodoroState,
  TimerStatus,
  Phase,
} from './types';

const DEFAULT_SETTINGS: PomodoroSettings = {
  focusDuration: 25 * 60,
  shortBreakDuration: 5 * 60,
  longBreakDuration: 15 * 60,
  cyclesBeforeLongBreak: 4,
  isAutoPause: false,
};

export const INITIAL_STATE: PomodoroState = {
  status: TimerStatus.Paused,
  settings: DEFAULT_SETTINGS,
  currentPhase: {
    phaseType: Phase.Focus,
    elapsed: 0,
    targetTime: DEFAULT_SETTINGS.focusDuration,
  },
  lastTickAt: null,
  totalCyclesCompleted: 0,
  focusPhasesInCycle: 0,
  history: [],
};

export const TICK_INTERVAL_MS = 200;
