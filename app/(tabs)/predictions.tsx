// ---------------------------------------------------------
// File: mobile/app/(tabs)/predictions.tsx
// Description: Predictions screen (connected to backend)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import Header from "../../components/ui/Header";
import { PredictionsService } from "../../lib/services/predictions";

export default function PredictionsScreen() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PredictionsService.getMine()
      .then(setPredictions)
      .catch(() => setPredictions([]))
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
      <Header title="Predictions" subtitle="Your match predictions" />

      {predictions.map((p) => (
        <Text key={p.id} style={styles.item}>
          Match {p.matchId}: {p.prediction}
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
