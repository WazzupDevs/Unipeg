import { BackupError, backupHeader, maxBackupPayload, type BackupCipher } from './backup.ts';

const utf8 = new TextEncoder();
const aad = utf8.encode(backupHeader);
const saltSize = 16;
const nonceSize = 12;

function encodeBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return btoa(binary);
}

async function derive(crypto: Crypto, password: string, salt: Uint8Array<ArrayBuffer>, usage: 'encrypt' | 'decrypt') {
  const seed = await crypto.subtle.importKey('raw', utf8.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 600_000, hash: 'SHA-256' },
    seed, { name: 'AES-GCM', length: 256 }, false, [usage]);
}

export function webBackupCipher(crypto: Crypto): BackupCipher {
  return {
    async seal(password, payload) {
      const plaintext = utf8.encode(payload);
      if (plaintext.length > maxBackupPayload) throw new BackupError('size');
      const salt = crypto.getRandomValues(new Uint8Array(saltSize));
      const iv = crypto.getRandomValues(new Uint8Array(nonceSize));
      try {
        const key = await derive(crypto, password, salt, 'encrypt');
        const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad }, key, plaintext);
        const sealed = new Uint8Array(saltSize + nonceSize + ciphertext.byteLength);
        sealed.set(salt);
        sealed.set(iv, saltSize);
        sealed.set(new Uint8Array(ciphertext), saltSize + nonceSize);
        return encodeBase64(sealed);
      } finally {
        plaintext.fill(0);
      }
    },
    async open(password, encoded) {
      const sealed = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
      const salt = sealed.slice(0, saltSize);
      const iv = sealed.slice(saltSize, saltSize + nonceSize);
      const key = await derive(crypto, password, salt, 'decrypt');
      try {
        const result = await crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: aad }, key, sealed.subarray(saltSize + nonceSize));
        try {
          return new TextDecoder('utf-8', { fatal: true }).decode(result);
        } finally {
          new Uint8Array(result).fill(0);
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === 'OperationError') return null;
        throw error;
      }
    },
  };
}

export const backupCipher = globalThis.crypto?.subtle ? webBackupCipher(globalThis.crypto) : null;
