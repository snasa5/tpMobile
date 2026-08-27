// ---------------------------------------------------------
// File: mobile/app/components/ui/Toast.tsx
// Description: Global toast notification component
// ---------------------------------------------------------

import { useEffect, useRef } from "react";
import { Animated, Text, StyleSheet } from "react-native";

export default function Toast({ message, type, onHide }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(2000),
      Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true })
    ]).start(onHide);
  }, []);

  return (
    <Animated.View style={[styles.toast, { opacity }, type === "error" && styles.error]}>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#007AFF"
  },
  error: {
    backgroundColor: "#FF3B30"
  },
  text: {
    color: "#fff",
    fontSize: 15,
    textAlign: "center"
  }
});
