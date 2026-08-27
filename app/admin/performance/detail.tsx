// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/performance/detail.tsx
// Description: Admin — Performance Detail (API Logs, Latency Graphs, Error Explorer)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { PerformanceService } from "../../../lib/services/performance";
import { router } from "expo-router";

export default function AdminPerformanceDetail() {
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadDetails() {
    try {
      const data = await PerformanceService.getAdminPerformanceDetail();
      setDetails(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDetails();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load performance details" />;

  return (
    <ScrollView style={styles.container}>
      <Header
        title="Performance Details"
        subtitle="API latency, errors, and endpoint diagnostics"
      />

      {/* Latency Graph */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>API Latency (Last 24 Hours)</Text>
        <View style={styles.graphPlaceholder}>
          <Text style={styles.graphText}>[Latency Graph Placeholder]</Text>
        </View>
      </View>

      {/* Error Explorer */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent API Errors</Text>

        {details.errors.length === 0 ? (
          <Text style={styles.empty}>No recent errors</Text>
        ) : (
          details.errors.map((err: any) => (
            <View key={err.id} style={styles.card}>
              <Text style={styles.label}>Endpoint</Text>
              <Text style={styles.value}>{err.endpoint}</Text>

              <Text style={styles.label}>Status</Text>
              <Text style={styles.value}>{err.status}</Text>

              <Text style={styles.label}>Message</Text>
              <Text style={styles.value}>{err.message}</Text>

              <Text style={styles.label}>Timestamp</Text>
              <Text style={styles.value}>{err.timestamp}</Text>
            </View>
          ))
        )}
      </View>

      {/* Slow Endpoints */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Slowest Endpoints</Text>

        {details.slowEndpoints.map((ep: any) => (
          <View key={ep.endpoint} style={styles.card}>
            <Text style={styles.label}>Endpoint</Text>
            <Text style={styles.value}>{ep.endpoint}</Text>

            <Text style={styles.label}>Avg Duration</Text>
            <Text style={styles.value}>{ep.avgDuration} ms</Text>

            <Text style={styles.label}>Calls</Text>
            <Text style={styles.value}>{ep.calls}</Text>
          </View>
        ))}
      </View>

      {/* API Call History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent API Calls</Text>

        {details.calls.map((call: any) => (
          <View key={call.id} style={styles.card}>
            <Text style={styles.label}>Method</Text>
            <Text style={styles.value}>{call.method}</Text>

            <Text style={styles.label}>URL</Text>
            <Text style={styles.value}>{call.url}</Text>

            <Text style={styles.label}>Duration</Text>
            <Text style={styles.value}>{call.duration} ms</Text>

            <Text style={styles.label}>Status</Text>
            <Text style={styles.value}>{call.status}</Text>

            <Text style={styles.label}>Timestamp</Text>
            <Text style={styles.value}>{call.timestamp}</Text>
          </View>
        ))}
      </View>

      <Button
        title="Back to System Health"
        onPress={() => router.replace("/admin/performance")}
        style={{ marginTop: 30 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  section: { marginTop: 30 },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 10 },
  graphPlaceholder: {
    height: 200,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  graphText: { color: "#666" },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16
  },
  label: { marginTop: 10, fontSize: 15, fontWeight: "600" },
  value: { marginTop: 4, fontSize: 15, color: "#333" },
  empty: { color: "#666", marginTop: 10 }
});
