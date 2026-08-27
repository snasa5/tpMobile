// ---------------------------------------------------------
// File: mobile/components/ui/GlobalError.tsx
// Description: Reusable full‑screen error message
// ---------------------------------------------------------

import { View, Text, StyleSheet } from "react-native";

export default function GlobalError({ message }: { message: string }) {
  return (
    <View style={styles.center}>
      <Text style={styles.error}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  error: {
    color: "red",
    fontSize: 16,
    textAlign: "center",
    paddingHorizontal: 20
  }
});
