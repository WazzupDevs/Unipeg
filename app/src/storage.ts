import { parseCatalogPack, type CatalogPack } from './catalogPack';
import { openDatabaseAsync } from 'expo-sqlite';
import { restorePreferences } from './budget';
import type { Preferences } from './budget';
import { restoreWorkspace, type Workspace } from './ledgerState';

let database: ReturnType<typeof openDatabaseAsync> | undefined;

async function getDatabase() {
  database ??= openDatabaseAsync('unipeg-prototype.db').then(async (db) => {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS prototype_preferences (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS campus_catalog (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS ledger_workspace (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
    `);
    return db;
  }).catch((error: unknown) => {
    database = undefined;
    throw error;
  });
  return database;
}

export async function readWorkspace(): Promise<Workspace> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM ledger_workspace WHERE id = 1');
  return restoreWorkspace(row?.value ?? null);
}

export async function writeWorkspace(value: Workspace): Promise<void> {
  const db = await getDatabase();
  const encoded = JSON.stringify(value);
  restoreWorkspace(encoded);
  await db.runAsync(
    'INSERT INTO ledger_workspace (id, value) VALUES (1, ?) ON CONFLICT (id) DO UPDATE SET value = excluded.value',
    encoded,
  );
}

export async function restoreSavedWorkspace(value: Workspace, expected: Workspace): Promise<boolean> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM ledger_workspace WHERE id = 1');
  if (JSON.stringify(restoreWorkspace(row?.value ?? null)) !== JSON.stringify(expected)) return false;
  const encoded = JSON.stringify(value);
  restoreWorkspace(encoded);
  const result = row
    ? await db.runAsync('UPDATE ledger_workspace SET value = ? WHERE id = 1 AND value = ?', encoded, row.value)
    : await db.runAsync('INSERT OR IGNORE INTO ledger_workspace (id, value) VALUES (1, ?)', encoded);
  return result.changes === 1;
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

export async function readCatalog(): Promise<CatalogPack | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<{ value: string }>('SELECT value FROM campus_catalog WHERE id = 1');
  return row ? parseCatalogPack(row.value) : null;
}

export async function writeCatalog(pack: CatalogPack): Promise<void> {
  const db = await getDatabase();
  const encoded = JSON.stringify(pack);
  if (!parseCatalogPack(encoded)) throw new Error('Invalid catalog pack');
  await db.runAsync(
    'INSERT INTO campus_catalog (id, value) VALUES (1, ?) ON CONFLICT (id) DO UPDATE SET value = excluded.value',
    encoded,
  );
}
