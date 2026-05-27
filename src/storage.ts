import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppState } from './types';

const KEY = '@habittracker_state';

export const DEFAULT_STATE: AppState = {
  habits: [],
  logs: [],
  activeChallenge: null,
  settings: {
    notificationsEnabled: false,
    notificationTimes: ['08:00', '20:00'],
    hasCompletedOnboarding: false,
  },
};

export async function loadState(): Promise<AppState | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AppState) : null;
  } catch {
    return null;
  }
}

export async function saveState(state: AppState): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // silently fail — state is in memory
  }
}
