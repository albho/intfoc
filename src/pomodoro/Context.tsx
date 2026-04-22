import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  type ActionDispatch,
  type ReactNode,
} from 'react';

import { pomodoroReducer } from './reducer';
import { Action, TimerStatus, type ActionType, type AppStateIF } from './types';

import { DEFAULT_SETTINGS, TICK_INTERVAL_MS } from './constants';
import {
  getDataFromHistory,
  getStoredHistory,
  getStoredSettings,
  saveHistory,
  saveSettings,
} from './helpers';

interface PomodoroContextValue {
  state: AppStateIF;
  dispatch: ActionDispatch<[action: ActionType]>;
}

const PomodoroContext = createContext<PomodoroContextValue | null>(null);

interface PomodoroProviderProps {
  children: ReactNode;
  persistedState?: Partial<AppStateIF>;
}

export const PomodoroProvider = ({
  children,
  persistedState,
}: PomodoroProviderProps) => {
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

  const INITIAL_STATE: AppStateIF = {
    timerStatus: TimerStatus.Paused,
    settings,
    currentPhase,
    lastTickAt: null,
    focusPhasesInCycle,
    history,
  };

  const [state, dispatch] = useReducer(
    pomodoroReducer,
    INITIAL_STATE,
    initialState => {
      return persistedState
        ? {
            ...initialState,
            ...persistedState,
            timerStatus: TimerStatus.Paused,
            lastTickAt: null,
          }
        : initialState;
    },
  );

  useEffect(() => {
    saveSettings(state.settings);
  }, [state.settings]);

  useEffect(() => {
    saveHistory(state.history);
  }, [state.history]);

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

export const usePomodoroContext = (): PomodoroContextValue => {
  const ctx = useContext(PomodoroContext);
  if (!ctx) {
    throw new Error(
      'usePomodoroContext must be used inside a <PomodoroProvider>',
    );
  }
  return ctx;
};
