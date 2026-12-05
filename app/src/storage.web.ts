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
