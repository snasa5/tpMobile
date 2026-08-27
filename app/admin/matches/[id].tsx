// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/matches/[id].tsx
// Description: Admin — Edit Match Screen
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { MatchesService } from "../../../lib/services/matches";
import { useToast } from "../../components/ui/useToast";

export default function AdminEditMatch() {
  const { id } = useLocalSearchParams();

  const [match, setMatch] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadMatch() {
    try {
      const data = await MatchesService.getByIdAdmin(id as string);
      setMatch(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMatch();
  }, []);

  async function handleSave() {
    try {
      setSaving(true);

      await MatchesService.update(id as string, {
        homeTeam: match.homeTeam,
        awayTeam: match.awayTeam,
        kickoffTime: match.kickoffTime,
        league: match.league
      });

      showSuccess("Match updated successfully");
      router.replace("/admin/matches");
    } catch {
      showError("Unable to update match");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load match" />;
  if (!match) return <GlobalError message="Match not found" />;

  return (
    <View style={styles.container}>
      <Header title="Edit Match" subtitle="Admin control panel" />

      <TextInput
        style={styles.input}
        placeholder="Home Team"
        value={match.homeTeam}
        onChangeText={(v) => setMatch({ ...match, homeTeam: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Away Team"
        value={match.awayTeam}
        onChangeText={(v) => setMatch({ ...match, awayTeam: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Kickoff Time (YYYY-MM-DD HH:mm)"
        value={match.kickoffTime}
        onChangeText={(v) => setMatch({ ...match, kickoffTime: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="League"
        value={match.league}
        onChangeText={(v) => setMatch({ ...match, league: v })}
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
