// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/teams/[id].tsx
// Description: Admin — Edit Team Screen
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { TeamsService } from "../../../lib/services/teams";
import { useToast } from "../../components/ui/useToast";

export default function AdminEditTeam() {
  const { id } = useLocalSearchParams();

  const [team, setTeam] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadTeam() {
    try {
      const data = await TeamsService.getByIdAdmin(id as string);
      setTeam(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTeam();
  }, []);

  async function handleSave() {
    try {
      setSaving(true);

      await TeamsService.update(id as string, {
        name: team.name,
        leagueId: team.leagueId,
        logoUrl: team.logoUrl || null
      });

      showSuccess("Team updated successfully");
      router.replace("/admin/teams");
    } catch {
      showError("Unable to update team");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load team" />;
  if (!team) return <GlobalError message="Team not found" />;

  return (
    <View style={styles.container}>
      <Header title="Edit Team" subtitle="Admin control panel" />

      <TextInput
        style={styles.input}
        placeholder="Team Name"
        value={team.name}
        onChangeText={(v) => setTeam({ ...team, name: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="League ID"
        value={team.leagueId}
        onChangeText={(v) => setTeam({ ...team, leagueId: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Logo URL (optional)"
        value={team.logoUrl || ""}
        onChangeText={(v) => setTeam({ ...team, logoUrl: v })}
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
