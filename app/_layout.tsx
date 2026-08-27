// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/_layout.tsx
// Description: Protect authenticated + admin-only routes
// ---------------------------------------------------------

import { Stack } from "expo-router";
import { useAuthSession } from "./hooks/useAuthSession";
import { useUserRole } from "./hooks/useUserRole";
import GlobalLoader from "./components/ui/GlobalLoader";

export default function RootLayout() {
  const { loading: authLoading, isLoggedIn } = useAuthSession();
  const { loading: roleLoading, role } = useUserRole();

  if (authLoading || roleLoading) return <GlobalLoader />;

  const isAdmin = role === "admin";

  return (
    <Stack>
      {/* Public routes */}
      <Stack.Screen name="auth/login" />
      <Stack.Screen name="auth/register" />

      {/* Authenticated routes */}
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="matches" />
        <Stack.Screen name="pools" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="logout" />
      </Stack.Protected>

      {/* Admin-only routes */}
      <Stack.Protected guard={isLoggedIn && isAdmin}>
        <Stack.Screen name="admin" />
      </Stack.Protected>
    </Stack>
  );
}
