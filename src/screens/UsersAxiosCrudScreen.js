import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import axios from 'axios';

// Partie 2 — Exemple Axios : GET + CRUD de démo (JSONPlaceholder ne persiste pas réellement)
export default function UsersAxiosCrudScreen() {
  const api = useMemo(() => {
    return axios.create({
      baseURL: 'https://jsonplaceholder.typicode.com',
      timeout: 15000,
    });
  }, []);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (e) {
      setError(e?.message || 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAdd = async () => {
    try {
      const response = await api.post('/users', {
        name: 'Nouveau User',
        username: 'nouveau_user',
        email: 'nouveau@example.com',
      });
      console.log('POST /users =>', response.data);
    } catch (e) {
      console.log('POST /users erreur =>', e);
    }
  };

  const handleUpdate = async () => {
    try {
      const response = await api.put('/users/1', {
        id: 1,
        name: 'User #1 (modifié)',
      });
      console.log('PUT /users/1 =>', response.data);
    } catch (e) {
      console.log('PUT /users/1 erreur =>', e);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await api.delete('/users/1');
      console.log('DELETE /users/1 =>', response.status, response.data);
    } catch (e) {
      console.log('DELETE /users/1 erreur =>', e);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.sub}>{item.email}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Users (axios)</Text>

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>Ajouter</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Modifier</Text>
        </Pressable>
        <Pressable style={styles.dangerButton} onPress={handleDelete}>
          <Text style={styles.buttonText}>Supprimer</Text>
        </Pressable>
      </View>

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
  row: { flexDirection: 'row', gap: 10, marginBottom: 12, flexWrap: 'wrap' },
  button: {
    backgroundColor: '#111827',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  dangerButton: {
    backgroundColor: '#b91c1c',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  buttonText: { color: '#fff', fontWeight: '700' },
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
