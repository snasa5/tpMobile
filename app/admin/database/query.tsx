// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/database/query.tsx
// Description: Admin — Read-Only SQL Query Runner
// ---------------------------------------------------------

import { useState } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { useToast } from "../../components/ui/useToast";
import { DatabaseService } from "../../../lib/services/database";

export default function AdminQueryRunner() {
  const [query, setQuery] = useState("SELECT * FROM users LIMIT 10;");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function runQuery() {
    if (!query.toLowerCase().startsWith("select")) {
      showError("Only SELECT queries are allowed");
      return;
    }

    try {
      setLoading(true);
      const data = await DatabaseService.runQueryAdmin(query);
      setResult(data);
      showSuccess("Query executed");
    } catch {
      setError(true);
      showError("Query failed");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to execute query" />;

  return (
    <ScrollView style={styles.container}>
      <Header title="Query Runner" subtitle="Read-only SQL console" />

      <TextInput
        style={styles.input}
        multiline
        value={query}
        onChangeText={setQuery}
      />

      <Button
        title="Run Query"
        onPress={runQuery}
        style={{ marginTop: 20 }}
      />

      {result && (
        <View style={styles.card}>
          <Text style={styles.label}>Result</Text>
          <View style={styles.jsonBox}>
            <Text style={styles.jsonText}>
              {JSON.stringify(result, null, 2)}
            </Text>
          </View>
        </View>
      )}

      <ToastContainer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 120
  },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10,
    marginTop: 20
  },
  label: { fontSize: 16, fontWeight: "600" },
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
