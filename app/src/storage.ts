import { openDatabaseAsync } from 'expo-sqlite';
import { restorePreferences } from './budget';
import type { Preferences } from './budget';

let database: ReturnType<typeof openDatabaseAsync> | undefined;

async function getDatabase() {
  database ??= openDatabaseAsync('unipeg-prototype.db').then(async (db) => {
    await db.execAsync('CREATE TABLE IF NOT EXISTS prototype_preferences (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL)');
    return db;
  }).catch((error: unknown) => {
    database = undefined;
    throw error;
  });
  return database;
}

export async function readPreferences(): Promise<Preferences> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM prototype_preferences WHERE id = 1');
  return restorePreferences(row?.value ?? null);
}

export async function writePreferences(value: Preferences): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    'INSERT INTO prototype_preferences (id, value) VALUES (1, ?) ON CONFLICT (id) DO UPDATE SET value = excluded.value',
    JSON.stringify(value),
  );
}
