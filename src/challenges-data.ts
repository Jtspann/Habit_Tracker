import type { ChallengeTemplate } from './types';

export const CHALLENGES: ChallengeTemplate[] = [
  {
    id: 'jumpstart-3',
    title: '3-Day Jumpstart',
    description: 'Kick off your habit journey with 3 simple daily actions.',
    durationDays: 3,
    badge: '🚀',
    color: '#007AFF',
    habits: [
      { name: 'Drink 8 glasses of water', type: 'count', targetCount: 8, icon: '💧', color: '#5AC8FA' },
      { name: 'Morning stretch', type: 'binary', targetCount: 1, icon: '🤸', color: '#34C759' },
      { name: 'Read for 10 minutes', type: 'binary', targetCount: 1, icon: '📖', color: '#FF9500' },
    ],
  },
  {
    id: 'morning-routine-7',
    title: '7-Day Morning Routine',
    description: 'Build a powerful morning routine in one week.',
    durationDays: 7,
    badge: '☀️',
    color: '#FF9500',
    habits: [
      { name: 'Wake up on time', type: 'binary', targetCount: 1, icon: '⏰', color: '#FF9500' },
      { name: 'Drink water first thing', type: 'binary', targetCount: 1, icon: '💧', color: '#5AC8FA' },
      { name: 'Meditate 5 minutes', type: 'binary', targetCount: 1, icon: '🧘', color: '#AF52DE' },
      { name: 'Exercise', type: 'binary', targetCount: 1, icon: '🏃', color: '#34C759' },
    ],
  },
  {
    id: 'hydration-7',
    title: '7-Day Hydration',
    description: 'Drink 8 glasses of water every day for a week.',
    durationDays: 7,
    badge: '💧',
    color: '#5AC8FA',
    habits: [
      { name: 'Drink water', type: 'count', targetCount: 8, icon: '💧', color: '#5AC8FA' },
    ],
  },
  {
    id: 'fitness-30',
    title: '30-Day Fitness',
    description: 'Work out every day for 30 days and transform your body.',
    durationDays: 30,
    badge: '💪',
    color: '#FF3B30',
    habits: [
      { name: 'Exercise 30 minutes', type: 'binary', targetCount: 1, icon: '🏋️', color: '#FF3B30' },
      { name: 'Stretch', type: 'binary', targetCount: 1, icon: '🤸', color: '#34C759' },
    ],
  },
  {
    id: 'mindfulness-7',
    title: '7-Day Mindfulness',
    description: 'Cultivate inner peace with daily mindfulness practices.',
    durationDays: 7,
    badge: '🧘',
    color: '#AF52DE',
    habits: [
      { name: 'Meditate', type: 'binary', targetCount: 1, icon: '🧘', color: '#AF52DE' },
      { name: 'Gratitude journal', type: 'binary', targetCount: 1, icon: '📔', color: '#FF9500' },
      { name: 'No screens before bed', type: 'binary', targetCount: 1, icon: '📵', color: '#FF3B30' },
    ],
  },
];
