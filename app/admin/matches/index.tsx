// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/matches/index.tsx
// Description: Admin — Manage Matches (CRUD list screen)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { MatchesService } from "../../../lib/services/matches";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import ConfirmModal from "../../components/ui/ConfirmModal";

export default function AdminMatchesList() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function loadMatches() {
    try {
      const data = await MatchesService.getAllAdmin();
      setMatches(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMatches();
  }, []);

  async function confirmDelete() {
    if (!deleteId) return;

    try {
      await MatchesService.delete(deleteId);
      setMatches(matches.filter((m) => m.id !== deleteId));
    } catch {
      // Optional: toast or error modal
    } finally {
      setDeleteId(null);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load matches" />;

  return (
    <View style={styles.container}>
      <Header title="Manage Matches" subtitle="Admin control panel" />

      <Button
        title="Create New Match"
        onPress={() => router.push("/admin/matches/create")}
        style={{ marginVertical: 20 }}
      />

      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>
              {item.homeTeam} vs {item.awayTeam}
            </Text>
            <Text style={styles.sub}>{item.kickoffTime}</Text>

            <View style={styles.row}>
              <Button
                title="Edit"
                onPress={() => router.push(`/admin/matches/${item.id}`)}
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
        title="Delete Match"
        message="Are you sure you want to delete this match? This action cannot be undone."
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
