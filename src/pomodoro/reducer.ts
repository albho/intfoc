import {
  Action,
  Phase,
  TimerStatus,
  type PhaseRecord,
  type PhaseType,
  type PomodoroAction,
  type PomodoroSettings,
  type PomodoroState,
  type TimerStatusType,
} from './types';

const getPhaseSec = (phase: PhaseType, settings: PomodoroSettings): number => {
  switch (phase) {
    case Phase.Focus:
      return settings.timer.focusSec;
    case Phase.ShortBreak:
      return settings.timer.shortBreakSec;
    case Phase.LongBreak:
      return settings.timer.longBreakSec;
  }
};

const getNextPhaseType = (
  currentPhase: PhaseType,
  focusPhasesInCycle: number,
  numIntervalsPerCycle: number,
): PhaseType => {
  if (currentPhase !== Phase.Focus) return Phase.Focus;
  return focusPhasesInCycle >= numIntervalsPerCycle
    ? Phase.LongBreak
    : Phase.ShortBreak;
};

const createHistoryRecord = (
  state: PomodoroState,
  now: number,
): PhaseRecord => {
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

const createNextState = (
  state: PomodoroState,
  now: number,
  options: CreateNextStateOptions = {},
): PomodoroState => {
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

  const longBreakTriggered = nextPhase === Phase.LongBreak;

  const isNextStartPaused =
    isForceStartPaused || !state.settings.timer.isAutoStart;

  return {
    ...state,
    status: isNextStartPaused ? TimerStatus.Paused : TimerStatus.Running,
    lastTickAt: isNextStartPaused ? null : Date.now(),
    totalCyclesCompleted: longBreakTriggered
      ? state.totalCyclesCompleted + 1
      : state.totalCyclesCompleted,
    focusPhasesInCycle: longBreakTriggered ? 0 : newFocusPhasesInCycle,
    history: [...state.history, createHistoryRecord(state, now)],
    currentPhase: {
      phaseType: nextPhase,
      elapsedSec: 0,
      targetSec: getPhaseSec(nextPhase, state.settings),
    },
  };
};

export const isCanSkipPhase = (status: TimerStatusType, elapsedSec: number) => {
  return status === TimerStatus.Paused && elapsedSec > 0;
};

export const isCanResetPhase = (
  status: TimerStatusType,
  elapsedSec: number,
) => {
  return status === TimerStatus.Paused && elapsedSec > 0;
};

export const pomodoroReducer = (
  state: PomodoroState,
  action: PomodoroAction,
): PomodoroState => {
  switch (action.type) {
    case Action.Start: {
      if (state.status === TimerStatus.Running) return state;
      return {
        ...state,
        status: TimerStatus.Running,
        lastTickAt: action.now,
      };
    }

    case Action.Pause: {
      if (state.status === TimerStatus.Paused) return state;
      return {
        ...state,
        status: TimerStatus.Paused,
        lastTickAt: null,
      };
    }

    case Action.Tick: {
      if (state.status !== TimerStatus.Running || state.lastTickAt === null) {
        return state;
      }

      const deltaSec = (action.now - state.lastTickAt) / 1000;
      const newElapsedSec = state.currentPhase.elapsedSec + deltaSec;

      if (newElapsedSec >= state.currentPhase.targetSec) {
        return createNextState(
          {
            ...state,
            currentPhase: {
              ...state.currentPhase,
              elapsedSec: state.currentPhase.targetSec,
            },
          },
          action.now,
        );
      }

      return {
        ...state,
        lastTickAt: action.now,
        currentPhase: {
          ...state.currentPhase,
          elapsedSec: newElapsedSec,
        },
      };
    }

    case Action.Skip: {
      return isCanSkipPhase(state.status, state.currentPhase.elapsedSec)
        ? createNextState(state, action.now, { isForceStartPaused: true })
        : state;
    }

    case Action.Reset: {
      return isCanResetPhase(state.status, state.currentPhase.elapsedSec)
        ? {
            ...state,
            status: TimerStatus.Paused,
            lastTickAt: null,
            currentPhase: {
              ...state.currentPhase,
              elapsedSec: 0,
            },
          }
        : state;
    }

    case Action.UpdateSettings: {
      const newSettings: PomodoroSettings = {
        ...state.settings,
        ...action.settings,
      };

      return {
        ...state,
        settings: newSettings,
        currentPhase:
          state.currentPhase.elapsedSec === 0
            ? {
                ...state.currentPhase,
                targetSec: getPhaseSec(
                  state.currentPhase.phaseType,
                  newSettings,
                ),
              }
            : state.currentPhase,
      };
    }

    default:
      return state;
  }
};
