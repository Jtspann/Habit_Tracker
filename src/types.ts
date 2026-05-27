export type HabitType = 'binary' | 'count';

export type Habit = {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: HabitType;
  targetCount: number;
  notificationTime?: string; // 'HH:MM'
  createdAt: string;
};

export type DailyLog = {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  count: number;
};

export type ChallengeTemplate = {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  badge: string;
  color: string;
  habits: {
    name: string;
    type: HabitType;
    targetCount: number;
    icon: string;
    color: string;
  }[];
};

export type ActiveChallenge = {
  templateId: string;
  title: string;
  badge: string;
  color: string;
  startDate: string;
  endDate: string;
  habitIds: string[];
  completed: boolean;
  completedDate?: string;
};

export type Settings = {
  notificationsEnabled: boolean;
  notificationTimes: string[];
  hasCompletedOnboarding: boolean;
};

export type AppState = {
  habits: Habit[];
  logs: DailyLog[];
  activeChallenge: ActiveChallenge | null;
  settings: Settings;
};

export type AppAction =
  | { type: 'LOAD'; payload: AppState }
  | { type: 'ADD_HABIT'; payload: Habit }
  | { type: 'DELETE_HABIT'; payload: string }
  | { type: 'LOG_HABIT'; payload: { habitId: string; date: string; count: number } }
  | { type: 'START_CHALLENGE'; payload: ActiveChallenge }
  | { type: 'COMPLETE_CHALLENGE' }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<Settings> };
