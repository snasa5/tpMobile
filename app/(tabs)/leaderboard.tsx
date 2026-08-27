// ---------------------------------------------------------
// File: mobile/app/(tabs)/leaderboard.tsx
// Description: Leaderboard screen (connected to backend)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import Header from "../../components/ui/Header";
import { LeaderboardService } from "../../lib/services/leaderboard";

export default function LeaderboardScreen() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    LeaderboardService.getGlobal()
      .then(setRows)
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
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
      <Header title="Leaderboard" subtitle="Global rankings" />

      {rows.map((r, i) => (
        <Text key={i} style={styles.item}>
          {i + 1}. {r.username} — {r.points} pts
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  item: { fontSize: 16, marginVertical: 8 }
});
