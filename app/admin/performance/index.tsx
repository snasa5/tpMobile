// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/performance/index.tsx
// Description: Admin — Performance Monitor (Server Health + Metrics)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Header from "../../components/ui/Header";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { PerformanceService } from "../../../lib/services/performance";

export default function AdminPerformanceMonitor() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadMetrics() {
    try {
      const data = await PerformanceService.getAdminMetrics();
      setMetrics(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMetrics();
    const interval = setInterval(loadMetrics, 5000); // auto-refresh every 5s
    return () => clearInterval(interval);
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load performance metrics" />;

  return (
    <ScrollView style={styles.container}>
      <Header title="System Health" subtitle="Real-time server performance" />

      <View style={styles.card}>
        <Text style={styles.label}>CPU Usage</Text>
        <Text style={styles.value}>{metrics.cpu}%</Text>

        <Text style={styles.label}>Memory Usage</Text>
        <Text style={styles.value}>{metrics.memory}%</Text>

        <Text style={styles.label}>Disk Usage</Text>
        <Text style={styles.value}>{metrics.disk}%</Text>

        <Text style={styles.label}>API Latency</Text>
        <Text style={styles.value}>{metrics.apiLatency} ms</Text>

        <Text style={styles.label}>Error Rate</Text>
        <Text style={styles.value}>{metrics.errorRate}%</Text>

        <Text style={styles.label}>Uptime</Text>
        <Text style={styles.value}>{metrics.uptime}</Text>

        <Text style={styles.label}>Active Users</Text>
        <Text style={styles.value}>{metrics.activeUsers}</Text>

        <Text style={styles.label}>Queue Backlog</Text>
        <Text style={styles.value}>{metrics.queueBacklog}</Text>
      </View>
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
  }
});
