// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/notifications/index.tsx
// Description: Admin — Notifications History
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { router } from "expo-router";
import { NotificationsService } from "../../../lib/services/notifications";

export default function AdminNotificationsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function load() {
    try {
      const data = await NotificationsService.getAllAdmin();
      setItems(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load notifications" />;

  return (
    <View style={styles.container}>
      <Header title="Notifications Center" subtitle="History of sent alerts" />

      <Button
        title="Send Notification"
        onPress={() => router.push("/admin/notifications/send")}
        style={{ marginVertical: 20 }}
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.sub}>{item.channel}</Text>
            <Text style={styles.sub}>{item.timestamp}</Text>
            <Text style={styles.status}>
              Status: {item.status === "sent" ? "Sent" : "Failed"}
            </Text>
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
  title: { fontSize: 18, fontWeight: "600" },
  sub: { marginTop: 4, color: "#666" },
  status: { marginTop: 4, fontWeight: "500" }
});
