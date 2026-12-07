import { BackupError, maxBackupBytes } from './backup';
import { nativeBackup } from './backupCrypto';

export async function pickBackupFile(): Promise<string | null> {
  if (!nativeBackup) throw new Error('Backup module unavailable');
  try {
    return await nativeBackup.pickFile(maxBackupBytes);
  } catch (error) {
    if ((error as { code?: string } | null)?.code === 'ERR_BACKUP_SIZE') throw new BackupError('size');
    throw error;
  }
}

export async function saveBackupFile(name: string, content: string): Promise<boolean> {
  if (!nativeBackup) throw new Error('Backup module unavailable');
  return nativeBackup.saveFile(name, content);
}
