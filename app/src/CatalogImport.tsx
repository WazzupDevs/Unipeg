import React, { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import type { Language } from './budget';
import { pickCatalogFile } from './catalogFile';
import { parseCatalogPack, type CatalogPack } from './catalogPack';
import { campusWord } from './campusText';
import type { Day } from './ledger';
import { Action, formStyles } from './ledgerControls';
import { date, t } from './text';

type PackIssue = 'packInvalid' | 'packOlder' | 'packFuture' | 'sourceError';
const packPage = 'https://github.com/WazzupDevs/Unipeg/tree/prototype/catalog-pack-budget/app/catalog-packs';

export function CatalogImport({ installed, today, language, busy, save, close }: {
  installed: CatalogPack | null; today: Day; language: Language; busy: boolean;
  save: (pack: CatalogPack) => Promise<boolean>; close: () => void;
}) {
  const [preview, setPreview] = useState<CatalogPack | null>(null);
  const [issue, setIssue] = useState<PackIssue | null>(null);
  const [picking, setPicking] = useState(false);
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);

  async function choose() {
    setPicking(true);
    setIssue(null);
    setPreview(null);
    try {
      const raw = await pickCatalogFile();
      if (raw === null) return;
      const parsed = parseCatalogPack(raw);
      if (!parsed) setIssue('packInvalid');
      else if (parsed.issuedOn > today) setIssue('packFuture');
      else if (parsed.revision <= (installed?.revision ?? 0)) setIssue('packOlder');
      else setPreview(parsed);
    } catch {
      setIssue('packInvalid');
    } finally {
      setPicking(false);
    }
  }

  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w('importPack')}</Text>
    <Text style={formStyles.hint}>{w('packHelp')}</Text>
    {installed && <Text style={formStyles.detail}>{w('activePack')} · {installed.revision} · {date(language, installed.issuedOn, 'full')}</Text>}
    {preview && <View style={formStyles.block}>
      <Text style={formStyles.title}>{w('newPack')} · {preview.revision} · {date(language, preview.issuedOn, 'full')}</Text>
      <Text style={formStyles.detail}>{w('packEntries')} · {preview.entries.length}</Text>
      <Text style={formStyles.detail}>{w('packWithdrawn')} · {preview.withdrawn.length}</Text>
      {preview.entries.slice(0, 6).map((entry) => <Text key={entry.id} style={formStyles.hint}>{entry.title}</Text>)}
    </View>}
    {issue && <Text accessibilityLiveRegion="polite" style={formStyles.warning}>{w(issue)}</Text>}
    <View style={formStyles.wrap}>
      <Action label={w('choosePack')} onPress={() => { void choose(); }} disabled={picking || busy} secondary={Boolean(preview)} />
      <Action label={w('packPage')} secondary disabled={picking || busy} onPress={() => {
        setIssue(null);
        void Linking.openURL(packPage).catch(() => setIssue('sourceError'));
      }} />
      {preview && <Action label={w('confirmPack')} disabled={picking || busy} onPress={() => {
        void save(preview).then((ok) => { if (ok) close(); });
      }} />}
      <Action label={t(language, 'cancel')} secondary disabled={picking || busy} onPress={close} />
    </View>
  </View>;
}
