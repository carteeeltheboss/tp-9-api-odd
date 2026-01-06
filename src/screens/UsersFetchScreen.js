import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

// Partie 2 — Consommation API avec fetch (loading/error/data) + FlatList
const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function UsersFetchScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadUsers = async ({ signal } = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL, { signal });
      if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
      }
      const json = await response.json();
      setUsers(json);
    } catch (e) {
      if (e?.name === 'AbortError') return;
      setError(e?.message || 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadUsers({ signal: controller.signal });
    return () => controller.abort();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.sub}>{item.email}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Users (fetch)</Text>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.hint}>Chargement…</Text>
        </View>
      ) : error ? (
        <Text style={styles.error}>Erreur : {error}</Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={users.length === 0 && styles.emptyContainer}
          ListEmptyComponent={<Text style={styles.hint}>Aucun user.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hint: { marginTop: 8, color: '#6b7280' },
  error: { color: '#b91c1c', fontWeight: '600' },
  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  name: { fontSize: 16, fontWeight: '700', color: '#111827' },
  sub: { marginTop: 2, color: '#6b7280' },
  emptyContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
});
