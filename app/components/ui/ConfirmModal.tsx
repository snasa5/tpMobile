// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/components/ui/ConfirmModal.tsx
// Description: Reusable confirmation modal for destructive actions
// ---------------------------------------------------------

import { Modal, View, Text, StyleSheet } from "react-native";
import Button from "./Button";

export default function ConfirmModal({
  visible,
  title,
  message,
  onConfirm,
  onCancel
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.row}>
            <Button
              title="Cancel"
              onPress={onCancel}
              style={{ flex: 1, marginRight: 10 }}
            />
            <Button
              title="Delete"
              onPress={onConfirm}
              style={{ flex: 1, backgroundColor: "#FF3B30" }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20
  },
  box: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10
  },
  message: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20
  },
  row: {
    flexDirection: "row"
  }
});
