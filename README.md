# HabitTracker

A mobile habit tracking app built with Expo and React Native. Track daily habits, maintain streaks, and take on curated challenges to build lasting routines.

## Features

- **Daily check-ins** — Log habits each day with a progress bar showing how many you've completed
- **Streak tracking** — See your current and best streaks per habit
- **Stats** — Per-habit completion rates and 7-day bar charts, plus an overall completion rate
- **Challenges** — Start a multi-day curated challenge (e.g. a 3-day jumpstart) that auto-creates habits and tracks your progress
- **History** — Review your past completions
- **Notifications** — Configurable daily reminders with custom times
- **Onboarding** — First-launch flow that guides new users and optionally kicks off a starter challenge

## Tech Stack

| | |
|---|---|
| Framework | Expo 54 (SDK 54) |
| Runtime | React Native 0.81.5 |
| Language | TypeScript |
| Navigation | expo-router (file-based) |
| Storage | AsyncStorage |
| Notifications | expo-notifications |
| Haptics | expo-haptics |

## Getting Started

**Prerequisites:** Node.js, and either the Expo Go app on your device or an iOS/Android simulator.

```bash
cd HabitTracker
npm install
npm start
```

Then scan the QR code with Expo Go, or press `a` for Android / `i` for iOS simulator.

## Project Structure

```
app/
  (tabs)/
    index.tsx        # Today screen — daily habit check-ins
    history.tsx      # Completion history
    stats.tsx        # Streaks and completion stats
    challenges.tsx   # Challenge library and active challenge
    settings.tsx     # Notifications and app settings
  onboarding.tsx     # First-launch onboarding flow
  challenge-complete.tsx  # Celebration screen on challenge completion
src/
  context.tsx        # Global app state (React Context + useReducer)
  types.ts           # TypeScript types
  utils.ts           # Date helpers, streak calculation
  notifications.ts   # Expo notification scheduling
  challenges-data.ts # Built-in challenge templates
  components/        # HabitItem, AddHabitModal, MiniBarChart, etc.
```
