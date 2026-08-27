// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/analytics/heatmap.tsx
// Description: Admin — Activity Heatmap (Analytics Visualization)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Header from "../../components/ui/Header";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { AnalyticsService } from "../../../lib/services/analytics";

export default function AdminActivityHeatmap() {
  const [heatmap, setHeatmap] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadHeatmap() {
    try {
      const data = await AnalyticsService.getActivityHeatmap();
      setHeatmap(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHeatmap();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load activity heatmap" />;

  return (
    <ScrollView style={styles.container}>
      <Header
        title="Activity Heatmap"
        subtitle="User & system activity across time"
      />

      <Text style={styles.sectionTitle}>Heatmap (Hours × Days)</Text>

      <View style={styles.grid}>
        {heatmap.days.map((day: string, dayIndex: number) => (
          <View key={day} style={styles.row}>
            <Text style={styles.dayLabel}>{day}</Text>

            {heatmap.hours.map((hour: number, hourIndex: number) => {
              const intensity = heatmap.values[dayIndex][hourIndex];
              const bg = `rgba(0, 122, 255, ${intensity})`;

              return (
                <View key={hour} style={[styles.cell, { backgroundColor: bg }]}>
                  <Text style={styles.cellText}>{hour}</Text>
                </View>
              );
            })}
          </View>
        ))}
      </View>

      <Text style={styles.legend}>Darker = more activity</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 20 },
  grid: { marginTop: 10 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  dayLabel: { width: 80, fontWeight: "600" },
  cell: {
    width: 32,
    height: 32,
    marginRight: 4,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center"
  },
  cellText: { fontSize: 10, color: "#fff" },
  legend: { marginTop: 20, color: "#666" }
});
