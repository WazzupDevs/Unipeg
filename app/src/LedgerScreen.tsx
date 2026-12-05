import React, { useEffect, useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import type { Language } from './budget';
import { agendaWord } from './agendaText';
import {
  analyze, dailyRoom, horizon, isCredit, maximumPlans, maximumRules, monthlyGaps, occurrences, periods, remainingCard, yearEnd,
  type Analysis, type Day, type Ledger, type Occurrence, type Period,
} from './ledger';
import type { Workspace } from './ledgerState';
import { Action, Choices, formStyles } from './ledgerControls';
import { LedgerSettings, OccurrenceForm, PostedForm, RuleForm, TrialForm, TrialRisk } from './ledgerForms';
import { LedgerSetup } from './ledgerSetup';
import { PlanComparison, PlanComparisonExample } from './PlanComparison';
import { RecordCashExpense, RoomExplanation, SpendingOptions } from './SpendingDecision';
import { CardHistory, RecordCardExpense, WeeklySpending, WeeklyTargets } from './CardAndWeekly';
import { availablePlanEntries } from './planComparison';
import { ledgerMoney, word } from './ledgerText';
import { date, t } from './text';

type LanguageProps = { language: Language };
type Panel = 'today' | 'plan' | 'settings';
type Editor = { type: 'settings' | 'rule' | 'trial' | 'compare' | 'alternatives' | 'explain' | 'record' | 'recordCard' | 'weekly' } | { type: 'occurrence'; item: Occurrence } |
  { type: 'choosePosted'; credit: boolean } | { type: 'posted'; credit: boolean; item: Occurrence | null };

export function LedgerPicker({ workspace, language, current, busy, onOpen, onCreate, scrollTop }: LanguageProps & {
  workspace: Workspace; current: Day; busy: boolean; onOpen: (id: string) => void; onCreate: (ledger: Ledger) => Promise<boolean>;
  scrollTop: () => void;
}) {
  const [creating, setCreating] = useState(false);
  const [exampleOpen, setExampleOpen] = useState(false);
  if (creating) return <LedgerSetup language={language} current={current} busy={busy} scrollTop={scrollTop}
    save={(ledger) => { void onCreate(ledger).then((saved) => { if (saved) setCreating(false); }); }}
    cancel={() => setCreating(false)} />;
  if (exampleOpen) return <PlanComparisonExample language={language} close={() => { setExampleOpen(false); scrollTop(); }} />;
  return <View style={formStyles.block}>
    <Text accessibilityRole="header" style={formStyles.heading}>{word(language, 'switch')}</Text>
    <Text style={formStyles.hint}>{word(language, 'onlyDevice')}</Text>
    {workspace.ledgers.map((ledger) => (
      <Action key={ledger.id} label={`${ledger.name} · ${ledger.currency}`} disabled={busy} onPress={() => onOpen(ledger.id)} />
    ))}
    <Action label={word(language, 'start')} disabled={busy || workspace.ledgers.length >= maximumPlans} onPress={() => setCreating(true)} />
    <Action label={word(language, 'compareDemo')} disabled={busy} secondary onPress={() => { setExampleOpen(true); scrollTop(); }} />
    <Action label={word(language, 'sample')} disabled={busy} secondary onPress={() => onOpen('demo')} />
  </View>;
}

function GapDetails({ result, ledger, language }: LanguageProps & { result: Analysis; ledger: Ledger }) {
  const show = (amount: number) => ledgerMoney(language, amount, ledger.currency);
  const possible = result.firstPossible, certain = result.firstCertain;
  return <>
    {result.missing.length > 0 && (
      <View style={formStyles.block}>
        <Text style={formStyles.warning}>{word(language, 'missing')} · {result.missing.length}</Text>
        {result.missing.slice(0, 5).map(({ id, name, reason }) => (
          <Text key={id} style={formStyles.hint}>
            {name} · {word(language, reason === 'date' ? 'missingDate' : reason === 'amount' ? 'missingAmount' : 'overdue')}
          </Text>
        ))}
      </View>
    )}
    {possible && <Text style={formStyles.warning}>{word(language, 'possible')} · {date(language, possible.day, 'full')} · {show(possible.amount)}</Text>}
    {certain && <Text style={formStyles.warning}>{word(language, 'certain')} · {date(language, certain.day, 'full')} · {show(certain.amount)}</Text>}
    {result.largest && <Text style={formStyles.hint}>
      {word(language, 'peak')} · {date(language, result.largest.day, 'full')} · {show(result.largest.amount)}
    </Text>}
  </>;
}

function TransactionList({ result, end, language, ledger, edit }: LanguageProps & {
  result: Analysis; end: Day; ledger: Ledger; edit: (item: Occurrence) => void;
}) {
  const [shown, setShown] = useState(30);
  const cardVisits = new Set(ledger.cardPurchases?.map((item) => item.visitRuleId).filter(Boolean));
  const entries = result.entries.filter((item) => (!item.date || item.date <= end) &&
    (!item.visit || (item.terms.amount !== 0 && !cardVisits.has(item.ruleId))));
  return <View style={formStyles.block}>
    <Text accessibilityRole="header" style={formStyles.title}>{t(language, 'entries')}</Text>
    {entries.length === 0 && <Text style={formStyles.hint}>{word(language, 'budgetEmpty')}</Text>}
    {entries.slice(0, shown).map((item) => {
      const { amount, kind } = item.terms;
      const amountLabel = amount === null ? word(language, 'unknown') :
        `${isCredit(kind) ? '+' : '−'}${ledgerMoney(language, amount, ledger.currency)}`;
      const status = item.visit?.canceledOn && item.status === 'planned' ? 'skipped' : item.status;
      const tag = status === 'planned' && item.terms.assumed ? word(language, 'assumption') : word(language, status);
      const label = `${item.terms.name} · ${amountLabel}\n${item.date ? date(language, item.date, 'full') : word(language, 'missingDate')} · ${tag}`;
      return <Action key={item.id} label={label} onPress={() => edit(item)} secondary />;
    })}
    {entries.length > shown && <Action label={word(language, 'more')} onPress={() => setShown(shown + 30)} secondary />}
  </View>;
}

function MonthlyEvidence({ result, ledger, language }: LanguageProps & { result: Analysis; ledger: Ledger }) {
  const months = monthlyGaps(result).filter((item) => item.peak > 0);
  if (!months.length) return null;
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.title}>{word(language, 'needed')}</Text>
    <Text style={formStyles.hint}>{word(language, 'needHint')}</Text>
    {months.map((item) => (
      <Text key={item.month} style={formStyles.detail}>
        {item.month} · {word(language, 'peak')} {ledgerMoney(language, item.peak, ledger.currency)}
        {' · '}{word(language, 'needed')} {ledgerMoney(language, item.extra, ledger.currency)}
      </Text>
    ))}
  </View>;
}

function SavingsEvidence({ ledger, result, current, language }: LanguageProps & { ledger: Ledger; result: Analysis; current: Day }) {
  if (!ledger.savings) return null;
  if (ledger.savings.until < current) return <Text style={formStyles.warning}>{word(language, 'savingsExpired')}</Text>;
  const display = dailyRoom(result).slice(0, 7);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.title}>{word(language, 'savingsDays')}</Text>
    <Text style={formStyles.hint}>{word(language, 'savings')} · {ledgerMoney(language, ledger.savings.amount, ledger.currency)} · {date(language, ledger.savings.until, 'full')}</Text>
    {display.map((item) => (
      <Text key={item.day} style={formStyles.detail}>
        {date(language, item.day)} · {ledgerMoney(language, item.amount, ledger.currency)} · {word(language, 'savingsAllocation')} {ledgerMoney(language, item.reserved, ledger.currency)}
      </Text>
    ))}
  </View>;
}

function MinimumPlan({ result, minimum, ledger, language }: LanguageProps & { result: Analysis; minimum: Analysis; ledger: Ledger }) {
  if (!result.firstPossible || result.available === null) return null;
  const start = result.days[0]?.day, end = result.days.at(-1)?.day;
  const flexible = result.entries.filter((item) => item.status === 'planned' && !item.visit?.canceledOn && item.terms.kind === 'flexible' &&
    start && end && item.date && item.date >= start && item.date <= end && item.terms.amount);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.title}>{word(language, 'minPlan')}</Text>
    <Text style={formStyles.hint}>{word(language, 'minHint')}</Text>
    {flexible.length > 0 && <>
      <Text style={formStyles.detail}>{word(language, 'flexList')}</Text>
      {flexible.slice(0, 5).map((item) => <Text key={item.id} style={formStyles.hint}>
        {item.terms.name} · {date(language, item.date!)} · {ledgerMoney(language, item.terms.amount, ledger.currency)}
      </Text>)}
    </>}
    {ledger.savings && <Text style={formStyles.hint}>{word(language, 'minSavings')}</Text>}
    {minimum.covered && <Text style={formStyles.detail}>{t(language, 'covered')}</Text>}
    <GapDetails result={minimum} ledger={ledger} language={language} />
  </View>;
}

function PickPosted({ ledger, current, language, credit, onPick, cancel }: LanguageProps & {
  ledger: Ledger; current: Day; credit: boolean; onPick: (item: Occurrence | null) => void; cancel: () => void;
}) {
  const [shown, setShown] = useState(10);
  const entries = useMemo(() => occurrences(ledger, yearEnd(current)).filter((item) => item.status === 'planned' && !item.visit?.canceledOn &&
    isCredit(item.terms.kind) === credit && (!item.date || item.date <= yearEnd(current))), [ledger, current, credit]);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{word(language, 'chooseActual')}</Text>
    <Text style={formStyles.hint}>{word(language, 'pickExisting')}</Text>
    {entries.slice(0, shown).map((item) => (
      <Action key={item.id} label={`${item.terms.name} · ${ledgerMoney(language, item.terms.amount, ledger.currency)}${item.date ? ` · ${date(language, item.date, 'full')}` : ''}`}
        secondary onPress={() => onPick(item)} />
    ))}
    {entries.length > shown && <Action label={word(language, 'more')} secondary onPress={() => setShown(shown + 10)} />}
    <Action label={word(language, 'logNew')} disabled={ledger.rules.length >= maximumRules} onPress={() => onPick(null)} />
    <Action label={t(language, 'cancel')} secondary onPress={cancel} />
  </View>;
}

export function LedgerScreen({ ledger, tab, current, language, busy, onSave, canUndo, onUndo, onSwitch, onDelete, scrollTop, daily, openAgenda }: LanguageProps & {
  ledger: Ledger; tab: Panel; current: Day; busy: boolean;
  onSave: (value: Ledger) => Promise<boolean>; onSwitch: () => void; onDelete: () => void; scrollTop: () => void;
  canUndo: boolean; onUndo: () => Promise<boolean>; daily?: React.ReactNode; openAgenda?: (id?: string) => void;
}) {
  const [editor, setEditor] = useState<Editor | null>(null);
  const [period, setPeriod] = useState<Period>('month');
  const [useExpected, setUseExpected] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [notice, setNotice] = useState<'expenseRecorded' | 'alternativeSaved' | 'undone' | null>(null);
  useEffect(scrollTop, [editor, scrollTop]);
  const selectedPeriod = tab === 'today' ? 'short' : period;
  const nextPayment = useMemo(() => tab === 'today' && !editor ? availablePlanEntries(ledger, current)
    .find((entry) => entry.date && entry.date >= current && !isCredit(entry.terms.kind) && entry.terms.amount !== 0) : null, [tab, editor, ledger, current]);
  const end = useMemo(() => horizon(ledger, current, selectedPeriod), [ledger, current, selectedPeriod]);
  const result = useMemo(() => end ? analyze(ledger, current, end, { useExpected, trial: null }) : null, [ledger, current, end, useExpected]);
  const minimum = useMemo(() => result?.firstPossible && end
    ? analyze(ledger, current, end, { useExpected, keepFlexible: false, trial: null }) : null, [ledger, current, end, useExpected, result]);
  const longer = useMemo(() => {
    const longerEnd = horizon(ledger, current, 'term') ?? yearEnd(current);
    return tab === 'today' && end && longerEnd > end
      ? analyze(ledger, current, longerEnd, { useExpected, trial: null }) : null;
  }, [ledger, current, end, useExpected, tab]);
  const reservePlan = useMemo(() => tab === 'today' && !editor && ledger.savings && ledger.savings.until >= current
    ? analyze(ledger, current, ledger.savings.until, { useExpected, trial: null }) : null, [tab, editor, ledger, current, useExpected]);
  const simulationEnd = tab === 'today' ? yearEnd(current) : end ?? yearEnd(current);
  const comparison = useMemo(() => {
    if (!ledger.trial || ledger.trial.day !== current || editor || tab === 'settings') return null;
    return {
      baseline: result && end === simulationEnd ? result : analyze(ledger, current, simulationEnd, { useExpected, trial: null }),
      simulation: analyze(ledger, current, simulationEnd, { useExpected }),
    };
  }, [ledger, current, end, result, simulationEnd, editor, tab, useExpected]);
  const remaining = remainingCard(ledger);
  const show = (amount: number | null) => ledgerMoney(language, amount, ledger.currency);
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const missing = result && (result.available === null || result.missing.length > 0);
  const firstGap = missing ? null : result?.firstPossible;
  const heading = tab === 'plan' ? t(language, 'finalBalance') : missing ? w('missingTitle') :
    firstGap ? w('possible') : t(language, 'safe');
  const openEditor = (next: Editor) => { setNotice(null); setEditor(next); };
  const onToday = tab === 'today';
  const canRecord = ledger.trial?.day === current;
  const recordType = ledger.trial?.method === 'card' ? 'recordCard' : 'record';
  const recordLabel = w(recordType === 'recordCard' ? 'recordCard' : 'logTrial');
  const form = { ledger, language, current, busy, cancel: () => setEditor(null), save: (value: Ledger) => {
    void onSave(value).then((ok) => {
      if (!ok) return;
      if (editor?.type === 'record' || editor?.type === 'recordCard') setNotice('expenseRecorded');
      if (editor?.type === 'alternatives') setNotice('alternativeSaved');
      setEditor(null);
    });
  } };

  if (editor?.type === 'settings') return <LedgerSettings {...form} />;
  if (editor?.type === 'rule') return <RuleForm {...form} />;
  if (editor?.type === 'occurrence') return <OccurrenceForm {...form} item={editor.item} />;
  if (editor?.type === 'trial') return <TrialForm {...form} useExpected={useExpected} />;
  if (editor?.type === 'compare') return <PlanComparison {...form} useExpected={useExpected} close={form.cancel} />;
  if (editor?.type === 'alternatives') return <SpendingOptions {...form} useExpected={useExpected} />;
  if (editor?.type === 'record') return <RecordCashExpense {...form} />;
  if (editor?.type === 'recordCard') return <RecordCardExpense {...form} />;
  if (editor?.type === 'weekly') return <WeeklyTargets {...form} />;
  if (editor?.type === 'explain' && result) return <RoomExplanation ledger={ledger} language={language} useExpected={useExpected}
    result={result} close={form.cancel} />;
  if (editor?.type === 'posted') return <PostedForm {...form} item={editor.item} credit={editor.credit}
    cancel={() => setEditor({ type: 'choosePosted', credit: editor.credit })} />;
  if (editor?.type === 'choosePosted') return <PickPosted ledger={ledger} current={current} language={language} credit={editor.credit}
    onPick={(item) => setEditor({ type: 'posted', item, credit: editor.credit })} cancel={form.cancel} />;
  return <View style={formStyles.block}>
    <Text accessibilityRole="header" style={formStyles.heading}>{t(language, tab)}</Text>
    <Text style={formStyles.hint}>{ledger.name} · {ledger.currency} · {date(language, current, 'full')}</Text>
    {tab === 'plan' && openAgenda && <View style={formStyles.wrap}><Action label={agendaWord(language, 'agenda')} onPress={() => openAgenda()} secondary /></View>}
    {notice && <Text accessibilityLiveRegion="polite" style={formStyles.detail}>{w(notice)}</Text>}
    {canUndo && <View style={formStyles.wrap}>
      <Action label={w('undoChange')} disabled={busy} secondary onPress={() => {
        void onUndo().then((ok) => {
          if (ok) { setNotice('undone'); scrollTop(); }
        });
      }} />
    </View>}
    {tab === 'settings'
      ? <>
        <Action label={w('details')} disabled={busy} onPress={() => openEditor({ type: 'settings' })} />
        <Action label={w('weeklyAdd')} disabled={busy} onPress={() => openEditor({ type: 'weekly' })} secondary />
        <Action label={w('switch')} disabled={busy} onPress={onSwitch} secondary />
        {ledger.rules.filter((rule) => rule.stopFrom !== null).map((rule) => (
          <View key={rule.id} style={formStyles.case}>
            <Text style={formStyles.hint}>{rule.name} · {w('stopped')} · {date(language, rule.stopFrom!, 'full')}</Text>
            <Action label={w('resumeSeries')} disabled={busy} secondary onPress={() => {
              void onSave({ ...ledger, rules: ledger.rules.map((item) => item.id === rule.id ? { ...item, stopFrom: null } : item) });
            }} />
          </View>
        ))}
        {remaining !== null && <Text style={formStyles.hint}>{w('cardAvailable')} · {show(remaining)}</Text>}
        <Text style={formStyles.hint}>{w('onlyDevice')}</Text>
        {confirmDelete
          ? <>
            <Text style={formStyles.warning}>{w('deletePrompt')}</Text>
            <View style={formStyles.wrap}>
              <Action label={w('delete')} disabled={busy} onPress={onDelete} />
              <Action label={t(language, 'cancel')} onPress={() => setConfirmDelete(false)} secondary />
            </View>
          </>
          : <Action label={w('delete')} disabled={busy} onPress={() => setConfirmDelete(true)} secondary />}
      </>
      : <>
        {tab === 'plan' && <Choices label={t(language, 'plan')} options={periods.map((item) => [item, w(item)] as const)} value={period} onChange={setPeriod} />}
        {result && end
          ? <>
            <View style={[formStyles.case, onToday && formStyles.hero]}>
              <Text style={[formStyles.title, onToday && formStyles.heroTitle]}>{heading}</Text>
              {!(onToday && missing) && <Text style={[formStyles.amount, onToday && formStyles.heroAmount]}>
                {show(onToday ? firstGap?.amount ?? result.safe : result.closing)}
              </Text>}
              <Text style={[formStyles.hint, onToday && formStyles.heroDetail]}>
                {firstGap && onToday ? date(language, firstGap.day, 'full') : `${t(language, 'through')} · ${date(language, end, 'full')}`}
              </Text>
              {onToday && <Text style={[formStyles.detail, formStyles.heroDetail]}>{w('cashNow')} · {show(result.available)}</Text>}
              {onToday && nextPayment?.date && <Text style={[formStyles.detail, formStyles.heroDetail]}>
                {w('nextPayment')} · {nextPayment.terms.name} · {date(language, nextPayment.date)} · {show(nextPayment.terms.amount)}
              </Text>}
              {result.covered && result.safe === 0 && <Text style={[formStyles.hint, onToday && formStyles.heroDetail]}>{t(language, 'covered')}</Text>}
              {tab === 'plan' && <Text style={formStyles.detail}>
                {t(language, 'income')} {show(result.income)} · {t(language, 'outgoings')} {show(result.outgoings)}
              </Text>}
              {onToday && result.available === null && <Action label={w('opening')} secondary onPress={() => openEditor({ type: 'settings' })} />}
              {result.reserved > 0 && <Text style={[formStyles.hint, onToday && formStyles.heroDetail]}>{w('savingsScheduled')} · {show(result.reserved)}</Text>}
              <Text style={[formStyles.hint, onToday && formStyles.heroDetail]}>{result.expected > 0 ? w('projected') : w('projections')}</Text>
              {onToday
                ? <View style={formStyles.wrap}>
                  {canRecord && <Action label={recordLabel} secondary disabled={busy} onPress={() => openEditor({ type: recordType })} />}
                  <Action label={t(language, ledger.trial ? 'editExpense' : 'tryExpense')} secondary onPress={() => openEditor({ type: 'trial' })} />
                  <Action label={w('explainRoom')} secondary onPress={() => openEditor({ type: 'explain' })} />
                </View>
                : <GapDetails result={result} ledger={ledger} language={language} />}
            </View>
            {onToday && daily}
            <View style={formStyles.wrap}>
              <Action label={w('compareOptions')} onPress={() => openEditor({ type: 'alternatives' })} />
              <Action label={w('compareChange')} secondary onPress={() => openEditor({ type: 'compare' })} />
            </View>
            {onToday && <View style={formStyles.wrap}>
              <Action label={w('logIncome')} secondary onPress={() => openEditor({ type: 'choosePosted', credit: true })} />
              <Action label={w('logPayment')} secondary onPress={() => openEditor({ type: 'choosePosted', credit: false })} />
            </View>}
            {onToday && (result.missing.length > 0 || result.firstPossible) && <View style={formStyles.case}>
              <GapDetails result={result} ledger={ledger} language={language} />
            </View>}
            {longer?.firstPossible && !result.firstPossible && <View style={formStyles.case}>
              <Text style={formStyles.title}>{t(language, 'periodRisk')}</Text>
              <GapDetails result={longer} language={language} ledger={ledger} />
            </View>}
            <View style={formStyles.wrap}>
              <Action label={useExpected ? w('compare') : w('include')} selected={!useExpected} onPress={() => setUseExpected(!useExpected)} secondary />
              <Action label={w('add')} disabled={ledger.rules.length >= maximumRules} onPress={() => openEditor({ type: 'rule' })} />
              {!onToday && <Action label={t(language, 'tryExpense')} onPress={() => openEditor({ type: 'trial' })} secondary />}
            </View>
            {ledger.trial && <View style={formStyles.case}>
              <Text style={formStyles.title}>{w('trialSaved')} · {show(ledger.trial.amount)}</Text>
              {!onToday && canRecord && <Action label={recordLabel} disabled={busy}
                onPress={() => openEditor({ type: recordType })} />}
              {comparison
                ? <>
                  {ledger.trial.method === 'card' && ledger.trial.due && <Text style={formStyles.hint}>{w('due')} · {date(language, ledger.trial.due, 'full')}</Text>}
                  <TrialRisk ledger={ledger} language={language} baseline={comparison.baseline} result={comparison.simulation} />
                  <GapDetails result={comparison.simulation} ledger={ledger} language={language} />
                  {comparison.simulation.largest && ledger.riskLimit !== null && comparison.simulation.largest.amount >= ledger.riskLimit &&
                    <Text style={formStyles.warning}>{w('riskExceeded')} · {show(ledger.riskLimit)}</Text>}
                  <MonthlyEvidence result={comparison.simulation} ledger={ledger} language={language} />
                </>
                : <Text style={formStyles.hint}>{w('trialExpired')}</Text>}
              {!onToday && <Action label={t(language, 'editExpense')} onPress={() => openEditor({ type: 'trial' })} secondary />}
            </View>}
            {minimum && <MinimumPlan result={result} minimum={minimum} language={language} ledger={ledger} />}
            {reservePlan && <SavingsEvidence current={current} result={reservePlan} language={language} ledger={ledger} />}
            {tab === 'today' && ledger.savings && ledger.savings.until < current && <Text style={formStyles.warning}>{w('savingsExpired')}</Text>}
            {tab === 'plan' && <MonthlyEvidence result={result} language={language} ledger={ledger} />}
            {(tab === 'plan' || (onToday && ledger.weeklyTargets && Object.keys(ledger.weeklyTargets).length > 0)) &&
              <WeeklySpending ledger={ledger} current={current} language={language} edit={() => openEditor({ type: 'weekly' })} />}
            {tab === 'plan' && <CardHistory ledger={ledger} language={language} />}
            <TransactionList result={result} end={end} ledger={ledger} language={language} edit={(item) => {
              if (item.visit && openAgenda) openAgenda(item.ruleId);
              else openEditor({ type: 'occurrence', item });
            }} />
          </>
          : <>
            <Text style={formStyles.hint}>{w('termNote')}</Text>
            <Action label={w('details')} onPress={() => openEditor({ type: 'settings' })} />
          </>}
      </>}
  </View>;
}
