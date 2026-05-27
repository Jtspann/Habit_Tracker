import { Stack } from 'expo-router';
import { AppProvider } from '../src/context';

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="challenge-complete" options={{ presentation: 'modal' }} />
      </Stack>
    </AppProvider>
  );
}
