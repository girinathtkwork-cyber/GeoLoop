import React from 'react';
import { Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'SplashScreen',
};

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" />
      <Stack.Screen name="AccessPortalScreen" />
      <Stack.Screen name="SignupScreen" />
      <Stack.Screen name="OnboardingScreen" />
    </Stack>
  );
}
