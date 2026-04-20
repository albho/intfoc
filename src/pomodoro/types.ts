export const Phase = {
  Focus: 'Focus',
  ShortBreak: 'Short Break',
  LongBreak: 'Long Break',
} as const;

export const TimerStatus = {
  Paused: 'PAUSED',
  Running: 'RUNNING',
} as const;

export const Action = {
  Start: 'START',
  Pause: 'PAUSE',
  Tick: 'TICK',
  Skip: 'SKIP',
  Reset: 'RESET',
  UpdateSettings: 'UPDATE_SETTINGS',
} as const;

export type PhaseType = (typeof Phase)[keyof typeof Phase];

export type TimerStatusType = (typeof TimerStatus)[keyof typeof TimerStatus];

export interface PomodoroSettingsTimer {
  focusSec: number;
  shortBreakSec: number;
  longBreakSec: number;
  numIntervalsPerCycle: number;
  isAutoStart: boolean;
}

export interface PomodoroSettings {
  timer: PomodoroSettingsTimer;
}

export interface PhaseRecord {
  phaseType: PhaseType;
  elapsedSec: number;
  targetSec: number;
  completedAt: number;
}

export interface CurrentPhaseStats {
  phaseType: PhaseType;
  elapsedSec: number;
  targetSec: number;
}

export interface PomodoroState {
  status: TimerStatusType;
  settings: PomodoroSettings;
  currentPhase: CurrentPhaseStats;
  lastTickAt: number | null;
  totalCyclesCompleted: number;
  focusPhasesInCycle: number;
  history: PhaseRecord[];
}

export interface StartAction {
  type: typeof Action.Start;
  now: number;
}

export interface PauseAction {
  type: typeof Action.Pause;
}

export interface TickAction {
  type: typeof Action.Tick;
  now: number;
}

export interface SkipAction {
  type: typeof Action.Skip;
  now: number;
}

export interface ResetAction {
  type: typeof Action.Reset;
  now: number;
}

export interface UpdateSettingsAction {
  type: typeof Action.UpdateSettings;
  settings: Partial<PomodoroSettings>;
}

export type PomodoroAction =
  | StartAction
  | PauseAction
  | TickAction
  | SkipAction
  | ResetAction
  | UpdateSettingsAction;
