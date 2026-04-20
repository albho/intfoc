import {
  Action,
  Phase,
  TimerStatus,
  type ActionType,
  type AppStateIF,
  type PhaseRecordIF,
  type PhaseType,
  type SettingsIF,
  type TimerStatusType,
} from './types';

const getPhaseSec = (phase: PhaseType, settings: SettingsIF): number => {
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

const createHistoryRecord = (state: AppStateIF, now: number): PhaseRecordIF => {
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

export const pomodoroReducer = (
  state: AppStateIF,
  action: ActionType,
): AppStateIF => {
  switch (action.type) {
    case Action.Start: {
      if (state.timerStatus === TimerStatus.Running) return state;
      return {
        ...state,
        timerStatus: TimerStatus.Running,
        lastTickAt: action.now,
      };
    }

    case Action.Pause: {
      if (state.timerStatus === TimerStatus.Paused) return state;
      return {
        ...state,
        timerStatus: TimerStatus.Paused,
        lastTickAt: null,
      };
    }

    case Action.Tick: {
      if (
        state.timerStatus !== TimerStatus.Running ||
        state.lastTickAt === null
      ) {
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
      return isCanSkipPhase(state.timerStatus, state.currentPhase.elapsedSec)
        ? createNextState(state, action.now, { isForceStartPaused: true })
        : state;
    }

    case Action.Reset: {
      return isCanResetPhase(state.timerStatus, state.currentPhase.elapsedSec)
        ? {
            ...state,
            timerStatus: TimerStatus.Paused,
            lastTickAt: null,
            currentPhase: {
              ...state.currentPhase,
              elapsedSec: 0,
            },
          }
        : state;
    }

    case Action.UpdateSettings: {
      const newSettings: SettingsIF = {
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
