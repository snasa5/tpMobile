// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/database/table/[name].tsx
// Description: Admin — Database Table Rows Viewer
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Header from "../../../components/ui/Header";
import GlobalLoader from "../../../components/ui/GlobalLoader";
import GlobalError from "../../../components/ui/GlobalError";
import { DatabaseService } from "../../../../lib/services/database";

export default function AdminDatabaseTable() {
  const { name } = useLocalSearchParams();

  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadRows() {
    try {
      const data = await DatabaseService.getTableRowsAdmin(name as string);
      setRows(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRows();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load table rows" />;

  return (
    <ScrollView style={styles.container}>
      <Header title={`Table: ${name}`} subtitle="Read-only data viewer" />

      {rows.length === 0 ? (
        <Text style={styles.empty}>No rows found</Text>
      ) : (
        rows.map((row, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.rowTitle}>Row {index + 1}</Text>
            <View style={styles.jsonBox}>
              <Text style={styles.jsonText}>
                {JSON.stringify(row, null, 2)}
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  empty: { marginTop: 20, color: "#666" },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16
  },
  rowTitle: { fontSize: 16, fontWeight: "600" },
  jsonBox: {
    marginTop: 10,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd"
  },
  jsonText: {
    fontFamily: "Courier",
    fontSize: 14,
    color: "#444"
  }
});
