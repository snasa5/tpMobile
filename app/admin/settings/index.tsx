// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/settings/index.tsx
// Description: Admin — System Settings Panel
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Switch, TextInput } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { SettingsService } from "../../../lib/services/settings";
import { useToast } from "../../components/ui/useToast";

export default function AdminSettingsPanel() {
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadSettings() {
    try {
      const data = await SettingsService.getAdminSettings();
      setSettings(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  async function saveSettings() {
    try {
      setSaving(true);
      await SettingsService.updateAdminSettings(settings);
      showSuccess("Settings updated successfully");
    } catch {
      showError("Unable to update settings");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    loadSettings();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load settings" />;

  return (
    <View style={styles.container}>
      <Header title="System Settings" subtitle="Admin configuration panel" />

      {/* Maintenance Mode */}
      <View style={styles.row}>
        <Text style={styles.label}>Maintenance Mode</Text>
        <Switch
          value={settings.maintenanceMode}
          onValueChange={(v) => setSettings({ ...settings, maintenanceMode: v })}
        />
      </View>

      {/* Default League */}
      <Text style={styles.label}>Default League ID</Text>
      <TextInput
        style={styles.input}
        value={String(settings.defaultLeagueId || "")}
        onChangeText={(v) =>
          setSettings({ ...settings, defaultLeagueId: v })
        }
      />

      {/* Default Timezone */}
      <Text style={styles.label}>Default Timezone</Text>
      <TextInput
        style={styles.input}
        value={settings.defaultTimezone}
        onChangeText={(v) =>
          setSettings({ ...settings, defaultTimezone: v })
        }
      />

      {/* API Rate Limit */}
      <Text style={styles.label}>API Rate Limit (requests/min)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={String(settings.apiRateLimit)}
        onChangeText={(v) =>
          setSettings({ ...settings, apiRateLimit: Number(v) })
        }
      />

      {/* Feature Flags */}
      <Text style={styles.label}>Feature Flags</Text>

      <View style={styles.row}>
        <Text style={styles.flagLabel}>New UI</Text>
        <Switch
          value={settings.features.newUI}
          onValueChange={(v) =>
            setSettings({
              ...settings,
              features: { ...settings.features, newUI: v }
            })
          }
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.flagLabel}>Beta Mode</Text>
        <Switch
          value={settings.features.betaMode}
          onValueChange={(v) =>
            setSettings({
              ...settings,
              features: { ...settings.features, betaMode: v }
            })
          }
        />
      </View>

      <Button
        title={saving ? "Saving..." : "Save Settings"}
        onPress={saveSettings}
        style={{ marginTop: 30 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20
  },
  label: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "600"
  },
  flagLabel: {
    fontSize: 16,
    fontWeight: "500"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    fontSize: 16
  }
});
