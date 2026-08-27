// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/standings/index.tsx
// Description: Admin — Manage Standings (CRUD + Sync)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { StandingsService } from "../../../lib/services/standings";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import ConfirmModal from "../../components/ui/ConfirmModal";
import { useToast } from "../../components/ui/useToast";

export default function AdminStandingsList() {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadStandings() {
    try {
      const data = await StandingsService.getAllAdmin();
      setStandings(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStandings();
  }, []);

  async function confirmDelete() {
    if (!deleteId) return;

    try {
      await StandingsService.delete(deleteId);
      setStandings(standings.filter((s) => s.id !== deleteId));
      showSuccess("Standing removed");
    } catch {
      showError("Unable to delete standing");
    } finally {
      setDeleteId(null);
    }
  }

  async function syncStandings() {
    try {
      setLoading(true);
      await StandingsService.sync();
      await loadStandings();
      showSuccess("Standings synced successfully");
    } catch {
      showError("Sync failed");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load standings" />;

  return (
    <View style={styles.container}>
      <Header title="Manage Standings" subtitle="Admin control panel" />

      <Button
        title="Sync Standings"
        onPress={syncStandings}
        style={{ marginVertical: 20 }}
      />

      <FlatList
        data={standings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.teamName}</Text>
            <Text style={styles.sub}>Points: {item.points}</Text>
            <Text style={styles.sub}>
              W: {item.wins} | D: {item.draws} | L: {item.losses}
            </Text>

            <View style={styles.row}>
              <Button
                title="Edit"
                onPress={() => router.push(`/admin/standings/${item.id}`)}
                style={{ flex: 1, marginRight: 10 }}
              />
              <Button
                title="Delete"
                onPress={() => setDeleteId(item.id)}
                style={{ flex: 1, backgroundColor: "#FF3B30" }}
              />
            </View>
          </View>
        )}
      />

      <ConfirmModal
        visible={!!deleteId}
        title="Delete Standing"
        message="Are you sure you want to delete this standing entry?"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />

      <ToastContainer />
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
  title: { fontSize: 18, fontWeight: "600" },
  sub: { marginTop: 4, color: "#666" },
  row: { flexDirection: "row", marginTop: 12 }
});
