// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/standings/[id].tsx
// Description: Admin — Edit Standing Screen
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { StandingsService } from "../../../lib/services/standings";
import { useToast } from "../../components/ui/useToast";

export default function AdminEditStanding() {
  const { id } = useLocalSearchParams();

  const [standing, setStanding] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadStanding() {
    try {
      const data = await StandingsService.getByIdAdmin(id as string);
      setStanding(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStanding();
  }, []);

  async function handleSave() {
    try {
      setSaving(true);

      await StandingsService.update(id as string, {
        points: Number(standing.points),
        wins: Number(standing.wins),
        draws: Number(standing.draws),
        losses: Number(standing.losses)
      });

      showSuccess("Standing updated successfully");
      router.replace("/admin/standings");
    } catch {
      showError("Unable to update standing");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load standing" />;
  if (!standing) return <GlobalError message="Standing not found" />;

  return (
    <View style={styles.container}>
      <Header title="Edit Standing" subtitle="Admin control panel" />

      <TextInput
        style={styles.input}
        placeholder="Points"
        value={String(standing.points)}
        keyboardType="numeric"
        onChangeText={(v) => setStanding({ ...standing, points: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Wins"
        value={String(standing.wins)}
        keyboardType="numeric"
        onChangeText={(v) => setStanding({ ...standing, wins: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Draws"
        value={String(standing.draws)}
        keyboardType="numeric"
        onChangeText={(v) => setStanding({ ...standing, draws: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Losses"
        value={String(standing.losses)}
        keyboardType="numeric"
        onChangeText={(v) => setStanding({ ...standing, losses: v })}
      />

      <Button
        title={saving ? "Saving..." : "Save Changes"}
        onPress={handleSave}
        style={{ marginTop: 20 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    fontSize: 16
  }
});
