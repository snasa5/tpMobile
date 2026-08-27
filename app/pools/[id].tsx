// ---------------------------------------------------------
// File: mobile/app/pools/[id].tsx
// Description: Pool details screen (connected to backend)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { PoolsService } from "../../lib/services/pools";

export default function PoolDetailsScreen() {
  const { id } = useLocalSearchParams();
  const [pool, setPool] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    PoolsService.getById(String(id))
      .then(setPool)
      .catch(() => setPool(null))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleJoin() {
    try {
      setJoining(true);
      const res = await PoolsService.join(String(id));
      Alert.alert("Joined", "You have successfully joined this pool.");
    } catch (err) {
      Alert.alert("Error", "Unable to join pool.");
    } finally {
      setJoining(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!pool) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Unable to load pool details</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title={pool.name} subtitle="Pool details" />

      <Text style={styles.label}>Pool ID</Text>
      <Text style={styles.value}>{pool.id}</Text>

      <Text style={styles.label}>Tournament</Text>
      <Text style={styles.value}>{pool.tournamentId}</Text>

      <Text style={styles.label}>Members</Text>
      <Text style={styles.value}>{pool.members?.length || 0}</Text>

      <Text style={styles.label}>Created By</Text>
      <Text style={styles.value}>{pool.createdBy}</Text>

      <Button
        title={joining ? "Joining..." : "Join Pool"}
        onPress={handleJoin}
        style={{ marginTop: 30 }}
        disabled={joining}
      />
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
