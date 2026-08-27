// ---------------------------------------------------------
// File: mobile/app/(tabs)/matches.tsx
// Description: Matches screen (connected to backend)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import Header from "../../components/ui/Header";
import { MatchesService } from "../../lib/services/matches";

export default function MatchesScreen() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    MatchesService.getAll()
      .then(setMatches)
      .catch(() => setMatches([]))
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
      <Header title="Matches" subtitle="Live & upcoming matches" />

      {matches.map((m) => (
        <Text key={m.id} style={styles.item}>
          {m.homeTeam} vs {m.awayTeam}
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
