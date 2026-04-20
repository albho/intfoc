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
import {
  Action,
  TimerStatus,
  type ActionType,
  type AppStateIF,
} from './types';

import { INITIAL_STATE, TICK_INTERVAL_MS } from './constants';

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
