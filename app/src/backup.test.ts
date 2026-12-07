import assert from 'node:assert/strict';
import test from 'node:test';
import { backupBody, BackupError, backupHeader, createBackup, maxBackupBytes, readBackup, type BackupCipher } from './backup.ts';
import { webBackupCipher } from './backupCrypto.web.ts';
import { newLedger } from './ledger.ts';
import { emptyWorkspace, replaceLedger, type Workspace } from './ledgerState.ts';
import { comparePlan } from './planComparison.ts';

const day = '2026-12-07';
const now = new Date(`${day}T09:30:00.000Z`);
const password = ' Uzun çığ 🎓 %C4 ';
const cipher = webBackupCipher(globalThis.crypto);
const ledger = { ...newLedger('try-ledger', 'Öğrenci deneme defteri', 'TRY', day), opening: 17_825 };
const visit = comparePlan(ledger, day, { kind: 'event', id: 'film', name: 'Öğrenci sineması', amount: 3_500, date: day,
  category: 'social', visit: { placeId: 'my-event', area: 'Kampüs', day, entry: 2_500, transport: 1_000, extras: 0 } }, null);
assert.ok(visit);
const plans = replaceLedger(replaceLedger(replaceLedger(emptyWorkspace, ledger), visit.ledger), newLedger('eur-ledger', 'Dönem', 'EUR', day));
const workspace: Workspace = {
  ...plans, active: ledger.id,
  campus: {
    selected: 'my-campus',
    campuses: [{ id: 'my-campus', name: 'Campus', university: 'Example University', city: 'Köln', country: 'Germany' }],
    places: [{ id: 'my-event', campusId: 'my-campus', kind: 'event', title: 'Film', area: 'Kampüs', day,
      price: 2_500, currency: 'TRY', observedOn: day, condition: '' }],
    favorites: ['my-event', 'esentepe-dining'],
  },
};
const file = createBackup(workspace, password, cipher, now);

function issue(name: BackupError['issue']) {
  return (error: unknown) => error instanceof BackupError && error.issue === name;
}

test('backup round-trips two currencies, visit plans, personal places, favorites and undo history', async () => {
  const encoded = await file;
  assert.ok(encoded.startsWith(backupHeader));
  assert.ok(!encoded.includes(ledger.name));
  assert.ok(!encoded.includes(now.toISOString()));
  assert.ok(!encoded.includes(password));
  assert.deepEqual(await readBackup(encoded, password, cipher), { createdAt: now.toISOString(), workspace });
});

test('each export uses a fresh salt and nonce', async () => {
  const first = Buffer.from(backupBody(await file), 'base64');
  const second = Buffer.from(backupBody(await createBackup(workspace, password, cipher, now)), 'base64');
  assert.notDeepEqual(first.subarray(0, 16), second.subarray(0, 16));
  assert.notDeepEqual(first.subarray(16, 28), second.subarray(16, 28));
});

test('wrong passwords and modified salt, nonce, ciphertext or tag are rejected', async () => {
  const encoded = await file;
  await assert.rejects(readBackup(encoded, password.trim(), cipher), issue('authentication'));
  for (const index of [0, 16, 28, -1]) {
    const bytes = Buffer.from(backupBody(encoded), 'base64');
    const offset = index < 0 ? bytes.length + index : index;
    bytes[offset] ^= 1;
    await assert.rejects(readBackup(backupHeader + bytes.toString('base64'), password, cipher), issue('authentication'));
  }
});

test('unsupported, malformed and oversized files are rejected before derivation', async () => {
  const never: BackupCipher = { seal: cipher.seal, open: () => assert.fail('Unexpected derivation') };
  await assert.rejects(readBackup('unipeg-backup-v2\n' + backupBody(await file), password, never), issue('version'));
  await assert.rejects(readBackup('{"version":1}', password, never), issue('format'));
  await assert.rejects(readBackup(backupHeader + 'AAAA', password, never), issue('format'));
  await assert.rejects(readBackup(await file + '\n', password, never), issue('format'));
  await assert.rejects(readBackup('A'.repeat(maxBackupBytes + 1), password, never), issue('size'));
});

test('authenticated data still needs a valid workspace and creation timestamp', async () => {
  for (const payload of [
    JSON.stringify({ createdAt: '2026-12-07', workspace }),
    JSON.stringify({ createdAt: now.toISOString(), workspace: { ...workspace, active: 'missing-ledger' } }),
    JSON.stringify({ createdAt: now.toISOString(), workspace: { ...workspace, ledgers: [ledger, ledger] } }),
  ]) {
    const encoded = backupHeader + await cipher.seal(encodeURIComponent(password), payload);
    await assert.rejects(readBackup(encoded, password, cipher), issue('data'));
  }
});

test('password input preserves Unicode and rejects short, whitespace-only and overlong values', async () => {
  for (const invalid of ['too-short', ' '.repeat(16), 'a'.repeat(129), 'a'.repeat(12) + '\ud800']) {
    await assert.rejects(createBackup(workspace, invalid, cipher, now), issue('password'));
  }
});
