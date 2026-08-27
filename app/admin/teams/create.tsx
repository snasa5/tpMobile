// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/teams/create.tsx
// Description: Admin — Create Team Screen
// ---------------------------------------------------------

import { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { TeamsService } from "../../../lib/services/teams";
import GlobalLoader from "../../components/ui/GlobalLoader";
import { useToast } from "../../components/ui/useToast";

export default function AdminCreateTeam() {
  const [name, setName] = useState("");
  const [leagueId, setLeagueId] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function handleCreate() {
    if (!name || !leagueId) {
      showError("Team name and league are required");
      return;
    }

    try {
      setLoading(true);

      await TeamsService.create({
        name,
        leagueId,
        logoUrl: logoUrl || null
      });

      showSuccess("Team created successfully");
      router.replace("/admin/teams");
    } catch (err) {
      showError("Unable to create team");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;

  return (
    <View style={styles.container}>
      <Header title="Create Team" subtitle="Admin control panel" />

      <TextInput
        style={styles.input}
        placeholder="Team Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="League ID"
        value={leagueId}
        onChangeText={setLeagueId}
      />

      <TextInput
        style={styles.input}
        placeholder="Logo URL (optional)"
        value={logoUrl}
        onChangeText={setLogoUrl}
      />

      <Button
        title="Create Team"
        onPress={handleCreate}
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
