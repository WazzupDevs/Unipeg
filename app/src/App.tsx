import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator, AppState, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView,
  StyleSheet, Switch, Text, TextInput, View, type ViewStyle,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView, initialWindowMetrics } from 'react-native-safe-area-context';
import {
  forecast, initial, monthEnd, opening, parseExpense, scenarioEntries, shortEnd, termEnd, today,
  type Entry, type Language, type Preferences,
} from './budget';
import { TodayAgenda, VisitAgenda } from './VisitAgenda';
import { CampusWeekPreview } from './CampusWeekPreview';
import { BackupSettings, type RestoreResult } from './BackupSettings';
import { weekEvents } from './campusWeek';
import { CampusDiscover } from './CampusDiscover';
import { emptyCampus } from './campus';
import { publicPlaces, type CatalogPack } from './catalogPack';
import { campusWord } from './campusText';
import { readCatalog, readPreferences, readWorkspace, restoreSavedWorkspace, writeCatalog, writePreferences, writeWorkspace } from './storage';
import { forecastDay, localDay } from './ledger';
import { removeLedger, replaceLedger, undoLedger, type Workspace } from './ledgerState';
import { defaultPlanSelection, LedgerPicker, LedgerScreen, type PlanSelection } from './LedgerScreen';
import { Action, formStyles } from './ledgerControls';
import { word } from './ledgerText';
import { date, figure, money, t, unit } from './text';

const palette = {
  paper: '#F7F7F0', white: '#FFFFFF', ink: '#18251E', muted: '#58665D', line: '#E4E7DD',
  forest: '#183C2D', pine: '#23553E', mint: '#CFE3AE', pale: '#E7EFDE',
  danger: '#983F29', warning: '#FAEBE3', field: '#F1F3EB',
};
const languages: [Language, string][] = [['tr', 'Türkçe'], ['en', 'English'], ['de', 'Deutsch']];
const tabs = ['today', 'plan', 'discover', 'settings'] as const;
type Tab = typeof tabs[number];
type Result = ReturnType<typeof forecast>;

function Button({ title, onPress, primary = false, disabled = false }: {
  title: string; onPress: () => void; primary?: boolean; disabled?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
      style={({ pressed }) => [
        styles.button, primary ? styles.buttonLight : styles.buttonDark,
        pressed && styles.pressed, disabled && styles.disabled,
      ]}>
      <Text style={[styles.buttonText, primary ? styles.ink : styles.white]}>{title}</Text>
    </Pressable>
  );
}

function Brand({ language, demo }: { language: Language; demo: boolean }) {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.mark} accessibilityElementsHidden importantForAccessibility="no">
          <View style={[styles.markBar, { height: 8 }]} />
          <View style={[styles.markBar, { height: 13 }]} />
          <View style={[styles.markBar, { height: 18 }]} />
        </View>
        <Text style={styles.wordmark}>UniPeg</Text>
      </View>
      {demo && <View style={styles.sample}>
        <Text style={styles.sampleText}>{t(language, 'sample')}</Text>
      </View>}
    </View>
  );
}

function NavIcon({ tab, active }: { tab: Tab; active: boolean }) {
  const stroke = active ? palette.pine : palette.muted;
  if (tab === 'today') {
    return <View style={[styles.iconWallet, { borderColor: stroke }]}><View style={[styles.iconDot, { backgroundColor: stroke }]} /></View>;
  }
  if (tab === 'plan') {
    return <View style={styles.iconChart}>{[7, 12, 17].map((height) => <View key={height} style={{ height, width: 3, borderRadius: 2, backgroundColor: stroke }} />)}</View>;
  }
  if (tab === 'discover') {
    return <View style={[styles.iconCompass, { borderColor: stroke }]}>
      <View style={[styles.iconNeedle, { backgroundColor: stroke }]} />
    </View>;
  }
  return <View style={styles.iconSettings}>{[false, true].map((atRight) => (
    <View key={String(atRight)} style={[styles.iconTrack, { backgroundColor: stroke }]}>
      <View style={[styles.iconKnob, { backgroundColor: stroke }, atRight ? { right: 2 } : { left: 2 }]} />
    </View>
  ))}</View>;
}

function TabBar({ tab, setTab, language }: { tab: Tab; setTab: (tab: Tab) => void; language: Language }) {
  return (
    <View accessibilityRole="tablist" style={styles.tabs}>
      {tabs.map((item) => {
        const active = item === tab;
        return (
          <Pressable key={item} accessibilityRole="tab" accessibilityState={{ selected: active }}
            onPress={() => setTab(item)} style={styles.tab}>
            <View style={[styles.tabIcon, active && styles.tabIconActive]}><NavIcon tab={item} active={active} /></View>
            <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{item === 'discover' ? campusWord(language, 'discover') : t(language, item)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function EntryRow({ entry, language, last }: { entry: Entry; language: Language; last: boolean }) {
  const positive = entry.amount > 0;
  return (
    <View style={[styles.entry, !last && styles.entryLine]}>
      <View style={[styles.dateTile, positive && styles.dateTilePositive]}>
        <Text style={styles.dateTileText}>{date(language, entry.day)}</Text>
      </View>
      <View style={styles.entryText}>
        <Text style={styles.entryName}>{t(language, entry.kind)}</Text>
        <Text style={styles.caption}>{t(language, positive ? 'expected' : 'required')}</Text>
      </View>
      <Text style={[styles.entryAmount, positive && styles.positive]}>
        {positive ? '+' : '−'}{money(language, Math.abs(entry.amount))}
      </Text>
    </View>
  );
}

function EntryList({ entries, language }: { entries: readonly Entry[]; language: Language }) {
  return <View style={styles.entryList}>{entries.map((entry, index) => (
    <EntryRow key={entry.id} entry={entry} language={language} last={index === entries.length - 1} />
  ))}</View>;
}

function ShortfallNote({ result, language, onPress }: { result: Result; language: Language; onPress: () => void }) {
  if (!result.firstShortfall) return null;
  const shortfall = result.firstShortfall;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.risk, pressed && styles.pressed]}>
      <View style={styles.riskIcon}><Text style={styles.riskIconText}>!</Text></View>
      <View style={styles.entryText}>
        <Text style={styles.riskLabel}>{t(language, 'periodRisk')}</Text>
        <Text style={styles.riskAmount}>{date(language, shortfall.day)} · {money(language, shortfall.amount)}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

function TodayScreen({ prefs, entries, short, term, openExpense, openPlan, openTerm }: {
  prefs: Preferences; entries: Entry[]; short: Result; term: Result; openExpense: () => void; openPlan: () => void; openTerm: () => void;
}) {
  const language = prefs.language;
  const shortfall = short.firstShortfall;
  const shownAmount = shortfall?.amount ?? short.safeSpend;
  return (
    <>
      <View style={styles.titleBlock}>
        <Text accessibilityRole="header" style={styles.pageTitle}>{t(language, 'today')}</Text>
        <Text style={styles.pageSub}>{date(language, today, 'full')}</Text>
      </View>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>{t(language, shortfall ? 'shortfall' : 'safe')}</Text>
        <View style={styles.balanceAmount}>
          <Text style={[styles.balanceNumber, shownAmount >= 10000000 && styles.balanceNumberSmall]}>{figure(language, shownAmount)}</Text>
          <Text style={styles.balanceUnit}>{unit(language)}</Text>
        </View>
        <Text style={styles.balanceSub}>
          {shortfall ? date(language, shortfall.day, 'full') : `${t(language, 'through')} · ${date(language, shortEnd)}`}
        </Text>
        {!shortfall && short.safeSpend === 0 && <Text style={styles.balanceSub}>{t(language, 'covered')}</Text>}
        {prefs.expense > 0 &&
          <Text style={styles.balanceSub}>{t(language, 'simulated')} · {money(language, prefs.expense)}</Text>}
        <View style={styles.balanceRule} />
        <View style={styles.balanceAction}>
          <View style={styles.entryText}>
            <Text style={styles.balanceCaption}>{t(language, 'available')}</Text>
            <Text style={styles.onHand}>{money(language, opening)}</Text>
          </View>
          <Button title={t(language, prefs.expense > 0 ? 'editExpense' : 'tryExpense')} onPress={openExpense} primary />
        </View>
      </View>
      <Text style={styles.assumption}>{t(language, 'assumed')}</Text>
      {!shortfall && <ShortfallNote result={term} language={language} onPress={openTerm} />}
      <View style={styles.sectionHead}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>{t(language, 'upcoming')}</Text>
        <Pressable accessibilityRole="button" onPress={openPlan} style={styles.textButton}>
          <Text style={styles.linkText}>{t(language, 'all')}</Text>
        </Pressable>
      </View>
      <EntryList entries={entries.slice(0, 3)} language={language} />
    </>
  );
}

function BalanceChart({ entries, end, expense, language }: {
  entries: readonly Entry[]; end: typeof monthEnd | typeof termEnd; expense: number; language: Language;
}) {
  let balance = opening - expense;
  const points = [{ day: today, balance }];
  for (const entry of entries) {
    balance += entry.amount;
    points.push({ day: entry.day, balance });
  }
  const high = Math.max(...points.map((point) => point.balance), 0);
  const low = Math.min(...points.map((point) => point.balance), 0);
  const scale = 116 / Math.max(1, high - low);
  const baseline = Math.abs(low) * scale;
  const chartDescription = points.map((point) => `${date(language, point.day)} ${money(language, point.balance)}`).join(', ');
  return (
    <View style={styles.chartCard}>
      <Text style={styles.sectionTitle}>{t(language, 'cashFlow')}</Text>
      <View style={styles.chart} accessible accessibilityLabel={chartDescription}>
        <View style={[styles.chartLine, { bottom: baseline }]} />
        <View style={styles.chartColumns} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {points.map((point) => {
            const height = Math.max(2, Math.abs(point.balance) * scale);
            const bar: ViewStyle = {
              height, bottom: point.balance >= 0 ? baseline : baseline - height,
              backgroundColor: point.balance < 0 ? '#C7775F' : '#557C61',
            };
            return <View style={styles.chartColumn} key={point.day}><View style={[styles.chartBar, bar]} /></View>;
          })}
        </View>
      </View>
      <View style={styles.chartAxis}>
        <Text style={styles.caption}>{date(language, today)}</Text>
        <Text style={styles.caption}>{date(language, end)}</Text>
      </View>
    </View>
  );
}

function PlanScreen({ prefs, entries, setPeriod, disabled }: {
  prefs: Preferences; entries: Entry[]; setPeriod: (period: Preferences['period']) => void; disabled: boolean;
}) {
  const language = prefs.language;
  const end = prefs.period === 'month' ? monthEnd : termEnd;
  const scoped = entries.filter((entry) => entry.day <= end);
  const result = forecast(scoped, end, prefs.expense);
  return (
    <>
      <View style={styles.titleBlock}>
        <Text accessibilityRole="header" style={styles.pageTitle}>{t(language, 'plan')}</Text>
        <Text style={styles.pageSub}>{t(language, prefs.period === 'month' ? 'monthRange' : 'termRange')}</Text>
      </View>
      <View style={styles.segmented}>
        {(['month', 'term'] as const).map((period) => (
          <Pressable key={period} accessibilityRole="button" accessibilityState={{ selected: prefs.period === period }}
            disabled={disabled} onPress={() => setPeriod(period)} style={[styles.segment, prefs.period === period && styles.segmentActive]}>
            <Text style={styles.segmentText}>{t(language, period)}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.planSummary}>
        <Text style={styles.caption}>{t(language, 'finalBalance')}</Text>
        <Text style={styles.planBalance}>{money(language, result.balance)}</Text>
        <View style={styles.planMetrics}>
          <View style={styles.entryText}><Text style={styles.caption}>{t(language, 'income')}</Text><Text style={styles.metric}>{money(language, result.income)}</Text></View>
          <View style={styles.entryText}><Text style={styles.caption}>{t(language, 'outgoings')}</Text><Text style={styles.metric}>{money(language, result.outgoings)}</Text></View>
        </View>
        {result.firstShortfall && (
          <Text style={styles.planRisk}>
            {t(language, 'shortfall')} · {date(language, result.firstShortfall.day)} · {money(language, result.firstShortfall.amount)}
          </Text>
        )}
      </View>
      <BalanceChart entries={scoped} end={end} expense={prefs.expense} language={language} />
      <View style={styles.sectionHead}><Text accessibilityRole="header" style={styles.sectionTitle}>{t(language, 'entries')}</Text></View>
      <EntryList entries={scoped} language={language} />
      <Text style={styles.assumption}>{t(language, 'assumed')}</Text>
    </>
  );
}

function LanguageSettings({ prefs, save, disabled }: {
  prefs: Preferences; save: (value: Preferences) => Promise<boolean>; disabled: boolean;
}) {
  const language = prefs.language;
  return (
    <>
      <Text accessibilityRole="header" style={styles.sectionTitle}>{t(language, 'language')}</Text>
      <View style={styles.settingsGroup}>
        {languages.map(([value, label]) => (
          <Pressable key={value} accessibilityRole="radio" accessibilityState={{ checked: language === value }}
            onPress={() => { void save({ ...prefs, language: value }); }} disabled={disabled} style={styles.settingRow}>
            <Text style={styles.entryName}>{label}</Text>
            <View style={[styles.radio, language === value && styles.radioActive]} />
          </Pressable>
        ))}
      </View>
    </>
  );
}

function SettingsScreen({ prefs, save, disabled, exitDemo }: {
  prefs: Preferences; save: (value: Preferences) => Promise<boolean>; disabled: boolean; exitDemo: () => void;
}) {
  const language = prefs.language;
  return (
    <>
      <View style={styles.titleBlock}><Text accessibilityRole="header" style={styles.pageTitle}>{t(language, 'settings')}</Text></View>
      <LanguageSettings prefs={prefs} save={save} disabled={disabled} />
      <Action label={word(language, 'back')} onPress={exitDemo} disabled={disabled} />
      <View style={styles.sectionHead}><Text accessibilityRole="header" style={styles.sectionTitle}>{t(language, 'contents')}</Text></View>
      <View style={styles.settingsGroup}>
        <View style={styles.settingRow}><Text style={styles.entryName}>{t(language, 'currency')}</Text><Text style={styles.caption}>TRY</Text></View>
        <View style={styles.settingRow}>
          <View style={styles.entryText}><Text style={styles.entryName}>{t(language, 'delay')}</Text><Text style={styles.caption}>{t(language, 'delayHint')}</Text></View>
          <Switch accessibilityLabel={t(language, 'delay')} value={prefs.delayed} disabled={disabled}
            trackColor={{ false: palette.line, true: palette.pine }}
            onValueChange={(delayed) => { void save({ ...prefs, delayed }); }} />
        </View>
      </View>
      <Text style={styles.assumption}>{t(language, 'deviceOnly')}</Text>
      <Button title={t(language, 'reset')} disabled={disabled} onPress={() => { void save({ ...initial, language }); }} />
    </>
  );
}

function ExpenseSheet({ prefs, entries, close, save, saving, saveError }: {
  prefs: Preferences; entries: Entry[]; close: () => void; save: (value: Preferences) => Promise<boolean>; saving: boolean; saveError: boolean;
}) {
  const language = prefs.language;
  const [input, setInput] = useState(() => prefs.expense === 0 ? '' : String(prefs.expense / 100).replace('.', language === 'en' ? '.' : ','));
  const amount = parseExpense(input);
  const preview = amount === null ? null : forecast(entries, shortEnd, amount);
  const shortfall = preview?.firstShortfall;
  return (
    <Modal transparent animationType="slide" visible onRequestClose={close}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalWrap}>
        <Pressable accessibilityRole="button" accessibilityLabel={t(language, 'cancel')} onPress={close} style={styles.backdrop} />
        <SafeAreaView edges={['bottom']} style={styles.sheet}>
          <Text accessibilityRole="header" style={styles.sheetTitle}>{t(language, 'titleSheet')}</Text>
          <Text style={styles.caption}>{t(language, 'simulatedNote')}</Text>
          <Text style={styles.fieldLabel}>{t(language, 'field')}</Text>
          <View style={styles.field}>
            <TextInput value={input} onChangeText={setInput} accessibilityLabel={t(language, 'field')}
              maxLength={9} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={palette.muted} style={styles.input} />
            <Text style={styles.entryName}>{unit(language)}</Text>
          </View>
          <Text accessibilityLiveRegion="polite" style={[styles.sheetResult, (shortfall || amount === null) && styles.danger]}>
            {amount === null ? t(language, 'invalid') : shortfall
              ? `${t(language, 'shortfall')} · ${date(language, shortfall.day)} · ${money(language, shortfall.amount)}`
              : `${t(language, 'preview')} · ${money(language, preview?.safeSpend ?? 0)}`}
          </Text>
          {saveError && <Text accessibilityLiveRegion="polite" style={styles.danger}>{t(language, 'saveError')}</Text>}
          <Button title={t(language, 'apply')} disabled={amount === null || saving} onPress={() => {
            if (amount !== null) void save({ ...prefs, expense: amount }).then((ok) => { if (ok) close(); });
          }} />
          <Pressable accessibilityRole="button" onPress={close} style={styles.cancel}><Text style={styles.linkText}>{t(language, 'cancel')}</Text></Pressable>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default function App() {
  const [prefs, setPrefs] = useState<Preferences | null>(null);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [catalog, setCatalog] = useState<CatalogPack | null>(null);
  const [calendarDay, setCalendarDay] = useState(localDay);
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<Tab>('today');
  const [plan, setPlan] = useState<{ ledgerId: string; selection: PlanSelection } | null>(null);
  const [agenda, setAgenda] = useState<{ id?: string } | null>(null);
  const openAgenda = (id?: string) => { setAgenda({ id }); setTab('plan'); };
  const [discoverTarget, setDiscoverTarget] = useState<string | undefined>();
  const [discoverWeek, setDiscoverWeek] = useState(false);
  const switchTab = (next: Tab) => { setAgenda(null); setDiscoverTarget(undefined); setDiscoverWeek(false); setTab(next); };
  const revisit = (placeId: string) => { setAgenda(null); setDiscoverWeek(false); setDiscoverTarget(placeId); setTab('discover'); };
  const openCampusWeek = () => { setAgenda(null); setDiscoverTarget(undefined); setDiscoverWeek(true); setTab('discover'); };
  const [expenseOpen, setExpenseOpen] = useState(false);
  const saveLock = useRef(false);
  const scroll = useRef<ScrollView>(null);
  const scrollTop = useCallback(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, []);
  const language = prefs?.language ?? initial.language;
  const activeLedger = workspace?.ledgers.find((ledger) => ledger.id === workspace.active);
  const activePlan = plan && plan.ledgerId === activeLedger?.id ? plan.selection : defaultPlanSelection;
  const demo = workspace?.active === 'demo';
  const activeDay = activeLedger ? forecastDay(activeLedger, calendarDay) : calendarDay;
  const campusState = workspace?.campus;
  const campusPlaces = useMemo(() => publicPlaces(catalog, new Set(campusState?.places.map((place) => place.id))), [catalog, campusState]);
  const weeklyCount = useMemo(() => campusState?.selected
    ? weekEvents([...campusPlaces, ...campusState.places], campusState.selected, calendarDay).length : 0, [campusPlaces, campusState, calendarDay]);
  const hasUndo = Boolean(activeLedger && workspace?.undo && Object.hasOwn(workspace.undo, activeLedger.id));
  const load = useCallback(async () => {
    setLoadError(false);
    try {
      const [settings, budgetWorkspace, savedCatalog] = await Promise.all([readPreferences(), readWorkspace(), readCatalog().catch(() => null)]);
      setPrefs(settings);
      setWorkspace(budgetWorkspace);
      setCatalog(savedCatalog);
    } catch { setLoadError(true); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  useEffect(scrollTop, [tab, agenda, workspace?.active, scrollTop]);
  useEffect(() => {
    const refreshDay = () => setCalendarDay(localDay());
    const subscription = AppState.addEventListener('change', (state) => { if (state === 'active') refreshDay(); });
    const timer = setInterval(refreshDay, 60_000);
    return () => { subscription.remove(); clearInterval(timer); };
  }, []);

  const save = useCallback(async (next: Preferences) => {
    if (saveLock.current) return false;
    saveLock.current = true;
    setSaving(true);
    setSaveError(false);
    try {
      await writePreferences(next);
      setPrefs(next);
      return true;
    } catch {
      setSaveError(true);
      return false;
    } finally {
      saveLock.current = false;
      setSaving(false);
    }
  }, []);

  const saveWorkspace = useCallback(async (next: Workspace) => {
    if (saveLock.current) return false;
    saveLock.current = true;
    setSaving(true);
    setSaveError(false);
    try {
      await writeWorkspace(next);
      setWorkspace(next);
      return true;
    } catch {
      setSaveError(true);
      return false;
    } finally {
      saveLock.current = false;
      setSaving(false);
    }
  }, []);

  const restoreBackup = useCallback(async (next: Workspace, expected: Workspace): Promise<RestoreResult> => {
    if (saveLock.current) return 'failed';
    if (workspace !== expected) return 'changed';
    saveLock.current = true;
    setSaving(true);
    setSaveError(false);
    try {
      if (!await restoreSavedWorkspace(next, expected)) {
        setWorkspace(await readWorkspace());
        return 'changed';
      }
      setWorkspace(next);
      return 'saved';
    } catch {
      return 'failed';
    } finally {
      saveLock.current = false;
      setSaving(false);
    }
  }, [workspace]);

  const saveCatalog = useCallback(async (pack: CatalogPack) => {
    if (saveLock.current || pack.revision <= (catalog?.revision ?? 0) || pack.issuedOn > localDay()) return false;
    saveLock.current = true;
    setSaving(true);
    setSaveError(false);
    try {
      await writeCatalog(pack);
      setCatalog(pack);
      return true;
    } catch {
      setSaveError(true);
      return false;
    } finally {
      saveLock.current = false;
      setSaving(false);
    }
  }, [catalog]);

  const entries = useMemo(() => scenarioEntries(prefs?.delayed ?? false), [prefs?.delayed]);
  const short = useMemo(() => forecast(entries, shortEnd, prefs?.expense), [entries, prefs?.expense]);
  const term = useMemo(() => forecast(entries, termEnd, prefs?.expense), [entries, prefs?.expense]);
  const dataSettings = workspace && <View style={formStyles.block}>
    <Text accessibilityRole="header" style={styles.sectionTitle}>{word(language, 'dataSettings')}</Text>
    <BackupSettings language={language} workspace={workspace} disabled={saving} restore={restoreBackup} />
  </View>;
  const personalSettings = prefs && <LanguageSettings prefs={prefs} save={save} disabled={saving} />;

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView style={styles.shell} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Brand language={language} demo={demo} />
          {prefs && workspace ? (
            <>
              <ScrollView ref={scroll} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContents} keyboardShouldPersistTaps="handled">
                {saveError && !expenseOpen && <Text accessibilityLiveRegion="polite" style={styles.danger}>{t(language, 'saveError')}</Text>}
                {tab === 'discover' ? <CampusDiscover key={discoverTarget ?? (discoverWeek ? 'week' : 'list')} initialPlace={discoverTarget}
                  initialWeek={discoverWeek} state={campusState ?? emptyCampus} ledger={activeLedger}
                  publicCatalog={campusPlaces} pack={catalog} savePack={saveCatalog}
                  language={language} calendarDay={calendarDay} scrollTop={scrollTop} busy={saving}
                  save={(campus) => saveWorkspace({ ...workspace, campus })}
                  apply={async (next, visitId) => {
                    const ok = await saveWorkspace(replaceLedger(workspace, next));
                    if (ok) openAgenda(visitId);
                    return ok;
                  }}
                  openLedger={() => setTab('today')} /> : demo ? <>
                  {tab === 'today' && <TodayScreen prefs={prefs} entries={entries} short={short} term={term}
                    openExpense={() => { setSaveError(false); setExpenseOpen(true); }}
                    openPlan={() => setTab('plan')}
                    openTerm={() => { setTab('plan'); if (prefs.period !== 'term') void save({ ...prefs, period: 'term' }); }} />}
                  {tab === 'plan' && <PlanScreen prefs={prefs} entries={entries} disabled={saving}
                    setPeriod={(period) => { void save({ ...prefs, period }); }} />}
                  {tab === 'settings' && <SettingsScreen prefs={prefs} save={save} disabled={saving}
                    exitDemo={() => { void saveWorkspace({ ...workspace, active: null }); }} />}
                </> : <>
                  {activeLedger && tab === 'plan' && agenda ? <VisitAgenda key={`${activeLedger.id}-${agenda.id ?? 'list'}`}
                    ledger={activeLedger} current={activeDay} language={language} busy={saving} initialId={agenda.id} scrollTop={scrollTop}
                    save={(next) => saveWorkspace(replaceLedger(workspace, next))}
                    undo={hasUndo ? () => saveWorkspace(undoLedger(workspace, activeLedger.id)) : undefined}
                    backToBudget={() => setAgenda(null)} discover={() => switchTab('discover')} revisit={revisit} /> : activeLedger
                    ? <LedgerScreen key={`${activeLedger.id}-${tab}`} ledger={activeLedger} tab={tab}
                      current={activeDay} language={language} busy={saving} scrollTop={scrollTop}
                      openAgenda={openAgenda} planSelection={activePlan}
                      onPlanChange={(selection) => setPlan({ ledgerId: activeLedger.id, selection })}
                      settings={tab === 'settings' ? personalSettings : undefined}
                      daily={tab === 'today' && <>
                        <TodayAgenda ledger={activeLedger} current={activeDay} language={language}
                          openAgenda={openAgenda} discover={() => switchTab('discover')} />
                        {campusState?.selected && <CampusWeekPreview language={language} today={calendarDay} count={weeklyCount} open={openCampusWeek} />}
                      </>}
                      onSave={(value) => saveWorkspace(replaceLedger(workspace, value))}
                      canUndo={hasUndo}
                      onUndo={() => saveWorkspace(undoLedger(workspace, activeLedger.id))}
                      onSwitch={() => { void saveWorkspace({ ...workspace, active: null }); }}
                      onDelete={() => { void saveWorkspace(removeLedger(workspace, activeLedger.id)); }} />
                    : tab === 'settings' ? <>
                      <Text accessibilityRole="header" style={formStyles.heading}>{t(language, 'settings')}</Text>
                      {personalSettings}
                    </> : <LedgerPicker workspace={workspace} language={language} current={calendarDay} busy={saving} scrollTop={scrollTop}
                      discover={tab === 'today' ? () => switchTab('discover') : undefined}
                      onOpen={(active) => { void saveWorkspace({ ...workspace, active }).then((ok) => { if (ok) setTab('today'); }); }}
                      onCreate={(value) => saveWorkspace(replaceLedger(workspace, value)).then((ok) => {
                        if (ok) setTab('today');
                        return ok;
                      })} />}
                </>}
                {tab === 'settings' && dataSettings}
              </ScrollView>
              <TabBar tab={tab} language={language} setTab={switchTab} />
              {demo && expenseOpen && <ExpenseSheet prefs={prefs} entries={entries} save={save} saving={saving} saveError={saveError}
                close={() => setExpenseOpen(false)} />}
            </>
          ) : (
            <View style={styles.state}>
              {!loadError && <ActivityIndicator color={palette.pine} />}
              <Text style={styles.pageSub}>{t(language, loadError ? 'readError' : 'loading')}</Text>
              {loadError && <Button title={t(language, 'retry')} onPress={() => { void load(); }} />}
            </View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: palette.paper },
  shell: { flex: 1, width: '100%', maxWidth: 540, alignSelf: 'center' },
  header: { paddingHorizontal: 22, paddingVertical: 14, minHeight: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  mark: { width: 32, height: 32, borderRadius: 10, backgroundColor: palette.forest, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 7, gap: 2 },
  markBar: { width: 3, borderRadius: 2, backgroundColor: palette.mint },
  wordmark: { fontSize: 24, fontWeight: '800', color: palette.ink, letterSpacing: -1.05 },
  sample: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 14, backgroundColor: palette.pale },
  sampleText: { fontSize: 11, fontWeight: '700', color: palette.forest },
  scrollContents: { paddingHorizontal: 22, paddingBottom: 16, gap: 12 },
  titleBlock: { marginTop: 4, marginBottom: 2, gap: 2 },
  pageTitle: { color: palette.ink, fontSize: 35, fontWeight: '800', letterSpacing: -1.55 },
  pageSub: { color: palette.muted, fontSize: 14, fontWeight: '500' },
  balanceCard: { backgroundColor: palette.forest, borderRadius: 24, paddingHorizontal: 20, paddingVertical: 19, gap: 4 },
  balanceLabel: { color: '#DAE7D7', fontSize: 14, fontWeight: '600' },
  balanceAmount: { flexDirection: 'row', alignItems: 'baseline', gap: 7, flexWrap: 'wrap' },
  balanceNumber: { color: palette.white, fontSize: 58, fontWeight: '800', letterSpacing: -2.6, fontVariant: ['tabular-nums'] },
  balanceNumberSmall: { fontSize: 39, letterSpacing: -1 },
  balanceUnit: { color: palette.mint, fontSize: 24, fontWeight: '800' },
  balanceSub: { color: '#DAE7D7', fontSize: 12, fontWeight: '500' },
  balanceRule: { height: 1, backgroundColor: '#416252', marginTop: 10, marginBottom: 7 },
  balanceAction: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12 },
  balanceCaption: { color: '#DAE7D7', fontSize: 11, fontWeight: '600' },
  onHand: { color: palette.white, fontSize: 17, fontWeight: '700' },
  button: { minHeight: 44, borderRadius: 12, paddingHorizontal: 15, paddingVertical: 10, alignItems: 'center', justifyContent: 'center' },
  buttonLight: { backgroundColor: palette.mint },
  buttonDark: { backgroundColor: palette.forest },
  buttonText: { fontSize: 14, fontWeight: '800', textAlign: 'center' },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.45 },
  ink: { color: palette.ink },
  white: { color: palette.white },
  positive: { color: palette.pine },
  danger: { color: palette.danger },
  assumption: { color: palette.muted, fontSize: 12, lineHeight: 17 },
  risk: { backgroundColor: palette.warning, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 10 },
  riskIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#F0D6C7', alignItems: 'center', justifyContent: 'center' },
  riskIconText: { color: palette.danger, fontWeight: '800', fontSize: 16 },
  riskLabel: { color: palette.danger, fontSize: 11, fontWeight: '700' },
  riskAmount: { color: palette.ink, fontSize: 14, fontWeight: '800' },
  chevron: { fontSize: 23, lineHeight: 26, color: palette.danger, paddingHorizontal: 3 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', columnGap: 10, marginTop: 3 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: palette.ink, letterSpacing: -0.25, flexShrink: 1 },
  textButton: { minHeight: 38, paddingLeft: 6, alignItems: 'center', justifyContent: 'center' },
  linkText: { color: palette.pine, fontSize: 13, fontWeight: '800' },
  entryList: { paddingHorizontal: 12, borderRadius: 16, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line },
  entry: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, gap: 10, minHeight: 54 },
  entryLine: { borderBottomWidth: 1, borderBottomColor: palette.line },
  dateTile: { minWidth: 48, minHeight: 31, borderRadius: 8, paddingHorizontal: 4, backgroundColor: palette.field, alignItems: 'center', justifyContent: 'center' },
  dateTilePositive: { backgroundColor: palette.pale },
  dateTileText: { color: palette.pine, fontSize: 10, fontWeight: '800' },
  entryText: { flex: 1, gap: 2 },
  entryName: { fontSize: 14, fontWeight: '700', color: palette.ink },
  caption: { fontSize: 12, color: palette.muted, lineHeight: 17 },
  entryAmount: { fontSize: 14, fontWeight: '800', color: palette.ink, fontVariant: ['tabular-nums'] },
  tabs: { flexDirection: 'row', borderTopWidth: 1, borderColor: palette.line, backgroundColor: palette.paper, paddingVertical: 5, paddingHorizontal: 14 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 50, gap: 3 },
  tabIcon: { width: 44, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  tabIconActive: { backgroundColor: palette.pale },
  tabLabel: { color: palette.muted, fontSize: 11, fontWeight: '600' },
  tabLabelActive: { color: palette.pine, fontWeight: '800' },
  iconWallet: { width: 17, height: 13, borderRadius: 4, borderWidth: 1.7, justifyContent: 'center', alignItems: 'flex-end', paddingRight: 2 },
  iconDot: { width: 3, height: 3, borderRadius: 2 },
  iconChart: { height: 17, flexDirection: 'row', alignItems: 'flex-end', gap: 2 },
  iconCompass: { width: 17, height: 17, borderRadius: 9, borderWidth: 1.7, alignItems: 'center', justifyContent: 'center' },
  iconNeedle: { width: 4, height: 9, borderRadius: 2, transform: [{ rotate: '40deg' }] },
  iconSettings: { gap: 5 },
  iconTrack: { height: 1.5, width: 16, position: 'relative' },
  iconKnob: { position: 'absolute', top: -1.5, width: 5, height: 5, borderRadius: 2.5 },
  segmented: { flexDirection: 'row', backgroundColor: palette.field, borderRadius: 13, padding: 3 },
  segment: { flex: 1, paddingVertical: 11, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  segmentActive: { backgroundColor: palette.white },
  segmentText: { color: palette.ink, fontSize: 13, fontWeight: '700' },
  planSummary: { borderRadius: 16, borderWidth: 1, borderColor: palette.line, backgroundColor: palette.white, padding: 14, gap: 3 },
  planBalance: { fontSize: 34, fontWeight: '800', color: palette.ink, letterSpacing: -1.2 },
  planMetrics: { flexDirection: 'row', gap: 10, marginTop: 8 },
  metric: { color: palette.ink, fontWeight: '800', fontSize: 16 },
  planRisk: { marginTop: 9, fontSize: 13, fontWeight: '700', color: palette.danger },
  chartCard: { borderRadius: 16, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, padding: 13, gap: 6 },
  chart: { position: 'relative', height: 120, marginTop: 4 },
  chartLine: { backgroundColor: palette.line, position: 'absolute', left: 0, right: 0, height: 1 },
  chartColumns: { flex: 1, flexDirection: 'row', gap: 5, paddingHorizontal: 5 },
  chartColumn: { flex: 1, position: 'relative', alignItems: 'center' },
  chartBar: { width: '70%', maxWidth: 26, position: 'absolute', borderRadius: 4 },
  chartAxis: { flexDirection: 'row', justifyContent: 'space-between' },
  settingsGroup: { borderRadius: 16, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, paddingHorizontal: 13 },
  settingRow: { minHeight: 49, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  radio: { borderRadius: 10, borderWidth: 1, borderColor: palette.muted, width: 15, height: 15 },
  radioActive: { borderWidth: 4, borderColor: palette.pine },
  state: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 22 },
  modalWrap: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: '#12231887' },
  sheet: { width: '100%', maxWidth: 540, backgroundColor: palette.paper, padding: 21, borderTopLeftRadius: 23, borderTopRightRadius: 23, gap: 8 },
  sheetTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.65, color: palette.ink },
  fieldLabel: { marginTop: 6, fontSize: 13, fontWeight: '700', color: palette.ink },
  field: { backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, borderRadius: 12, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, minHeight: 50, color: palette.ink, fontSize: 24, fontWeight: '700' },
  sheetResult: { minHeight: 32, color: palette.pine, fontWeight: '700', fontSize: 13, marginTop: 3 },
  cancel: { minHeight: 40, alignItems: 'center', justifyContent: 'center' },
});
