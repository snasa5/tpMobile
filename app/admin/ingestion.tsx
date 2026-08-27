// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/ingestion.tsx
// Description: Admin — Ingestion Dashboard (data import tools)
// ---------------------------------------------------------

import { View, StyleSheet } from "react-native";
import Header from "../components/ui/Header";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/useToast";
import { IngestionService } from "../../lib/services/ingestion";
import GlobalLoader from "../components/ui/GlobalLoader";
import { useState } from "react";

export default function AdminIngestionDashboard() {
  const { showSuccess, showError, ToastContainer } = useToast();
  const [loading, setLoading] = useState(false);

  async function runJob(jobName: string, jobFn: () => Promise<any>) {
    try {
      setLoading(true);
      await jobFn();
      showSuccess(`${jobName} completed successfully`);
    } catch {
      showError(`${jobName} failed`);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;

  return (
    <View style={styles.container}>
      <Header
        title="Ingestion Tools"
        subtitle="Admin data import & sync utilities"
      />

      <Button
        title="Import Leagues"
        onPress={() =>
          runJob("League Import", () => IngestionService.importLeagues())
        }
        style={{ marginTop: 20 }}
      />

      <Button
        title="Import Teams"
        onPress={() =>
          runJob("Team Import", () => IngestionService.importTeams())
        }
        style={{ marginTop: 20 }}
      />

      <Button
        title="Import Matches"
        onPress={() =>
          runJob("Match Import", () => IngestionService.importMatches())
        }
        style={{ marginTop: 20 }}
      />

      <Button
        title="Sync Standings"
        onPress={() =>
          runJob("Standings Sync", () => IngestionService.syncStandings())
        }
        style={{ marginTop: 20 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  }
});
