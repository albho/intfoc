import {
  Phase,
  TimerStatus,
  type AppStateIF,
  type PhaseRecordIF,
  type PhaseType,
  type SettingsIF,
  type TimerStatusType,
} from './types';

export const getPhaseSec = (phase: PhaseType, settings: SettingsIF): number => {
  switch (phase) {
    case Phase.Focus: {
      return settings.timer.focusSec;
    }
    case Phase.ShortBreak: {
      return settings.timer.shortBreakSec;
    }
    case Phase.LongBreak: {
      return settings.timer.longBreakSec;
    }
  }
};

export const getNextPhaseType = (
  currentPhase: PhaseType,
  focusPhasesInCycle: number,
  numIntervalsPerCycle: number,
): PhaseType => {
  if (currentPhase !== Phase.Focus) return Phase.Focus;
  return focusPhasesInCycle >= numIntervalsPerCycle
    ? Phase.LongBreak
    : Phase.ShortBreak;
};

export const createHistoryRecord = (
  state: AppStateIF,
  now: number,
): PhaseRecordIF => {
  const { phaseType, elapsedSec, targetSec } = state.currentPhase;
  return {
    phaseType: phaseType,
    elapsedSec,
    targetSec,
    completedAt: now,
  };
};

interface CreateNextStateOptions {
  isForceStartPaused?: boolean;
}

export const createNextState = (
  state: AppStateIF,
  now: number,
  options: CreateNextStateOptions = {},
): AppStateIF => {
  const { isForceStartPaused = false } = options;

  const newFocusPhasesInCycle =
    state.currentPhase.phaseType === Phase.Focus
      ? state.focusPhasesInCycle + 1
      : state.focusPhasesInCycle;

  const nextPhase = getNextPhaseType(
    state.currentPhase.phaseType,
    newFocusPhasesInCycle,
    state.settings.timer.numIntervalsPerCycle,
  );

  const isNextStartPaused =
    isForceStartPaused || !state.settings.timer.isAutoStart;

  return {
    ...state,
    timerStatus: isNextStartPaused ? TimerStatus.Paused : TimerStatus.Running,
    lastTickAt: isNextStartPaused ? null : Date.now(),
    focusPhasesInCycle:
      nextPhase === Phase.LongBreak ? 0 : newFocusPhasesInCycle,
    history: [...state.history, createHistoryRecord(state, now)],
    currentPhase: {
      phaseType: nextPhase,
      elapsedSec: 0,
      targetSec: getPhaseSec(nextPhase, state.settings),
    },
  };
};

export const isCanSkipPhase = (
  timerStatus: TimerStatusType,
  elapsedSec: number,
) => {
  return timerStatus === TimerStatus.Paused && elapsedSec > 0;
};

export const isCanResetPhase = (
  timerStatus: TimerStatusType,
  elapsedSec: number,
) => {
  return timerStatus === TimerStatus.Paused && elapsedSec > 0;
};

const SETTINGS_STORAGE_KEY = 'intfoc-settings';

export const getStoredSettings = (): SettingsIF | null => {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return null;

    return JSON.parse(raw) as SettingsIF;
  } catch {
    return null;
  }
};

export const saveSettings = (settings: SettingsIF) => {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {}
};

const HISTORY_STORAGE_KEY = 'intfoc-history';

export const getStoredHistory = (): PhaseRecordIF[] => {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const MAX_HISTORY = 500;

export const saveHistory = (history: PhaseRecordIF[]) => {
  try {
    const trimmed = history.slice(-MAX_HISTORY);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // TODO: Make it clear how many items can be stored
  }
};

interface GetDataFromHistoryArgs {
  history: PhaseRecordIF[];
  settings: SettingsIF;
}

interface HistoryDerivedData {
  currentPhase: {
    phaseType: PhaseType;
    elapsedSec: number;
    targetSec: number;
  };
  focusPhasesInCycle: number;
}

export const getDataFromHistory = ({
  history,
  settings,
}: GetDataFromHistoryArgs): HistoryDerivedData => {
  const numFocusCompleted = history.reduce(
    (count, phase) => (phase.phaseType === Phase.Focus ? count + 1 : count),
    0,
  );

  const focusPhasesInCycle =
    numFocusCompleted % settings.timer.numIntervalsPerCycle;

  if (history.length === 0) {
    return {
      currentPhase: {
        phaseType: Phase.Focus,
        elapsedSec: 0,
        targetSec: settings.timer.focusSec,
      },
      focusPhasesInCycle: 0,
    };
  }

  const last = history[history.length - 1];

  if (last.phaseType === Phase.Focus) {
    const isLongBreak = focusPhasesInCycle === 0;

    return {
      currentPhase: {
        phaseType: isLongBreak ? Phase.LongBreak : Phase.ShortBreak,
        elapsedSec: 0,
        targetSec: isLongBreak
          ? settings.timer.longBreakSec
          : settings.timer.shortBreakSec,
      },
      focusPhasesInCycle,
    };
  }

  return {
    currentPhase: {
      phaseType: Phase.Focus,
      elapsedSec: 0,
      targetSec: settings.timer.focusSec,
    },
    focusPhasesInCycle,
  };
};
