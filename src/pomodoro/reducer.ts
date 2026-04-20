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
    state.settings.cyclesBeforeLongBreak,
  );

  const longBreakTriggered = nextPhase === Phase.LongBreak;

  const isNextStartPaused = isForceStartPaused || state.settings.isAutoPause;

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
      elapsed: 0,
      targetTime: getPhaseDuration(nextPhase, state.settings),
    },
  };
};

export const isCanSkipPhase = (status: TimerStatusType, elapsed: number) => {
  return status === TimerStatus.Paused && elapsed > 0;
};

export const isCanResetPhase = (status: TimerStatusType, elapsed: number) => {
  return status === TimerStatus.Paused && elapsed > 0;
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
      return isCanSkipPhase(state.status, state.currentPhase.elapsed)
        ? createNextState(state, action.now, { isForceStartPaused: true })
        : state;
    }

    case Action.Reset: {
      return isCanResetPhase(state.status, state.currentPhase.elapsed)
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
