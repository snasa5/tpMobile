// ---------------------------------------------------------
// File: mobile/app/admin/leagues.tsx
// Description: League toggle management (Admin)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import Header from "../../components/ui/Header";
import Toggle from "../../components/ui/Toggle";
import Card from "../../components/ui/Card";
import { apiGet, apiPost } from "../../lib/api";

export default function AdminLeaguesScreen() {
  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch leagues from backend
  async function loadLeagues() {
    try {
      const data = await apiGet("/admin/leagues");
      setLeagues(data.leagues || []);
    } catch (err) {
      Alert.alert("Error", "Failed to load leagues.");
    } finally {
      setLoading(false);
    }
  }

  // Toggle league status
  async function toggleLeague(id: string, enabled: boolean) {
    try {
      await apiPost("/admin/toggle-league", { id, enabled });

      // Update UI instantly
      setLeagues((prev) =>
        prev.map((l) => (l.id === id ? { ...l, enabled } : l))
      );
    } catch (err) {
      Alert.alert("Error", "Failed to update league.");
    }
  }

  useEffect(() => {
    loadLeagues();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="League Toggles" subtitle="Enable or disable ingestion" />

      {leagues.map((league) => (
        <Card key={league.id}>
          <Toggle
            label={league.name}
            value={league.enabled}
            onChange={(value) => toggleLeague(league.id, value)}
          />
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
