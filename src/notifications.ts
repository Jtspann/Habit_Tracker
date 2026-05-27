import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleDaily(times: string[]): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();

  const messages = [
    "Time to check in on your habits! 🎯",
    "Don't break your streak! Your habits are waiting. 🔥",
    "A small step every day leads to big change. Check in now 💪",
    "Hey! Did you complete your habits today? 📋",
    "Your future self will thank you. Check your habits ✅",
  ];

  for (const time of times) {
    const [hour, minute] = time.split(':').map(Number);
    const body = messages[Math.floor(Math.random() * messages.length)];
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'HabitTracker',
        body,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });
  }
}

export async function cancelAll(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
