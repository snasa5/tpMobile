// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/teams/index.tsx
// Description: Admin — Manage Teams (CRUD list screen)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { TeamsService } from "../../../lib/services/teams";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import ConfirmModal from "../../components/ui/ConfirmModal";

export default function AdminTeamsList() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function loadTeams() {
    try {
      const data = await TeamsService.getAllAdmin();
      setTeams(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTeams();
  }, []);

  async function confirmDelete() {
    if (!deleteId) return;

    try {
      await TeamsService.delete(deleteId);
      setTeams(teams.filter((t) => t.id !== deleteId));
    } catch {
      // Optional: toast or error modal
    } finally {
      setDeleteId(null);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load teams" />;

  return (
    <View style={styles.container}>
      <Header title="Manage Teams" subtitle="Admin control panel" />

      <Button
        title="Create New Team"
        onPress={() => router.push("/admin/teams/create")}
        style={{ marginVertical: 20 }}
      />

      <FlatList
        data={teams}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.sub}>{item.leagueName}</Text>

            <View style={styles.row}>
              <Button
                title="Edit"
                onPress={() => router.push(`/admin/teams/${item.id}`)}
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
        title="Delete Team"
        message="Are you sure you want to delete this team? This action cannot be undone."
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
