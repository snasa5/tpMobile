// ---------------------------------------------------------
// File: mobile/app/logout.tsx
// Description: Logout screen (clears auth + redirects)
// ---------------------------------------------------------

import { useEffect } from "react";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import GlobalLoader from "./components/ui/GlobalLoader";

export default function LogoutScreen() {
  useEffect(() => {
    async function logout() {
      try {
        await AsyncStorage.removeItem("authToken");
      } finally {
        router.replace("/auth/login");
      }
    }

    logout();
  }, []);

  return <GlobalLoader />;
}

