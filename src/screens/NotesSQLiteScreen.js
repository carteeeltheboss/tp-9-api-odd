import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { addNote, deleteNote, getNotes, initDB, updateNote } from '../database/database';

// Partie 3.2 — SQLite (expo-sqlite) avec séparation logique (SQL uniquement dans database.js)
export default function NotesSQLiteScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reloadNotes = async () => {
    const rows = await getNotes();
    setNotes(rows);
  };

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        await initDB();
        const rows = await getNotes();
        if (isMounted) setNotes(rows);
      } catch (e) {
        if (isMounted) setError(e?.message || 'Erreur SQLite');
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAdd = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      Alert.alert('Note vide', 'Veuillez saisir un texte.');
      return;
    }

    try {
      setLoading(true);
      await addNote(trimmed);
      setText('');
      Keyboard.dismiss();
      await reloadNotes();
    } catch (e) {
      setError(e?.message || 'Erreur SQLite');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (note) => {
    try {
      setLoading(true);
      await updateNote(note.id, `${note.text} (modifiée)`);
      await reloadNotes();
    } catch (e) {
      setError(e?.message || 'Erreur SQLite');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (note) => {
    try {
      setLoading(true);
      await deleteNote(note.id);
      await reloadNotes();
    } catch (e) {
      setError(e?.message || 'Erreur SQLite');
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.noteText}>{item.text}</Text>
      <View style={styles.itemButtons}>
        <Pressable style={styles.smallButton} onPress={() => handleUpdate(item)}>
          <Text style={styles.smallButtonText}>Modifier</Text>
        </Pressable>
        <Pressable style={styles.smallDangerButton} onPress={() => handleDelete(item)}>
          <Text style={styles.smallButtonText}>Supprimer</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notes (SQLite)</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Écrire une note…"
          value={text}
          onChangeText={setText}
          editable={!loading}
        />
        <Pressable style={styles.addButton} onPress={handleAdd} disabled={loading}>
          <Text style={styles.addButtonText}>Ajouter</Text>
        </Pressable>
      </View>

      {!!error && <Text style={styles.error}>Erreur : {error}</Text>}

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.hint}>Chargement…</Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={notes.length === 0 && styles.emptyContainer}
          ListEmptyComponent={<Text style={styles.hint}>Aucune note pour le moment.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  inputRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#111827',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 12,
  },
  addButtonText: { color: '#fff', fontWeight: '700' },
  error: { color: '#b91c1c', fontWeight: '600', marginBottom: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hint: { marginTop: 8, color: '#6b7280' },
  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  noteText: { fontSize: 16, fontWeight: '700', color: '#111827' },
  itemButtons: { flexDirection: 'row', gap: 10, marginTop: 10, flexWrap: 'wrap' },
  smallButton: {
    backgroundColor: '#374151',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  smallDangerButton: {
    backgroundColor: '#b91c1c',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  smallButtonText: { color: '#fff', fontWeight: '700' },
  emptyContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
});

