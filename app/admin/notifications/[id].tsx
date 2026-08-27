// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/notifications/[id].tsx
// Description: Admin — Notification Detail Viewer
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { NotificationsService } from "../../../lib/services/notifications";

export default function AdminNotificationDetail() {
  const { id } = useLocalSearchParams();

  const [notification, setNotification] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadNotification() {
    try {
      const data = await NotificationsService.getByIdAdmin(id as string);
      setNotification(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotification();
  }, []);

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load notification" />;
  if (!notification) return <GlobalError message="Notification not found" />;

  return (
    <ScrollView style={styles.container}>
      <Header title="Notification Details" subtitle="Full delivery payload" />

      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <Text style={styles.value}>{notification.title}</Text>

        <Text style={styles.label}>Message</Text>
        <Text style={styles.value}>{notification.message}</Text>

        <Text style={styles.label}>Channel</Text>
        <Text style={styles.value}>{notification.channel}</Text>

        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>
          {notification.status === "sent" ? "Sent" : "Failed"}
        </Text>

        <Text style={styles.label}>Timestamp</Text>
        <Text style={styles.value}>{notification.timestamp}</Text>

        <Text style={styles.label}>Payload</Text>
        <View style={styles.jsonBox}>
          <Text style={styles.jsonText}>
            {JSON.stringify(notification.payload, null, 2)}
          </Text>
        </View>

        <Text style={styles.label}>Delivery Metadata</Text>
        <View style={styles.jsonBox}>
          <Text style={styles.jsonText}>
            {JSON.stringify(notification.deliveryMeta, null, 2)}
          </Text>
        </View>
      </View>

      <Button
        title="Back to Notifications"
        onPress={() => router.replace("/admin/notifications")}
        style={{ marginTop: 20 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 10
  },
  label: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "600"
  },
  value: {
    marginTop: 4,
    fontSize: 15,
    color: "#333"
  },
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
