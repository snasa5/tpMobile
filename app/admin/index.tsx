// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/index.tsx
// Description: Admin Dashboard — Analytics + Quick Actions
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Header from "../components/ui/Header";
import Button from "../components/ui/Button";
import GlobalLoader from "../components/ui/GlobalLoader";
import GlobalError from "../components/ui/GlobalError";
import { router } from "expo-router";
import { DashboardService } from "../../lib/services/dashboard";
import { useToast } from "../components/ui/useToast";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadStats() {
    try {
      const data = await DashboardService.getAdminStats();
      setStats(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  async function syncStandings() {
    try {
      setLoading(true);
      await DashboardService.syncStandings();
      showSuccess("Standings synced successfully");
      await loadStats();
    } catch {
      showError("Sync failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load dashboard" />;

  return (
    <ScrollView style={styles.container}>
      <Header title="Admin Dashboard" subtitle="System overview & quick actions" />

      {/* Analytics Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Analytics Overview</Text>

        <View style={styles.card}>
          <Text style={styles.metric}>Matches: {stats.matches}</Text>
          <Text style={styles.metric}>Leagues: {stats.leagues}</Text>
          <Text style={styles.metric}>Teams: {stats.teams}</Text>
          <Text style={styles.metric}>Users: {stats.users}</Text>
          <Text style={styles.metric}>Standings: {stats.standings}</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <Button
          title="Create Match"
          onPress={() => router.push("/admin/matches/create")}
          style={styles.actionButton}
        />

        <Button
          title="Create League"
          onPress={() => router.push("/admin/leagues/create")}
          style={styles.actionButton}
        />

        <Button
          title="Create Team"
          onPress={() => router.push("/admin/teams/create")}
          style={styles.actionButton}
        />

        <Button
          title="Sync Standings"
          onPress={syncStandings}
          style={styles.actionButton}
        />
      </View>

      {/* Navigation Shortcuts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Manage Sections</Text>

        <Button
          title="Manage Matches"
          onPress={() => router.push("/admin/matches")}
          style={styles.actionButton}
        />

        <Button
          title="Manage Leagues"
          onPress={() => router.push("/admin/leagues")}
          style={styles.actionButton}
        />

        <Button
          title="Manage Teams"
          onPress={() => router.push("/admin/teams")}
          style={styles.actionButton}
        />

        <Button
          title="Manage Standings"
          onPress={() => router.push("/admin/standings")}
          style={styles.actionButton}
        />

        <Button
          title="Manage Users"
          onPress={() => router.push("/admin/users")}
          style={styles.actionButton}
        />

        <Button
          title="Ingestion Tools"
          onPress={() => router.push("/admin/ingestion")}
          style={styles.actionButton}
        />
      </View>

      <ToastContainer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  section: { marginTop: 30 },
  sectionTitle: { fontSize: 20, fontWeight: "600", marginBottom: 10 },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10
  },
  metric: {
    fontSize: 16,
    marginBottom: 6,
    fontWeight: "500"
  },
  actionButton: {
    marginTop: 12
  }
});
