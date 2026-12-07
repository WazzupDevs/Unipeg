import { restoreWorkspace, type Workspace } from './ledgerState.ts';

export const backupHeader = 'unipeg-backup-v1\n';
export const maxBackupPayload = 4 * 1024 * 1024;
const overhead = 16 + 12 + 16;
export const maxBackupBytes = backupHeader.length + 4 * Math.ceil((maxBackupPayload + overhead) / 3);
export const maxPasswordLength = 128;
export const minPasswordLength = 12;

export type BackupCipher = {
  seal(password: string, payload: string): Promise<string>;
  open(password: string, encoded: string): Promise<string | null>;
};

export type Backup = { createdAt: string; workspace: Workspace };
type BackupIssue = 'password' | 'size' | 'format' | 'version' | 'authentication' | 'data';

export class BackupError extends Error {
  readonly issue: BackupIssue;

  constructor(issue: BackupIssue) {
    super(issue);
    this.issue = issue;
  }
}

function encodePassword(password: string): string {
  if (password.length > maxPasswordLength || [...password].length < minPasswordLength || !password.trim()) {
    throw new BackupError('password');
  }

  // JCA's character-based KDF and byte-based KDFs use the same ASCII input.
  // Escaping also preserves whitespace and distinguishes literal percent sequences.
  try {
    return encodeURIComponent(password);
  } catch {
    throw new BackupError('password');
  }
}

export function backupBody(file: string): string {
  if (file.length > maxBackupBytes) throw new BackupError('size');
  if (!file.startsWith(backupHeader)) {
    throw new BackupError(/^unipeg-backup-v[0-9]+\n/.test(file) ? 'version' : 'format');
  }
  const body = file.slice(backupHeader.length);
  if (body.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(body) || body.endsWith('\n') || body.endsWith('\r')) {
    throw new BackupError('format');
  }
  const padding = body.endsWith('==') ? 2 : Number(body.endsWith('='));
  const byteCount = body.length / 4 * 3 - padding;
  if (byteCount <= overhead) throw new BackupError('format');
  if (byteCount > maxBackupPayload + overhead) throw new BackupError('size');
  return body;
}

export async function createBackup(workspace: Workspace, password: string, cipher: BackupCipher, now = new Date()): Promise<string> {
  const encodedPassword = encodePassword(password);
  const payload = JSON.stringify({ createdAt: now.toISOString(), workspace });
  if (payload.length > maxBackupPayload) throw new BackupError('size');
  const file = backupHeader + await cipher.seal(encodedPassword, payload);
  backupBody(file);
  return file;
}

export async function readBackup(file: string, password: string, cipher: BackupCipher): Promise<Backup> {
  const body = backupBody(file);
  const payload = await cipher.open(encodePassword(password), body);
  if (payload === null) throw new BackupError('authentication');
  if (payload.length > maxBackupPayload) throw new BackupError('size');

  try {
    const { createdAt, workspace } = JSON.parse(payload);
    if (typeof createdAt !== 'string' || new Date(createdAt).toISOString() !== createdAt || !workspace) {
      throw new Error('Invalid backup metadata');
    }
    return { createdAt, workspace: restoreWorkspace(JSON.stringify(workspace)) };
  } catch {
    throw new BackupError('data');
  }
}
