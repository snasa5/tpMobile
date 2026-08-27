// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/media/index.tsx
// Description: Admin — Media Library (Images & Assets)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { router } from "expo-router";
import { MediaService } from "../../../lib/services/media";

export default function AdminMediaLibrary() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function load() {
    try {
      const data = await MediaService.getAllAdmin();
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
  if (error) return <GlobalError message="Unable to load media library" />;

  return (
    <View style={styles.container}>
      <Header title="Media Library" subtitle="Uploaded images & assets" />

      <Button
        title="Upload New Media"
        onPress={() => router.push("/admin/media/upload")}
        style={{ marginVertical: 20 }}
      />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.url }}
              style={styles.image}
              resizeMode="contain"
            />

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>Type: {item.type}</Text>
            <Text style={styles.meta}>Size: {item.size} KB</Text>

            <Button
              title="Replace"
              onPress={() => router.push(`/admin/media/${item.id}`)}
              style={{ marginTop: 10 }}
            />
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
  image: {
    width: "100%",
    height: 150,
    backgroundColor: "#eee",
    borderRadius: 8
  },
  name: { marginTop: 10, fontSize: 16, fontWeight: "600" },
  meta: { marginTop: 4, color: "#666" }
});
