import {
  Action,
  Phase,
  TimerStatus,
  type CurrentPhaseStats,
  type PhaseType,
  type PhaseRecord,
  type PomodoroAction,
  type PomodoroSettings,
  type PomodoroState,
} from './types';

const getPhaseDuration = (
  phase: PhaseType,
  settings: PomodoroSettings,
): number => {
  switch (phase) {
    case Phase.Focus:
      return settings.focusDuration;
    case Phase.ShortBreak:
      return settings.shortBreakDuration;
    case Phase.LongBreak:
      return settings.longBreakDuration;
  }
};

const getNextPhaseType = (
  currentPhase: PhaseType,
  focusPhasesInCycle: number,
  cyclesBeforeLongBreak: number,
): PhaseType => {
  if (currentPhase !== Phase.Focus) return Phase.Focus;
  return focusPhasesInCycle >= cyclesBeforeLongBreak
    ? Phase.LongBreak
    : Phase.ShortBreak;
};

const createHistoryRecord = (
  state: PomodoroState,
  now: number,
): PhaseRecord => {
  const { phaseType, elapsed, targetTime } = state.currentPhase;
  return {
    phaseType: phaseType,
    elapsedDuration: elapsed,
    targetDuration: targetTime,
    completedAt: now,
  };
};

const createNextState = (state: PomodoroState, now: number): PomodoroState => {
  const newFocusPhasesInCycle =
    state.currentPhase.phaseType === Phase.Focus
      ? state.focusPhasesInCycle + 1
      : state.focusPhasesInCycle;

  const nextPhase = getNextPhaseType(
    state.currentPhase.phaseType,
    newFocusPhasesInCycle,
    state.settings.cyclesBeforeLongBreak,
  );

  const longBreakTriggered = nextPhase === Phase.LongBreak;

  return {
    ...state,
    status: state.settings.isAutoPause
      ? TimerStatus.Paused
      : TimerStatus.Running,
    lastTickAt: state.settings.isAutoPause ? null : state.lastTickAt,
    totalCyclesCompleted: longBreakTriggered
      ? state.totalCyclesCompleted + 1
      : state.totalCyclesCompleted,
    focusPhasesInCycle: longBreakTriggered ? 0 : newFocusPhasesInCycle,
    history: [...state.history, createHistoryRecord(state, now)],
    currentPhase: {
      phaseType: nextPhase,
      elapsed: 0,
      targetTime: getPhaseDuration(nextPhase, state.settings),
    },
  };
};

export const isCanSkipPhase = (currentPhase: CurrentPhaseStats) => {
  return currentPhase.elapsed >= 0;
};

export const isCanResetPhase = (currentPhase: CurrentPhaseStats) => {
  return currentPhase.elapsed >= 0;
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
      const newElapsed = state.currentPhase.elapsed + deltaSec;

      if (newElapsed >= state.currentPhase.targetTime) {
        return createNextState(
          {
            ...state,
            currentPhase: {
              ...state.currentPhase,
              elapsed: state.currentPhase.targetTime,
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
          elapsed: newElapsed,
        },
      };
    }

    case Action.Skip: {
      return isCanSkipPhase(state.currentPhase)
        ? createNextState(state, action.now)
        : state;
    }

    case Action.Reset: {
      return isCanResetPhase(state.currentPhase)
        ? {
            ...state,
            status: TimerStatus.Paused,
            lastTickAt: null,
            currentPhase: {
              ...state.currentPhase,
              elapsed: 0,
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
          state.currentPhase.elapsed === 0
            ? {
                ...state.currentPhase,
                targetTime: getPhaseDuration(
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
