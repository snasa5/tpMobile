// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/matches/create.tsx
// Description: Admin — Create Match Screen
// ---------------------------------------------------------

import { useState } from "react";
import { View, TextInput, StyleSheet, Alert } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { MatchesService } from "../../../lib/services/matches";
import GlobalLoader from "../../components/ui/GlobalLoader";
import { useToast } from "../../components/ui/useToast";

export default function AdminCreateMatch() {
  const [homeTeam, setHomeTeam] = useState("");
  const [awayTeam, setAwayTeam] = useState("");
  const [kickoffTime, setKickoffTime] = useState("");
  const [league, setLeague] = useState("");
  const [loading, setLoading] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function handleCreate() {
    if (!homeTeam || !awayTeam || !kickoffTime || !league) {
      showError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await MatchesService.create({
        homeTeam,
        awayTeam,
        kickoffTime,
        league
      });

      showSuccess("Match created successfully");
      router.replace("/admin/matches");
    } catch (err) {
      showError("Unable to create match");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;

  return (
    <View style={styles.container}>
      <Header title="Create Match" subtitle="Admin control panel" />

      <TextInput
        style={styles.input}
        placeholder="Home Team"
        value={homeTeam}
        onChangeText={setHomeTeam}
      />

      <TextInput
        style={styles.input}
        placeholder="Away Team"
        value={awayTeam}
        onChangeText={setAwayTeam}
      />

      <TextInput
        style={styles.input}
        placeholder="Kickoff Time (YYYY-MM-DD HH:mm)"
        value={kickoffTime}
        onChangeText={setKickoffTime}
      />

      <TextInput
        style={styles.input}
        placeholder="League"
        value={league}
        onChangeText={setLeague}
      />

      <Button
        title="Create Match"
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
