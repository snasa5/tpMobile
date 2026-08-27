// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/notifications/send.tsx
// Description: Admin — Send Notification
// ---------------------------------------------------------

import { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import { useToast } from "../../components/ui/useToast";
import { NotificationsService } from "../../../lib/services/notifications";
import { router } from "expo-router";

export default function AdminSendNotification() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState("push");
  const [loading, setLoading] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function send() {
    if (!title || !message) {
      showError("Title and message are required");
      return;
    }

    try {
      setLoading(true);
      await NotificationsService.sendAdmin({
        title,
        message,
        channel
      });

      showSuccess("Notification sent");
      router.replace("/admin/notifications");
    } catch {
      showError("Failed to send notification");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;

  return (
    <View style={styles.container}>
      <Header title="Send Notification" subtitle="Admin alert system" />

      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { height: 120 }]}
        placeholder="Message"
        multiline
        value={message}
        onChangeText={setMessage}
      />

      <Button
        title={`Channel: ${channel}`}
        onPress={() =>
          setChannel(channel === "push" ? "email" : "push")
        }
        style={{ marginTop: 20 }}
      />

      <Button
        title="Send Notification"
        onPress={send}
        style={{ marginTop: 20 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    fontSize: 16
  }
});
