// ---------------------------------------------------------
// File: mobile/app/(tabs)/profile.tsx
// Description: Profile screen (connected to backend)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import Header from "../../components/ui/Header";
import { ProfileService } from "../../lib/services/profile";

export default function ProfileScreen() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ProfileService.getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Unable to load profile</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Profile" subtitle="Your account details" />

      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{user.name}</Text>

      <Text style={styles.label}>Email</Text>
      <Text style={styles.value}>{user.email}</Text>

      <Text style={styles.label}>Role</Text>
      <Text style={styles.value}>{user.role}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: "red", fontSize: 16 },
  label: { marginTop: 20, fontSize: 16, fontWeight: "600" },
  value: { marginTop: 4, fontSize: 16, color: "#444" }
});
