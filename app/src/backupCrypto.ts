import { requireOptionalNativeModule } from 'expo';
import type { BackupCipher } from './backup';

export const nativeBackup = requireOptionalNativeModule<BackupCipher & {
  isAvailable(): boolean;
  pickFile(maxBytes: number): Promise<string | null>;
  saveFile(name: string, content: string): Promise<boolean>;
}>('UniPegBackup');

export const backupCipher = nativeBackup?.isAvailable() ? nativeBackup : null;
