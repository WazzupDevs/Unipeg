import { restorePreferences } from './budget';
import type { Preferences } from './budget';

const key = 'unipeg-device-preview-v1';

export async function readPreferences() {
  return restorePreferences(localStorage.getItem(key));
}

export async function writePreferences(value: Preferences) {
  localStorage.setItem(key, JSON.stringify(value));
}
