import { File } from 'expo-file-system';
import { maxCatalogBytes } from './catalogPack';

export async function pickCatalogFile(): Promise<string | null> {
  const picked = await File.pickFileAsync({ mimeTypes: ['application/json', 'text/plain', 'application/octet-stream'] });
  if (picked.canceled) return null;
  if (picked.result.size <= 0 || picked.result.size > maxCatalogBytes) throw new Error('Invalid catalog file size');
  return picked.result.text();
}
