import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import type { AppState, AppAction } from './types';
import { loadState, saveState, DEFAULT_STATE } from './storage';
import { todayStr } from './utils';

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD':
      return action.payload;

    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, action.payload] };

    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter(h => h.id !== action.payload),
        logs: state.logs.filter(l => l.habitId !== action.payload),
        activeChallenge: state.activeChallenge
          ? {
              ...state.activeChallenge,
              habitIds: state.activeChallenge.habitIds.filter(id => id !== action.payload),
            }
          : null,
      };

    case 'LOG_HABIT': {
      const { habitId, date, count } = action.payload;
      const exists = state.logs.find(l => l.habitId === habitId && l.date === date);
      if (exists) {
        return {
          ...state,
          logs: state.logs.map(l =>
            l.habitId === habitId && l.date === date ? { ...l, count } : l,
          ),
        };
      }
      return {
        ...state,
        logs: [...state.logs, { id: `${Date.now()}_${habitId}`, habitId, date, count }],
      };
    }

    case 'START_CHALLENGE':
      return { ...state, activeChallenge: action.payload };

    case 'COMPLETE_CHALLENGE':
      return {
        ...state,
        activeChallenge: state.activeChallenge
          ? { ...state.activeChallenge, completed: true, completedDate: todayStr() }
          : null,
      };

    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };

    default:
      return state;
  }
}

type ContextValue = {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
};

const AppContext = createContext<ContextValue>({
  state: DEFAULT_STATE,
  dispatch: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadState().then(saved => {
      if (saved) dispatch({ type: 'LOAD', payload: saved });
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveState(state);
  }, [state, loaded]);

  if (!loaded) return null;

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
