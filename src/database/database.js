import { openDatabaseAsync } from 'expo-sqlite';

// Toutes les requêtes SQL sont centralisées ici (pas de SQL dans les composants).

let dbPromise = null;

export async function openDB() {
  if (!dbPromise) {
    dbPromise = openDatabaseAsync('notes.db');
  }
  return dbPromise;
}

export async function initDB() {
  const db = await openDB();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS notes(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT
    );
  `);
  return db;
}

export async function addNote(text) {
  const db = await openDB();
  const result = await db.runAsync('INSERT INTO notes (text) VALUES (?);', text);
  return result.lastInsertRowId;
}

export async function getNotes() {
  const db = await openDB();
  const rows = await db.getAllAsync('SELECT * FROM notes ORDER BY id DESC;');
  return rows;
}

export async function updateNote(id, newText) {
  const db = await openDB();
  const result = await db.runAsync('UPDATE notes SET text = ? WHERE id = ?;', newText, id);
  return result.changes;
}

export async function deleteNote(id) {
  const db = await openDB();
  const result = await db.runAsync('DELETE FROM notes WHERE id = ?;', id);
  return result.changes;
}

