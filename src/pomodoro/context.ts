import { createContext, useContext, type ActionDispatch } from 'react';
import type { ActionType, AppStateIF } from './types';

interface PomodoroContextValue {
  state: AppStateIF;
  dispatch: ActionDispatch<[action: ActionType]>;
}

export const PomodoroContext = createContext<PomodoroContextValue | null>(null);

export const usePomodoroContext = (): PomodoroContextValue => {
  const ctx = useContext(PomodoroContext);

  if (!ctx) {
    throw new Error(
      'usePomodoroContext must be used inside a <PomodoroProvider>',
    );
  }

  return ctx;
};
