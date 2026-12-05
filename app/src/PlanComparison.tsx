import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import type { Language } from './budget';
import { addDays, isCredit, maximumRules, yearEnd, type Analysis, type Day, type Ledger, type Occurrence } from './ledger';
import { Action, Choices, Field, amountInput, formStyles, optionalDate, optionalMoney } from './ledgerControls';
import { makeId } from './ledgerForms';
import { ledgerMoney, word } from './ledgerText';
import { availablePlanEntries, availableSpending, comparePlan, delayExample, delayExampleDay, type PlanEdit } from './planComparison';
import { date, t } from './text';

export function PlanComparisonExample({ language, close }: { language: Language; close: () => void }) {
  const example = useMemo(() => delayExample({
    plan: word(language, 'compareDemoNames'), transport: t(language, 'transport'), bill: t(language, 'bill'),
    income: t(language, 'grant'), event: t(language, 'social'), groceries: word(language, 'groceries'),
  }), [language]);
  return <PlanComparison ledger={example.ledger} current={delayExampleDay} language={language} busy={false} useExpected
    baseEdit={example.edit} baseDeferral={example.deferredId} close={close} />;
}

function Totals({ title, ledger, language, result }: { title: string; ledger: Ledger; language: Language; result: Analysis }) {
  const cash = availableSpending(result);
  const peak = result.largest;
  return <View style={formStyles.case}>
    <Text style={formStyles.title}>{title}</Text>
    <Text style={formStyles.detail}>{word(language, 'todayRoom')} · {ledgerMoney(language, cash, ledger.currency)}</Text>
    {peak && <Text style={formStyles.warning}>
      {word(language, 'peak')} · {date(language, peak.day)} · {ledgerMoney(language, peak.amount, ledger.currency)}
    </Text>}
    {(result.available === null || result.missing.length > 0) && <Text style={formStyles.warning}>{word(language, 'missingTitle')}</Text>}
  </View>;
}

export function PlanComparison({ ledger, current, language, busy, useExpected, baseEdit, baseDeferral, close, save }: {
  ledger: Ledger; current: Day; language: Language; busy: boolean; useExpected: boolean;
  baseEdit?: PlanEdit; baseDeferral?: string; close: () => void; save?: (ledger: Ledger) => void;
}) {
  const [mode, setMode] = useState<PlanEdit['kind']>(baseEdit?.kind ?? 'existing');
  const [active, setActive] = useState(baseEdit?.kind === 'existing' ? baseEdit.id : null);
  const [draftDate, setDraftDate] = useState<string>(baseEdit?.date ?? current);
  const [draftAmount, setDraftAmount] = useState(() => amountInput(baseEdit?.amount, language, ledger.currency));
  const [name, setName] = useState('');
  const [freshId] = useState(makeId);
  const [deferred, setDeferred] = useState<string | null>(baseDeferral ?? null);
  const [listed, setListed] = useState(10);
  const entries = useMemo(() => availablePlanEntries(ledger, current), [ledger, current]);
  const selected = mode === 'existing' ? entries.find((item) => item.id === active) : null;
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const show = (value: number | null) => ledgerMoney(language, value, ledger.currency);
  const when = optionalDate(draftDate), amount = optionalMoney(draftAmount, false, ledger.currency);
  const maxDate = yearEnd(current);
  const validDate = when && when >= current && when <= maxDate;
  const result = useMemo(() => {
    if (!validDate || !when || amount === undefined) return null;
    if (mode === 'existing' && selected) return comparePlan(ledger, current, { kind: 'existing', date: when, amount, id: selected.id }, deferred, useExpected);
    if (mode === 'event' && amount) return comparePlan(ledger, current, { kind: 'event', date: when, amount, name, id: freshId }, deferred, useExpected);
    return null;
  }, [amount, current, deferred, freshId, ledger, mode, name, selected, useExpected, validDate, when]);
  const delayedDate = selected?.date ? addDays(selected.date, 3) : null;
  const risk = result?.risk;
  const beforeCash = result ? availableSpending(result.before) : null;
  const afterCash = result ? availableSpending(result.after) : null;

  function choose(entry: Occurrence) {
    setActive(entry.id);
    setDraftDate(entry.date ?? current);
    setDraftAmount(amountInput(entry.terms.amount, language, ledger.currency));
    setDeferred(null);
  }

  function switchMode(next: PlanEdit['kind']) {
    if (mode === next) return;
    setMode(next);
    setActive(null);
    setDraftDate(current);
    setDraftAmount('');
    setDeferred(null);
  }

  return <View style={formStyles.block}>
    <View style={formStyles.case}>
      <Text accessibilityRole="header" style={formStyles.heading}>{w(save ? 'compareChange' : 'compareDemo')}</Text>
      {!save && <Text style={formStyles.hint}>{w('exampleOnly')}</Text>}
      <Choices label={w('changeType')} options={[[ 'existing', w('changeExisting') ], [ 'event', w('changeEvent') ]]} value={mode} onChange={switchMode} />
      {mode === 'existing' && !selected && <>
        <Text style={formStyles.label}>{w('pickChange')}</Text>
        {entries.length === 0 && <Text style={formStyles.hint}>{w('budgetEmpty')}</Text>}
        {entries.slice(0, listed).map((item) => <Action key={item.id}
          label={`${item.terms.name} · ${show(item.terms.amount)} · ${item.date ? date(language, item.date, 'full') : w('unknown')}`}
          onPress={() => choose(item)} secondary />)}
        {entries.length > listed && <Action label={w('more')} onPress={() => setListed(listed + 10)} secondary />}
      </>}
      {selected && <>
        <Text style={formStyles.title}>{selected.terms.name}{selected.date ? ` · ${date(language, selected.date, 'full')}` : ''}</Text>
        <View style={formStyles.wrap}>
          <Action label={w('chooseOther')} secondary onPress={() => { setActive(null); setDeferred(null); }} />
          {isCredit(selected.terms.kind) && delayedDate && delayedDate >= current && delayedDate <= maxDate &&
            <Action label={w('delayThree')} disabled={draftDate === delayedDate} secondary onPress={() => setDraftDate(delayedDate)} />}
        </View>
      </>}
      {mode === 'event' && <Field label={w('name')} value={name} change={setName} />}
      {(selected || mode === 'event') && <>
        <Field label={mode === 'event' ? t(language, 'field') : w('optionalAmount')} value={draftAmount} change={setDraftAmount} type="money" />
        <Field label={w('plannedDate')} value={draftDate} change={setDraftDate} type="date" placeholder={w('dateHint')} />
        {!validDate && <Text style={formStyles.warning}>{w('changeDateHint')}</Text>}
        {amount === undefined && <Text style={formStyles.warning}>{word(language, 'moneyInvalid')}</Text>}
        {mode === 'event' && ledger.rules.length >= maximumRules && <Text style={formStyles.warning}>{w('eventLimit')}</Text>}
      </>}
    </View>
    {result && <View style={formStyles.block}>
      <Text style={formStyles.hint}>{w('compareWindow')} · {date(language, result.through, 'full')}</Text>
      <Text style={formStyles.hint}>{w(result.before.expected > 0 || result.after.expected > 0 ? 'projected' : 'projections')}</Text>
      <Totals title={w('existingPlan')} result={result.before} ledger={ledger} language={language} />
      <Totals title={w('changedPlan')} result={result.after} ledger={ledger} language={language} />
      {beforeCash !== null && afterCash !== null && beforeCash > afterCash &&
        <Text style={formStyles.warning}>{w('roomDrop')} · {show(beforeCash - afterCash)}</Text>}
      {risk && <View style={formStyles.riskCase} accessibilityLiveRegion="polite">
        <Text style={formStyles.title}>{w('riskDate')} · {date(language, risk.day, 'full')}</Text>
        <Text style={formStyles.detail}>{show(risk.before)} → {show(risk.after)}</Text>
        {risk.paymentDay && <Text style={formStyles.detail}>
          {w('paymentsAtRisk')} · {date(language, risk.paymentDay)} · {risk.payments.map((entry) => entry.terms.name).join(', ')}
        </Text>}
      </View>}
      {result.eligible.length > 0 && <View style={formStyles.case}>
        <Text style={formStyles.title}>{w('deferAnExpense')}</Text>
        {result.eligible.slice(0, listed).map((item) => <Action key={item.id}
          label={`${item.terms.name} · ${show(item.terms.amount)}`} selected={result.selected?.id === item.id}
          onPress={() => setDeferred(result.selected?.id === item.id ? null : item.id)} secondary={result.selected?.id !== item.id} />)}
        {result.eligible.length > listed && <Action label={w('more')} onPress={() => setListed(listed + 10)} secondary />}
        {result.selected && result.deferredDate && <>
          <Text style={formStyles.hint}>{w('deferThrough')} · {date(language, result.deferredDate, 'full')}</Text>
          <Action label={w('clearDeferral')} onPress={() => setDeferred(null)} secondary />
        </>}
      </View>}
      {result.without && <>
        <Totals title={w('deferredPlan')} result={result.without} ledger={ledger} language={language} />
        {(result.without.largest || result.without.covered) && <Text style={formStyles.detail}>
          {w('remainingGap')} · {show(result.without.largest?.amount ?? 0)}
        </Text>}
      </>}
      {save && <Action label={w(result.selected ? 'applyBoth' : 'applyChange')} disabled={busy} onPress={() => save(result.ledger)} />}
    </View>}
    <Action label={t(language, 'cancel')} disabled={busy} onPress={close} secondary />
  </View>;
}
