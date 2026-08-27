// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/leagues/index.tsx
// Description: Admin — Manage Leagues (CRUD list screen)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { LeaguesService } from "../../../lib/services/leagues";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import ConfirmModal from "../../components/ui/ConfirmModal";

export default function AdminLeaguesList() {
  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function loadLeagues() {
    try {
      const data = await LeaguesService.getAllAdmin();
      setLeagues(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeagues();
  }, []);

  async function confirmDelete() {
    if (!deleteId) return;

    try {
      await LeaguesService.delete(deleteId);
      setLeagues(leagues.filter((l) => l.id !== deleteId));
    } catch {
      // Optional: toast or error modal
    } finally {
      setDeleteId(null);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load leagues" />;

  return (
    <View style={styles.container}>
      <Header title="Manage Leagues" subtitle="Admin control panel" />

      <Button
        title="Create New League"
        onPress={() => router.push("/admin/leagues/create")}
        style={{ marginVertical: 20 }}
      />

      <FlatList
        data={leagues}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.sub}>{item.country}</Text>

            <View style={styles.row}>
              <Button
                title="Edit"
                onPress={() => router.push(`/admin/leagues/${item.id}`)}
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
        title="Delete League"
        message="Are you sure you want to delete this league? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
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
  title: { fontSize: 18, fontWeight: "600" },
  sub: { marginTop: 4, color: "#666" },
  row: { flexDirection: "row", marginTop: 12 }
});
