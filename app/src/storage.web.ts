import { parseCatalogPack, type CatalogPack } from './catalogPack';
import { restorePreferences } from './budget';
import type { Preferences } from './budget';
import { restoreWorkspace, type Workspace } from './ledgerState';

const key = 'unipeg-device-preview-v1';
const workspaceKey = 'unipeg-ledger-workspace-v1';

export async function readPreferences() {
  return restorePreferences(localStorage.getItem(key));
}

export async function writePreferences(value: Preferences) {
  localStorage.setItem(key, JSON.stringify(value));
}

export async function readWorkspace() {
  return restoreWorkspace(localStorage.getItem(workspaceKey));
}

export async function writeWorkspace(value: Workspace) {
  const encoded = JSON.stringify(value);
  restoreWorkspace(encoded);
  localStorage.setItem(workspaceKey, encoded);
}

export async function restoreSavedWorkspace(value: Workspace, expected: Workspace): Promise<boolean> {
  if (JSON.stringify(restoreWorkspace(localStorage.getItem(workspaceKey))) !== JSON.stringify(expected)) return false;
  await writeWorkspace(value);
  return true;
}

const catalogKey = 'unipeg-campus-catalog-v1';

export async function readCatalog(): Promise<CatalogPack | null> {
  const stored = localStorage.getItem(catalogKey);
  return stored ? parseCatalogPack(stored) : null;
}

export async function writeCatalog(pack: CatalogPack) {
  const encoded = JSON.stringify(pack);
  if (!parseCatalogPack(encoded)) throw new Error('Invalid catalog pack');
  localStorage.setItem(catalogKey, encoded);
}
