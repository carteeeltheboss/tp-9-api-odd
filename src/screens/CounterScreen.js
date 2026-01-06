import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Partie 1 — Hooks: useState + useEffect
export default function CounterScreen() {
  const [count, setCount] = useState(0);

  // Se déclenche 1 seule fois au montage
  useEffect(() => {
    console.log('Composant chargé');
  }, []);

  // Se déclenche à chaque changement de "count"
  useEffect(() => {
    console.log(`Count a changé : ${count}`);
  }, [count]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Démo Hooks</Text>
      <Text style={styles.count}>{count}</Text>

      <Pressable style={styles.button} onPress={() => setCount((c) => c + 1)}>
        <Text style={styles.buttonText}>+1</Text>
      </Pressable>

      <Text style={styles.hint}>Regarde les logs dans la console (Metro).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  count: { fontSize: 56, fontWeight: '800', marginBottom: 16 },
  button: {
    backgroundColor: '#111827',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  hint: { marginTop: 16, color: '#6b7280', textAlign: 'center' },
});

