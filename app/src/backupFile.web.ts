import { BackupError, maxBackupBytes } from './backup';

export function pickBackupFile(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,text/plain';
    input.hidden = true;
    document.body.append(input);
    input.addEventListener('cancel', () => { input.remove(); resolve(null); }, { once: true });
    input.addEventListener('change', () => {
      const file = input.files?.item(0);
      input.remove();
      if (!file) resolve(null);
      else if (file.size > maxBackupBytes) reject(new BackupError('size'));
      else if (file.size === 0) reject(new BackupError('format'));
      else file.text().then(resolve, reject);
    }, { once: true });
    input.click();
  });
}

export async function saveBackupFile(name: string, content: string): Promise<boolean> {
  const link = document.createElement('a');
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
  link.href = url;
  link.download = name;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
  return true;
}
