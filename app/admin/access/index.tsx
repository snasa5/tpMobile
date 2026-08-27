// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/access/index.tsx
// Description: Admin — Access Control (Permissions per Module)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Switch } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { AccessService } from "../../../lib/services/access";
import { useToast } from "../../components/ui/useToast";

export default function AdminAccessControl() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadAdmins() {
    try {
      const data = await AccessService.getAdmins();
      setAdmins(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  async function savePermissions() {
    try {
      setSaving(true);
      await AccessService.updatePermissions(selected.id, selected.permissions);
      showSuccess("Permissions updated");
    } catch {
      showError("Unable to update permissions");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    loadAdmins();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load admins" />;

  return (
    <ScrollView style={styles.container}>
      <Header title="Access Control" subtitle="Manage admin permissions" />

      {/* Admin Selector */}
      <Text style={styles.label}>Select Admin</Text>
      {admins.map((a) => (
        <Button
          key={a.id}
          title={a.name}
          onPress={() => setSelected(a)}
          style={{ marginTop: 10 }}
        />
      ))}

      {!selected ? (
        <Text style={styles.placeholder}>Select an admin to edit permissions</Text>
      ) : (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Permissions for {selected.name}</Text>

          {Object.keys(selected.permissions).map((key) => (
            <View key={key} style={styles.row}>
              <Text style={styles.permLabel}>{key}</Text>
              <Switch
                value={selected.permissions[key]}
                onValueChange={(v) =>
                  setSelected({
                    ...selected,
                    permissions: { ...selected.permissions, [key]: v }
                  })
                }
              />
            </View>
          ))}

          <Button
            title={saving ? "Saving..." : "Save Permissions"}
            onPress={savePermissions}
            style={{ marginTop: 20 }}
          />
        </View>
      )}

      <ToastContainer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { marginTop: 20, fontSize: 16, fontWeight: "600" },
  placeholder: { marginTop: 20, color: "#666" },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10,
    marginTop: 20
  },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12
  },
  permLabel: { fontSize: 16 }
});
