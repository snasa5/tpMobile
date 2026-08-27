// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/logs/[id].tsx
// Description: Admin — Log Detail (Full JSON Metadata Viewer)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { LogsService } from "../../../lib/services/logs";

export default function AdminLogDetail() {
  const { id } = useLocalSearchParams();

  const [log, setLog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadLog() {
    try {
      const data = await LogsService.getByIdAdmin(id as string);
      setLog(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLog();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load log entry" />;
  if (!log) return <GlobalError message="Log entry not found" />;

  return (
    <ScrollView style={styles.container}>
      <Header title="Log Details" subtitle="Audit trail entry" />

      <View style={styles.card}>
        <Text style={styles.label}>Action</Text>
        <Text style={styles.value}>{log.action}</Text>

        <Text style={styles.label}>Actor</Text>
        <Text style={styles.value}>{log.actorName}</Text>

        <Text style={styles.label}>Entity</Text>
        <Text style={styles.value}>
          {log.entityType} — {log.entityId}
        </Text>

        <Text style={styles.label}>Timestamp</Text>
        <Text style={styles.value}>{log.timestamp}</Text>

        <Text style={styles.label}>Metadata</Text>
        <View style={styles.jsonBox}>
          <Text style={styles.jsonText}>
            {JSON.stringify(log.metadata, null, 2)}
          </Text>
        </View>
      </View>

      <Button
        title="Back to Logs"
        onPress={() => router.replace("/admin/logs")}
        style={{ marginTop: 20 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10
  },
  label: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "600"
  },
  value: {
    marginTop: 4,
    fontSize: 15,
    color: "#333"
  },
  jsonBox: {
    marginTop: 10,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd"
  },
  jsonText: {
    fontFamily: "Courier",
    fontSize: 14,
    color: "#444"
  }
});
