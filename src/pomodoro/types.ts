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

export interface SettingsTimerIF {
  focusSec: number;
  shortBreakSec: number;
  longBreakSec: number;
  numIntervalsPerCycle: number;
  isAutoStart: boolean;
}

export interface SettingsNotificationIF {
  isSoundOn: boolean;
  volume: number;
}

export interface SettingsIF {
  timer: SettingsTimerIF;
  notification: SettingsNotificationIF;
}

export interface PhaseRecordIF {
  phaseType: PhaseType;
  elapsedSec: number;
  targetSec: number;
  completedAt: number;
}

export interface CurrentPhaseIF {
  phaseType: PhaseType;
  elapsedSec: number;
  targetSec: number;
}

export interface AppStateIF {
  timerStatus: TimerStatusType;
  settings: SettingsIF;
  currentPhase: CurrentPhaseIF;
  lastTickAt: number | null;
  focusPhasesInCycle: number;
  history: PhaseRecordIF[];
}

export interface StartActionIF {
  type: typeof Action.Start;
  now: number;
}

export interface PauseActionIF {
  type: typeof Action.Pause;
}

export interface TickActionIF {
  type: typeof Action.Tick;
  now: number;
}

export interface SkipActionIF {
  type: typeof Action.Skip;
  now: number;
}

export interface ResetActionIF {
  type: typeof Action.Reset;
  now: number;
}

export interface UpdateSettingsActionIF {
  type: typeof Action.UpdateSettings;
  settings: Partial<SettingsIF>;
}

export type ActionType =
  | StartActionIF
  | PauseActionIF
  | TickActionIF
  | SkipActionIF
  | ResetActionIF
  | UpdateSettingsActionIF;
