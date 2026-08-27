// ---------------------------------------------------------
// File: mobile/app/pools/index.tsx
// Description: Pools list screen (Drawer)
// ---------------------------------------------------------

import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Header from "../../components/ui/Header";
import Card from "../../components/ui/Card";
import { useRouter } from "expo-router";

export default function PoolsListScreen() {
  const router = useRouter();

  // Placeholder pools — replace with backend later
  const pools = [
    { id: "1", name: "Premier League Pool" },
    { id: "2", name: "NBA Playoffs Pool" },
    { id: "3", name: "World Cup Pool" },
  ];

  return (
    <View style={styles.container}>
      <Header title="Pools" subtitle="Join or manage your pools" />

      {pools.map((pool) => (
        <TouchableOpacity
          key={pool.id}
          onPress={() => router.push(`/pools/${pool.id}`)}
        >
          <Card>
            <Text style={styles.poolName}>{pool.name}</Text>
          </Card>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  poolName: {
    fontSize: 18,
    fontWeight: "600",
  },
});
