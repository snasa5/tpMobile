// ---------------------------------------------------------
// File: mobile/app/hooks/useAuthSession.ts
// Description: Returns auth session state for protected routes
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useAuthSession() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    async function load() {
      const token = await AsyncStorage.getItem("authToken");
      setIsLoggedIn(!!token);
      setLoading(false);
    }
    load();
  }, []);

  return { loading, isLoggedIn };
}
