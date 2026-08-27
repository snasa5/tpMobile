// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/media/upload.tsx
// Description: Admin — Upload New Media
// ---------------------------------------------------------

import { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import { useToast } from "../../components/ui/useToast";
import { MediaService } from "../../../lib/services/media";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";

export default function AdminUploadMedia() {
  const [name, setName] = useState("");
  const [file, setFile] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9
    });

    if (!result.canceled) {
      setFile(result.assets[0]);
    }
  }

  async function upload() {
    if (!name || !file) {
      showError("Name and image are required");
      return;
    }

    try {
      setLoading(true);

      await MediaService.upload({
        name,
        file
      });

      showSuccess("Media uploaded successfully");
      router.replace("/admin/media");
    } catch {
      showError("Failed to upload media");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <GlobalLoader />;

  return (
    <View style={styles.container}>
      <Header title="Upload Media" subtitle="Add new image or asset" />

      <TextInput
        style={styles.input}
        placeholder="Media Name"
        value={name}
        onChangeText={setName}
      />

      <Button
        title={file ? "Image Selected" : "Pick Image"}
        onPress={pickImage}
        style={{ marginTop: 20 }}
      />

      <Button
        title="Upload"
        onPress={upload}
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
