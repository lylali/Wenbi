import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '../src/hooks/useAuthStore';

export default function RootLayout() {
  const hydrateFromStorage = useAuthStore((s) => s.hydrateFromStorage);

  useEffect(() => {
    hydrateFromStorage();
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="work/[id]/index" />
        <Stack.Screen name="work/[id]/chapter/[order]" />
        <Stack.Screen name="auth/login" />
        <Stack.Screen name="author/publish" />
        <Stack.Screen name="author/register" />
      </Stack>
    </>
  );
}
