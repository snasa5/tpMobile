// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/users/[id].tsx
// Description: Admin — Edit User (Role + Status Management)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import { UsersService } from "../../../lib/services/users";
import { useToast } from "../../components/ui/useToast";

export default function AdminEditUser() {
  const { id } = useLocalSearchParams();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadUser() {
    try {
      const data = await UsersService.getByIdAdmin(id as string);
      setUser(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  async function handleSave() {
    try {
      setSaving(true);

      await UsersService.update(id as string, {
        role: user.role,
        active: user.active
      });

      showSuccess("User updated successfully");
      router.replace("/admin/users");
    } catch {
      showError("Unable to update user");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load user" />;
  if (!user) return <GlobalError message="User not found" />;

  return (
    <View style={styles.container}>
      <Header title="Edit User" subtitle="Admin control panel" />

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.inputDisabled}
        value={user.name}
        editable={false}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.inputDisabled}
        value={user.email}
        editable={false}
      />

      <Text style={styles.label}>Role</Text>
      <View style={styles.row}>
        <Button
          title="User"
          onPress={() => setUser({ ...user, role: "user" })}
          style={{
            flex: 1,
            marginRight: 10,
            backgroundColor: user.role === "user" ? "#007AFF" : "#ccc"
          }}
        />
        <Button
          title="Admin"
          onPress={() => setUser({ ...user, role: "admin" })}
          style={{
            flex: 1,
            backgroundColor: user.role === "admin" ? "#007AFF" : "#ccc"
          }}
        />
      </View>

      <Text style={styles.label}>Status</Text>
      <View style={styles.row}>
        <Button
          title="Active"
          onPress={() => setUser({ ...user, active: true })}
          style={{
            flex: 1,
            marginRight: 10,
            backgroundColor: user.active ? "#34C759" : "#ccc"
          }}
        />
        <Button
          title="Inactive"
          onPress={() => setUser({ ...user, active: false })}
          style={{
            flex: 1,
            backgroundColor: !user.active ? "#FF3B30" : "#ccc"
          }}
        />
      </View>

      <Button
        title={saving ? "Saving..." : "Save Changes"}
        onPress={handleSave}
        style={{ marginTop: 30 }}
      />

      <ToastContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: {
    marginTop: 20,
    marginBottom: 6,
    fontSize: 16,
    fontWeight: "500"
  },
  inputDisabled: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#f0f0f0",
    color: "#666"
  },
  row: {
    flexDirection: "row",
    marginTop: 10
  }
});
