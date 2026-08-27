// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/hooks/useUserRole.ts
// Description: Returns user role for admin route protection
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useUserRole() {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const storedRole = await AsyncStorage.getItem("userRole");
      setRole(storedRole);
      setLoading(false);
    }
    load();
  }, []);

  return { role, loading };
}
