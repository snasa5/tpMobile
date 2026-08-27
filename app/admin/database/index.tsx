// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/database/index.tsx
// Description: Admin — Database Inspector (Table List)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { DatabaseService } from "../../../lib/services/database";

export default function AdminDatabaseInspector() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadTables() {
    try {
      const data = await DatabaseService.getTablesAdmin();
      setTables(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTables();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load database tables" />;

  return (
    <View style={styles.container}>
      <Header title="Database Inspector" subtitle="View tables & schema" />

      <Button
        title="Run Query"
        onPress={() => router.push("/admin/database/query")}
        style={{ marginVertical: 20 }}
      />

      <FlatList
        data={tables}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.tableName}>{item}</Text>

            <Button
              title="View Rows"
              onPress={() => router.push(`/admin/database/table/${item}`)}
              style={{ marginTop: 10 }}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    marginBottom: 16
  },
  tableName: { fontSize: 18, fontWeight: "600" }
});
