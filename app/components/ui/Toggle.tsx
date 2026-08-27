// ---------------------------------------------------------
// File: mobile/components/ui/Toggle.tsx
// Description: Reusable toggle switch (for admin league toggles)
// ---------------------------------------------------------

import { View, Text, Switch, StyleSheet } from "react-native";

export default function Toggle({ label, value, onChange }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch value={value} onValueChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
  },
});
