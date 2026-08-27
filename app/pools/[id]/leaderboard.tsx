// ---------------------------------------------------------
// File: mobile/app/pools/[id]/leaderboard.tsx
// Description: Pool leaderboard screen (connected to backend)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Header from "../../../components/ui/Header";
import { LeaderboardService } from "../../../lib/services/leaderboard";

export default function PoolLeaderboardScreen() {
  const { id } = useLocalSearchParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    LeaderboardService.getPool(String(id))
      .then(setRows)
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!rows.length) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>No leaderboard data available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Pool Leaderboard" subtitle={`Pool #${id}`} />

      {rows.map((row, index) => (
        <Text key={index} style={styles.item}>
          {index + 1}. {row.username} — {row.points} pts
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: "red", fontSize: 16 },
  item: { fontSize: 16, marginVertical: 8 }
});
