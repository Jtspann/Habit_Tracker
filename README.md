<div align="center">

# HabitTracker

**Build powerful habits through daily practice, streaks, and curated challenges.**

[![Expo](https://img.shields.io/badge/Expo-54.0-000020?style=flat&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?style=flat&logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-lightgrey?style=flat)](https://expo.dev)

</div>

---

## Overview

HabitTracker is a cross-platform mobile app that makes it easy to build and maintain daily habits. Log your habits each day, watch your streaks grow, analyze your progress with visual stats, and stay motivated with timed challenges.

---

## Features

| | Feature | Description |
|---|---|---|
| ✅ | **Daily Check-ins** | Log habits with one tap. A live progress bar shows how many you've completed today. |
| 🔥 | **Streak Tracking** | See your current and best streaks for every habit — never break the chain. |
| 📊 | **Stats & Analytics** | Per-habit completion rates, 7-day bar charts, and an overall completion rate at a glance. |
| 🏆 | **Challenges** | Choose from a curated challenge library. Complete a challenge to earn a badge. |
| 📅 | **History** | Browse a full log of every habit completed, grouped by day. |
| 🔔 | **Smart Notifications** | Daily reminders at times you choose, so you never forget to check in. |
| 🎯 | **Onboarding** | A guided first-launch experience that gets you started with a 3-day challenge instantly. |

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Expo](https://expo.dev) | SDK 54 | Build & development toolchain |
| [React Native](https://reactnative.dev) | 0.81.5 | Cross-platform UI framework |
| [TypeScript](https://www.typescriptlang.org) | 5.9 | Type-safe development |
| [expo-router](https://expo.github.io/router) | 6.0 | File-based navigation |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage) | 3.0 | Local data persistence |
| [expo-notifications](https://docs.expo.dev/versions/v54.0.0/sdk/notifications) | 0.32 | Push & scheduled notifications |
| [expo-haptics](https://docs.expo.dev/versions/v54.0.0/sdk/haptics) | 15.0 | Tactile feedback |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS recommended)
- [Expo Go](https://expo.dev/go) app on your iOS or Android device, **or** an iOS/Android simulator

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Jtspann/Habit_Tracker.git
cd Habit_Tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

### Running the App

| Command | Platform |
|---|---|
| `npm start` | Opens Expo dev menu — scan QR with Expo Go |
| `npm run android` | Launches on Android emulator |
| `npm run ios` | Launches on iOS simulator (macOS only) |
| `npm run web` | Opens in browser |

---

## Project Structure

```
HabitTracker/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Today — daily habit check-ins & progress
│   │   ├── history.tsx        # Full completion history by day
│   │   ├── stats.tsx          # Streaks, rates, and 7-day charts
│   │   ├── challenges.tsx     # Challenge library & active challenge tracker
│   │   └── settings.tsx       # Notification preferences
│   ├── onboarding.tsx         # First-launch onboarding flow
│   └── challenge-complete.tsx # Badge celebration screen
└── src/
    ├── context.tsx            # Global state (React Context + useReducer)
    ├── types.ts               # Shared TypeScript types
    ├── utils.ts               # Date helpers & streak calculation
    ├── notifications.ts       # Notification scheduling logic
    ├── challenges-data.ts     # Built-in challenge templates
    └── components/
        ├── HabitItem.tsx      # Individual habit row with log button
        ├── AddHabitModal.tsx  # New habit creation modal
        └── MiniBarChart.tsx   # 7-day completion bar chart
```

---

## License

This project is licensed under the [MIT License](LICENSE).
