import React, { useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, Platform, Text, TextInput, View } from 'react-native';
import { BackupError, backupBody, createBackup, maxPasswordLength, readBackup, type Backup } from './backup';
import { backupCipher } from './backupCrypto';
import { pickBackupFile, saveBackupFile } from './backupFile';
import { backupWords } from './backupText';
import type { Language } from './budget';
import { Action, formStyles } from './ledgerControls';
import type { Workspace } from './ledgerState';
import { figure } from './text';

type Copy = (typeof backupWords)['tr'];
type Mode = 'export' | 'import';
type Notice = keyof Copy | null;
export type RestoreResult = 'saved' | 'changed' | 'failed';

function PasswordField({ label, value, change }: { label: string; value: string; change: (next: string) => void }) {
  return <View style={formStyles.block}>
    <Text style={formStyles.label}>{label}</Text>
    <TextInput accessibilityLabel={label} value={value} onChangeText={change} secureTextEntry
      maxLength={maxPasswordLength} autoCapitalize="none" autoCorrect={false}
      autoComplete="off" importantForAutofill="no" textContentType="none" style={formStyles.field} />
  </View>;
}

function Preview({ backup, language }: { backup: Backup; language: Language }) {
  const copy = backupWords[language];
  const { workspace } = backup;
  const counts = [
    [copy.ledgers, workspace.ledgers.length],
    [copy.visits, workspace.ledgers.reduce((count, ledger) => count + ledger.rules.filter((rule) => rule.visit).length, 0)],
    [copy.places, workspace.campus?.places.length ?? 0],
    [copy.favorites, workspace.campus?.favorites.length ?? 0],
  ] as const;
  const created = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(backup.createdAt));
  return <>
    <Text accessibilityRole="header" style={formStyles.title}>{copy.preview}</Text>
    <Text style={formStyles.hint}>{created}</Text>
    {counts.map(([label, count]) => <View key={label} style={[formStyles.wrap, { justifyContent: 'space-between' }]}>
      <Text style={formStyles.detail}>{label}</Text>
      <Text style={formStyles.label}>{figure(language, count)}</Text>
    </View>)}
    <View style={formStyles.riskCase}><Text style={formStyles.warning}>{copy.replaceWarning}</Text></View>
  </>;
}

export function BackupSettings({ language, workspace, disabled, restore }: {
  language: Language;
  workspace: Workspace;
  disabled: boolean;
  restore: (next: Workspace, expected: Workspace) => Promise<RestoreResult>;
}) {
  const copy = backupWords[language];
  const [mode, setMode] = useState<Mode | null>(null);
  const [file, setFile] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [preview, setPreview] = useState<{ backup: Backup; expected: Workspace } | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const blocked = disabled || busy;

  const clearPassword = () => {
    setPassword('');
    setRepeat('');
  };
  const reset = (next: Mode | null) => {
    if (lock.current) return;
    setMode(next);
    setFile(null);
    setPreview(null);
    clearPassword();
    setNotice(null);
  };

  const run = async (action: () => Promise<void>) => {
    if (lock.current || disabled) return;
    lock.current = true;
    setBusy(true);
    setNotice(null);
    setError(false);
    try {
      await action();
    } catch (failure) {
      setError(true);
      setNotice(failure instanceof BackupError ? failure.issue : 'operation');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  };

  const choose = () => run(async () => {
    setFile(null);
    clearPassword();
    const chosen = await pickBackupFile();
    if (chosen === null) return;
    backupBody(chosen);
    setFile(chosen);
  });

  const submit = () => run(async () => {
    if (!backupCipher) return;
    if (mode === 'export') {
      if (password !== repeat) {
        setError(true);
        setNotice('mismatch');
        return;
      }
      Keyboard.dismiss();
      clearPassword();
      const now = new Date();
      const content = await createBackup(workspace, password, backupCipher, now);
      if (await saveBackupFile(`UniPeg-backup-${now.toISOString().replace(/[:.]/g, '-')}.txt`, content)) {
        setMode(null);
        setNotice(Platform.OS === 'web' ? 'downloadReady' : 'savedFile');
      }
    } else if (file) {
      Keyboard.dismiss();
      clearPassword();
      const backup = await readBackup(file, password, backupCipher);
      setPreview({ backup, expected: workspace });
      setFile(null);
    }
  });

  const confirm = () => run(async () => {
    if (!preview) return;
    const result = await restore(preview.backup.workspace, preview.expected);
    if (result === 'failed') throw new Error('Could not restore workspace');
    setMode(null);
    setPreview(null);
    setError(result === 'changed');
    setNotice(result === 'saved' ? 'restored' : 'changed');
  });

  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.title}>{copy.title}</Text>
    {!mode && <Text style={formStyles.hint}>{copy.scope}</Text>}
    {!backupCipher ? <Text style={formStyles.hint}>{copy.unavailable}</Text> : !mode ? <View style={formStyles.wrap}>
      <Action label={copy.export} disabled={blocked} onPress={() => reset('export')} />
      <Action label={copy.import} secondary disabled={blocked} onPress={() => reset('import')} />
    </View> : <>
      {preview ? <Preview backup={preview.backup} language={language} /> :
        mode === 'import' && !file ? <Action label={copy.choose} disabled={blocked} onPress={() => { void choose(); }} /> : <>
          <Text style={formStyles.hint}>{mode === 'export' ? copy.advice : copy.restoreHint}</Text>
          {!busy && <>
            <PasswordField label={copy.passphrase} value={password} change={setPassword} />
            {mode === 'export' && <PasswordField label={copy.repeat} value={repeat} change={setRepeat} />}
          </>}
        </>}
      {busy && <ActivityIndicator color="#183C2D" />}
      <View style={formStyles.wrap}>
        {preview ? <Action label={copy.confirm} disabled={blocked} onPress={() => { void confirm(); }} /> :
          (mode === 'export' || file) && <Action label={mode === 'export' ? copy.saveFile : copy.unlock}
            disabled={blocked || !password || (mode === 'export' && !repeat)} onPress={() => { void submit(); }} />}
        <Action label={copy.cancel} secondary disabled={blocked} onPress={() => reset(null)} />
      </View>
    </>}
    {notice && <Text accessibilityLiveRegion="polite" style={error ? formStyles.warning : formStyles.hint}>{copy[notice]}</Text>}
  </View>;
}
