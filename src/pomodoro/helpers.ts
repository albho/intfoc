import {
  Phase,
  TimerStatus,
  type AppStateIF,
  type CurrentPhaseIF,
  type PhaseRecordIF,
  type PhaseType,
  type SettingsIF,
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
  return {
    phaseType: state.currentPhase.phaseType,
    elapsedSec: state.currentPhase.elapsedSec,
    targetSec: state.currentPhase.targetSec,
    completedAt: now,
  };
};

interface CreateNextStateOptions {
  isForcePaused?: boolean;
}

export const createNextState = (
  state: AppStateIF,
  now: number,
  options: CreateNextStateOptions = {},
): AppStateIF => {
  const { isForcePaused = false } = options;

  const newFocusPhasesInCycle =
    state.currentPhase.phaseType === Phase.Focus
      ? state.focusPhasesInCycle + 1
      : state.focusPhasesInCycle;

  const nextPhaseType = getNextPhaseType(
    state.currentPhase.phaseType,
    newFocusPhasesInCycle,
    state.settings.timer.numIntervalsPerCycle,
  );

  const isInitPaused = isForcePaused || !state.settings.timer.isAutoStart;

  return {
    ...state,
    timerStatus: isInitPaused ? TimerStatus.Paused : TimerStatus.Running,
    lastTickAt: isInitPaused ? null : Date.now(),
    focusPhasesInCycle:
      state.currentPhase.phaseType === Phase.LongBreak
        ? 0
        : newFocusPhasesInCycle,
    history: [...state.history, createHistoryRecord(state, now)],
    currentPhase: {
      phaseType: nextPhaseType,
      elapsedSec: 0,
      targetSec: getPhaseSec(nextPhaseType, state.settings),
    },
  };
};

export const isCanSkipPhase = (elapsedSec: number) => elapsedSec > 0;

export const isCanResetPhase = (elapsedSec: number) => elapsedSec > 0;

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
  } catch {}
};

interface GetDataFromHistoryArgs {
  history: PhaseRecordIF[];
  settings: SettingsIF;
}

interface HistoryDerivedData {
  currentPhase: CurrentPhaseIF;
  focusPhasesInCycle: number;
}

export const getDataFromHistory = ({
  history,
  settings,
}: GetDataFromHistoryArgs): HistoryDerivedData => {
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

  const lastLbIdx = history.findLastIndex(p => p.phaseType === Phase.LongBreak);
  const focusPhasesInCycle = history
    .slice(lastLbIdx + 1)
    .reduce(
      (count, phase) => (phase.phaseType === Phase.Focus ? count + 1 : count),
      0,
    );

  const last = history[history.length - 1];

  if (last.phaseType === Phase.Focus) {
    const isLongBreak =
      focusPhasesInCycle === settings.timer.numIntervalsPerCycle;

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

export const clearHistory = () => localStorage.removeItem(HISTORY_STORAGE_KEY);

export const clearSettings = () => localStorage.removeItem(SETTINGS_STORAGE_KEY);
