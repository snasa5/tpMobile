// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/logs/index.tsx
// Description: Admin — System Logs (Audit Trail)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { LogsService } from "../../../lib/services/logs";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";

export default function AdminLogsList() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadLogs() {
    try {
      const data = await LogsService.getAllAdmin();
      setLogs(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLogs();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load logs" />;

  return (
    <View style={styles.container}>
      <Header title="System Logs" subtitle="Audit trail & activity history" />

      <FlatList
        data={logs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.action}>{item.action}</Text>
            <Text style={styles.meta}>
              {item.entityType} — {item.entityId}
            </Text>
            <Text style={styles.meta}>By: {item.actorName}</Text>
            <Text style={styles.time}>{item.timestamp}</Text>

            <Button
              title="View Details"
              onPress={() => router.push(`/admin/logs/${item.id}`)}
              style={{ marginTop: 10 }}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    marginBottom: 16
  },
  action: { fontSize: 18, fontWeight: "600" },
  meta: { marginTop: 4, color: "#666" },
  time: { marginTop: 4, color: "#333", fontWeight: "500" }
});
