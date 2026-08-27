// ---------------------------------------------------------
// Location: Great Falls, Virginia, United States
// File: mobile/app/admin/users/index.tsx
// Description: Admin — Manage Users (CRUD + Roles)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { router } from "expo-router";
import { UsersService } from "../../../lib/services/users";
import GlobalLoader from "../../components/ui/GlobalLoader";
import GlobalError from "../../components/ui/GlobalError";
import ConfirmModal from "../../components/ui/ConfirmModal";
import { useToast } from "../../components/ui/useToast";

export default function AdminUsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { showSuccess, showError, ToastContainer } = useToast();

  async function loadUsers() {
    try {
      const data = await UsersService.getAllAdmin();
      setUsers(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function confirmDelete() {
    if (!deleteId) return;

    try {
      await UsersService.delete(deleteId);
      setUsers(users.filter((u) => u.id !== deleteId));
      showSuccess("User deleted");
    } catch {
      showError("Unable to delete user");
    } finally {
      setDeleteId(null);
    }
  }

  if (loading) return <GlobalLoader />;
  if (error) return <GlobalError message="Unable to load users" />;

  return (
    <View style={styles.container}>
      <Header title="Manage Users" subtitle="Admin control panel" />

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.sub}>{item.email}</Text>
            <Text style={styles.role}>
              Role: {item.role === "admin" ? "Admin" : "User"}
            </Text>
            <Text style={styles.status}>
              Status: {item.active ? "Active" : "Inactive"}
            </Text>

            <View style={styles.row}>
              <Button
                title="Edit"
                onPress={() => router.push(`/admin/users/${item.id}`)}
                style={{ flex: 1, marginRight: 10 }}
              />
              <Button
                title="Delete"
                onPress={() => setDeleteId(item.id)}
                style={{ flex: 1, backgroundColor: "#FF3B30" }}
              />
            </View>
          </View>
        )}
      />

      <ConfirmModal
        visible={!!deleteId}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />

      <ToastContainer />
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
  title: { fontSize: 18, fontWeight: "600" },
  sub: { marginTop: 4, color: "#666" },
  role: { marginTop: 4, color: "#333", fontWeight: "500" },
  status: { marginTop: 4, color: "#333" },
  row: { flexDirection: "row", marginTop: 12 }
});
