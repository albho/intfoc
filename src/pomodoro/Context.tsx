import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';

import { pomodoroReducer } from './reducer';
import {
  Action,
  TimerStatus,
  type PomodoroAction,
  type PomodoroState,
} from './types';

import { INITIAL_STATE, TICK_INTERVAL_MS } from './constants';

interface PomodoroContextValue {
  state: PomodoroState;
  dispatch: React.ActionDispatch<[action: PomodoroAction]>;
}

const PomodoroContext = createContext<PomodoroContextValue | null>(null);

interface PomodoroProviderProps {
  children: ReactNode;
  persistedState?: Partial<PomodoroState>;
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
            status: TimerStatus.Paused,
            lastTickAt: null,
          }
        : initialState;
    },
  );

  const statusRef = useRef(state.status);
  useEffect(() => {
    statusRef.current = state.status;
  }, [state.status]);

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
