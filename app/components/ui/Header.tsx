// ---------------------------------------------------------
// File: mobile/components/ui/Header.tsx
// Description: Screen header component
// ---------------------------------------------------------

import { View, Text, StyleSheet } from "react-native";

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: "#666",
  },
});
