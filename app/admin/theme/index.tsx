// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/theme/index.tsx
// Description: Admin — Theme Settings (Dark Mode + Branding)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Switch, TextInput } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { ThemeService } from "../../../lib/services/theme";
import { useToast } from "../../components/ui/useToast";
import * as ImagePicker from "expo-image-picker";

export default function AdminThemeSettings() {
  const [theme, setTheme] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logo, setLogo] = useState<any>(null);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadTheme() {
    try {
      const data = await ThemeService.getAdminTheme();
      setTheme(data);
    } catch {
      showError("Unable to load theme settings");
    } finally {
      setLoading(false);
    }
  }

  async function pickLogo() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9
    });

    if (!result.canceled) {
      setLogo(result.assets[0]);
    }
  }

  async function saveTheme() {
    try {
      setSaving(true);

      await ThemeService.updateAdminTheme({
        ...theme,
        logo: logo || null
      });

      showSuccess("Theme updated");
    } catch {
      showError("Unable to update theme");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    loadTheme();
  }, []);

  if (loading) return <GlobalLoader />;
  if (!theme) return <GlobalError message="Unable to load theme settings" />;

  return (
    <View style={styles.container}>
      <Header title="Theme Settings" subtitle="Appearance & branding" />

      {/* Theme Mode */}
      <Text style={styles.label}>Dark Mode</Text>
      <Switch
        value={theme.darkMode}
        onValueChange={(v) => setTheme({ ...theme, darkMode: v })}
      />

      {/* Primary Color */}
      <Text style={styles.label}>Primary Color</Text>
      <TextInput
        style={styles.input}
        value={theme.primaryColor}
        onChangeText={(v) => setTheme({ ...theme, primaryColor: v })}
      />

      {/* Accent Color */}
      <Text style={styles.label}>Accent Color</Text>
      <TextInput
        style={styles.input}
        value={theme.accentColor}
        onChangeText={(v) => setTheme({ ...theme, accentColor: v })}
      />

      {/* Logo Upload */}
      <Button
        title={logo ? "Logo Selected" : "Upload Logo"}
        onPress={pickLogo}
        style={{ marginTop: 20 }}
      />

      <Button
        title={saving ? "Saving..." : "Save Theme"}
        onPress={saveTheme}
        style={{ marginTop: 20 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { marginTop: 20, fontSize: 16, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    fontSize: 16
  }
});
