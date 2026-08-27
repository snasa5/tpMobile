// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/leagues/create.tsx
// Description: Admin — Create League Screen
// ---------------------------------------------------------

import { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { LeaguesService } from "../../../lib/services/leagues";
import GlobalLoader from "../../components/ui/GlobalLoader";
import { useToast } from "../../components/ui/useToast";

export default function AdminCreateLeague() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function handleCreate() {
    if (!name || !country) {
      showError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await LeaguesService.create({
        name,
        country
      });

      showSuccess("League created successfully");
      router.replace("/admin/leagues");
    } catch (err) {
      showError("Unable to create league");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;

  return (
    <View style={styles.container}>
      <Header title="Create League" subtitle="Admin control panel" />

      <TextInput
        style={styles.input}
        placeholder="League Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Country"
        value={country}
        onChangeText={setCountry}
      />

      <Button
        title="Create League"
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
