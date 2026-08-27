// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/media/[id].tsx
// Description: Admin — Replace Existing Media
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TextInput } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { useToast } from "../../components/ui/useToast";
import { MediaService } from "../../../lib/services/media";
import * as ImagePicker from "expo-image-picker";

export default function AdminReplaceMedia() {
  const { id } = useLocalSearchParams();

  const [media, setMedia] = useState<any>(null);
  const [newFile, setNewFile] = useState<any>(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadMedia() {
    try {
      const data = await MediaService.getByIdAdmin(id as string);
      setMedia(data);
      setName(data.name);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMedia();
  }, []);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9
    });

    if (!result.canceled) {
      setNewFile(result.assets[0]);
    }
  }

  async function save() {
    if (!name) {
      showError("Name is required");
      return;
    }

    try {
      setSaving(true);

      await MediaService.replace(id as string, {
        name,
        file: newFile || null
      });

      showSuccess("Media updated successfully");
      router.replace("/admin/media");
    } catch {
      showError("Failed to update media");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error || !media) return <GlobalError message="Unable to load media" />;

  return (
    <View style={styles.container}>
      <Header title="Replace Media" subtitle="Update existing image or asset" />

      <Text style={styles.label}>Current Image</Text>
      <Image
        source={{ uri: media.url }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <Button
        title={newFile ? "New Image Selected" : "Pick New Image"}
        onPress={pickImage}
        style={{ marginTop: 20 }}
      />

      <Button
        title={saving ? "Saving..." : "Save Changes"}
        onPress={save}
        style={{ marginTop: 20 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "600"
  },
  image: {
    width: "100%",
    height: 200,
    backgroundColor: "#eee",
    borderRadius: 8,
    marginTop: 10
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    fontSize: 16
  }
});
