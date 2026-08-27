// ---------------------------------------------------------
// File: mobile/components/ui/GlobalLoader.tsx
// Description: Reusable full‑screen loading indicator
// ---------------------------------------------------------

import { View, ActivityIndicator, StyleSheet } from "react-native";

export default function GlobalLoader() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});
