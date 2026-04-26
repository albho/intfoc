import { useEffect, useReducer, useRef, type ReactNode } from 'react';
import { DEFAULT_SETTINGS, TICK_INTERVAL_MS } from './constants';
import { PomodoroContext } from './context';
import {
  getDataFromHistory,
  getStoredHistory,
  getStoredSettings,
  saveHistory,
  saveSettings,
} from './helpers';
import { pomodoroReducer } from './reducer';
import { Action, TimerStatus, type AppStateIF } from './types';

interface PomodoroProviderProps {
  children: ReactNode;
}

export const PomodoroProvider = ({ children }: PomodoroProviderProps) => {
  const settings =
    typeof window !== 'undefined'
      ? {
          ...DEFAULT_SETTINGS,
          ...(getStoredSettings() ?? {}),
        }
      : DEFAULT_SETTINGS;

  const history = getStoredHistory();

  const { currentPhase, focusPhasesInCycle } = getDataFromHistory({
    history,
    settings,
  });

  const initialState: AppStateIF = {
    timerStatus: TimerStatus.Paused,
    settings,
    currentPhase,
    lastTickAt: null,
    focusPhasesInCycle,
    history,
  };

  const [state, dispatch] = useReducer(pomodoroReducer, initialState);

  useEffect(() => {
    if (state.settings.localStorage.isSaveSettings) {
      saveSettings(state.settings);
    }
  }, [state.settings]);

  useEffect(() => {
    if (state.settings.localStorage.isSaveHistory) {
      saveHistory(state.history);
    }
  }, [state.history, state.settings.localStorage.isSaveHistory]);

  const statusRef = useRef(state.timerStatus);

  useEffect(() => {
    statusRef.current = state.timerStatus;
  }, [state.timerStatus]);

  useEffect(() => {
    const id = setInterval(() => {
      if (statusRef.current === TimerStatus.Running) {
        dispatch({ type: Action.Tick, now: Date.now() });
      }
    }, TICK_INTERVAL_MS);

    return () => clearInterval(id);
  }, []);

  return (
    <PomodoroContext.Provider value={{ state, dispatch }}>
      {children}
    </PomodoroContext.Provider>
  );
};
