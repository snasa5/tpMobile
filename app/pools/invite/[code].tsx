// ---------------------------------------------------------
// File: mobile/app/pools/invite/[code].tsx
// Description: Join pool via invite code (connected to backend)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Header from "../../../components/ui/Header";
import Button from "../../../components/ui/Button";
import { PoolsService } from "../../../lib/services/pools";

export default function PoolInviteScreen() {
  const { code } = useLocalSearchParams();
  const [pool, setPool] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    PoolsService.getByInviteCode(String(code))
      .then(setPool)
      .catch(() => setPool(null))
      .finally(() => setLoading(false));
  }, [code]);

  async function handleJoin() {
    try {
      setJoining(true);
      await PoolsService.join(pool.id);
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
        <Text style={styles.error}>Invalid or expired invite code</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Join Pool" subtitle={`Invite Code: ${code}`} />

      <Text style={styles.label}>Pool Name</Text>
      <Text style={styles.value}>{pool.name}</Text>

      <Text style={styles.label}>Tournament</Text>
      <Text style={styles.value}>{pool.tournamentId}</Text>

      <Text style={styles.label}>Members</Text>
      <Text style={styles.value}>{pool.members?.length || 0}</Text>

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
