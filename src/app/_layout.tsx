import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '@/context/auth-context';
import { RevlineLogo } from '@/components/Reusable/revline-logo';
import { colors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <RootNavigator />
    </AuthProvider>
  );
}

// Lives inside AuthProvider, so it can read who's logged in
function RootNavigator() {
  const { user } = useAuth();
  const isLoggedIn = user !== null;

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerTitle: '',
        // Android uses this one
        headerLeft: () => <RevlineLogo width={185} />,
        // iOS uses this one instead, so it can hide the Liquid Glass bubble
        unstable_headerLeftItems: () => [
          {
            type: 'custom',
            element: <RevlineLogo width={185} />,
            hidesSharedBackground: true,
          },
        ],
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
      }}
    >
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}
