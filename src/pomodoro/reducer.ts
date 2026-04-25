import {
  clearHistory,
  clearSettings,
  createNextState,
  getPhaseSec,
  isCanResetPhase,
  isCanSkipPhase,
} from './helpers';
import {
  Action,
  TimerStatus,
  type ActionType,
  type AppStateIF,
  type SettingsIF,
} from './types';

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
      return isCanSkipPhase(state.currentPhase.elapsedSec)
        ? createNextState(state, action.now, { isForcePaused: true })
        : state;
    }

    case Action.Reset: {
      return isCanResetPhase(state.currentPhase.elapsedSec)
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
      const { isSaveHistory, isSaveSettings } = action.settings.localStorage;

      if (!isSaveHistory) {
        clearHistory();
      }

      if (!isSaveSettings) {
        clearSettings();
      }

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
