// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/export/index.tsx
// Description: Admin — Export Tools (CSV / JSON)
// ---------------------------------------------------------

import { useState } from "react";
import { View, Text, StyleSheet, Picker } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import { useToast } from "../../components/ui/useToast";
import { ExportService } from "../../../lib/services/export";

export default function AdminExportTools() {
  const [type, setType] = useState("matches");
  const [format, setFormat] = useState("csv");
  const [loading, setLoading] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function exportData() {
    try {
      setLoading(true);

      await ExportService.exportAdmin({
        type,
        format
      });

      showSuccess("Export started — check your downloads");
    } catch {
      showError("Export failed");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;

  return (
    <View style={styles.container}>
      <Header title="Export Data" subtitle="CSV / JSON export tools" />

      <Text style={styles.label}>Select Data Type</Text>
      <Picker
        selectedValue={type}
        onValueChange={(v) => setType(v)}
        style={styles.picker}
      >
        <Picker.Item label="Matches" value="matches" />
        <Picker.Item label="Leagues" value="leagues" />
        <Picker.Item label="Teams" value="teams" />
        <Picker.Item label="Standings" value="standings" />
        <Picker.Item label="Users" value="users" />
        <Picker.Item label="Logs" value="logs" />
        <Picker.Item label="Media" value="media" />
        <Picker.Item label="Performance Metrics" value="performance" />
        <Picker.Item label="Database Tables" value="database" />
      </Picker>

      <Text style={styles.label}>Select Format</Text>
      <Picker
        selectedValue={format}
        onValueChange={(v) => setFormat(v)}
        style={styles.picker}
      >
        <Picker.Item label="CSV" value="csv" />
        <Picker.Item label="JSON" value="json" />
      </Picker>

      <Button
        title="Export"
        onPress={exportData}
        style={{ marginTop: 20 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { marginTop: 20, fontSize: 16, fontWeight: "600" },
  picker: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8
  }
});
