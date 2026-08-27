// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/leagues/[id].tsx
// Description: Admin — Edit League Screen
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { LeaguesService } from "../../../lib/services/leagues";
import { useToast } from "../../components/ui/useToast";

export default function AdminEditLeague() {
  const { id } = useLocalSearchParams();

  const [league, setLeague] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadLeague() {
    try {
      const data = await LeaguesService.getByIdAdmin(id as string);
      setLeague(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeague();
  }, []);

  async function handleSave() {
    try {
      setSaving(true);

      await LeaguesService.update(id as string, {
        name: league.name,
        country: league.country
      });

      showSuccess("League updated successfully");
      router.replace("/admin/leagues");
    } catch {
      showError("Unable to update league");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load league" />;
  if (!league) return <GlobalError message="League not found" />;

  return (
    <View style={styles.container}>
      <Header title="Edit League" subtitle="Admin control panel" />

      <TextInput
        style={styles.input}
        placeholder="League Name"
        value={league.name}
        onChangeText={(v) => setLeague({ ...league, name: v })}
      />

      <TextInput
        style={styles.input}
        placeholder="Country"
        value={league.country}
        onChangeText={(v) => setLeague({ ...league, country: v })}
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
