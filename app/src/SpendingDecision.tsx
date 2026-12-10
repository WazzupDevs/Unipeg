import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import type { Language } from './budget';
import { maximumRules, yearEnd, type Analysis, type Day, type Ledger, type SpendingCategory } from './ledger';
import { Action, CategoryChoices, Choices, Field, amountInput, formStyles, optionalDate, optionalMoney } from './ledgerControls';
import { makeId } from './ledgerForms';
import { ledgerMoney, word } from './ledgerText';
import { compareSpending, explainSpendingRoom, proposedSpendingDay, recordCashTrial, scheduleAlternative } from './spendingDecision';
import { date, t } from './text';

type Props = { ledger: Ledger; current: Day; language: Language; busy: boolean; save: (value: Ledger) => void; cancel: () => void };

export function RecordCashExpense({ ledger, current, language, busy, save, cancel }: Props) {
  const [id] = useState(makeId);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SpendingCategory>();
  const [included, setIncluded] = useState<'yes' | 'no' | null>(null);
  const trial = ledger.trial;
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const ready = trial?.method === 'cash' && trial.day === current && ledger.rules.length < maximumRules && included !== null;
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w('logTrial')}</Text>
    {trial?.method === 'cash' && trial.day === current
      ? <>
        <Text style={formStyles.amount}>{ledgerMoney(language, trial.amount, ledger.currency)}</Text>
        <Text style={formStyles.detail}>{date(language, current, 'full')} · {w('cash')}</Text>
        <Field label={w('expenseName')} value={name} change={setName} placeholder={w('everydayExpense')} />
        <CategoryChoices language={language} value={category} change={setCategory} />
        <Choices label={w('included')} options={[[ 'yes', w('includedYes') ], [ 'no', w('includedNo') ]]}
          value={included} onChange={setIncluded} />
      </>
      : <Text style={formStyles.warning}>{w('trialExpired')}</Text>}
    {ledger.rules.length >= maximumRules && <Text style={formStyles.warning}>{w('eventLimit')}</Text>}
    <View style={formStyles.wrap}>
      <Action label={w('confirmActual')} disabled={!ready || busy} onPress={() => {
        if (!ready) return;
        const next = recordCashTrial(ledger, current, id, name.trim() || w('everydayExpense'), included === 'yes', category);
        if (next) save(next);
      }} />
      <Action label={t(language, 'cancel')} disabled={busy} secondary onPress={cancel} />
    </View>
  </View>;
}

const optionLabels = { today: 'spendToday', reduced: 'spendLess', later: 'spendLater' } as const;

export function SpendingOptions({ ledger, current, language, busy, useExpected, save, cancel }: Props & { useExpected: boolean }) {
  const [id] = useState(makeId);
  const [main, setMain] = useState(() => amountInput(ledger.trial?.method === 'cash' ? ledger.trial.amount : null, language, ledger.currency));
  const [lower, setLower] = useState<string | null>(null);
  const [when, setWhen] = useState<string>(() => proposedSpendingDay(ledger, current, useExpected) ?? '');
  const [name, setName] = useState('');
  const [planning, setPlanning] = useState(false);
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const show = (amount: number) => ledgerMoney(language, amount, ledger.currency);
  const amount = optionalMoney(main, false, ledger.currency), day = optionalDate(when);
  const lowerDefault = amount ? amountInput(Math.floor(amount / 2), language, ledger.currency) : '';
  const smaller = optionalMoney(lower ?? lowerDefault, false, ledger.currency);
  const comparison = useMemo(() => amount != null && smaller != null && day
    ? compareSpending(ledger, current, amount, smaller, day, useExpected) : null,
  [amount, smaller, day, current, ledger, useExpected]);
  const canPlan = ledger.rules.length < maximumRules;
  const showValidation = Boolean(main && (amount === undefined || amount === 0 || smaller === undefined ||
    (amount != null && smaller != null && smaller >= amount) || (when && (!day || day <= current || day > yearEnd(current)))));
  return <View style={formStyles.block}>
    <View style={formStyles.case}>
      <Text accessibilityRole="header" style={formStyles.heading}>{w('compareOptions')}</Text>
      <Field label={t(language, 'field')} value={main} change={setMain} type="money" />
      <Field label={w('smallerAmount')} value={lower ?? lowerDefault} change={setLower} type="money" />
      <Field label={w('laterDate')} value={when} change={setWhen} type="date" placeholder={w('dateHint')} />
      <Text style={showValidation ? formStyles.warning : formStyles.hint}>{w('optionInputHint')}</Text>
    </View>
    {comparison && <>
      <Text style={formStyles.hint}>{w('compareWindow')} · {date(language, comparison.through, 'full')}</Text>
      <Text style={formStyles.hint}>{comparison.base.expected > 0 ? w('projected') : w('projections')}</Text>
      {comparison.options.map((option) => {
        const shortage = option.result.largest;
        const risk = option.risk;
        const incomplete = option.result.available === null || option.result.missing.length > 0;
        return <View key={option.kind} style={formStyles.case}>
          <Text accessibilityRole="header" style={formStyles.title}>{w(optionLabels[option.kind])}</Text>
          <Text style={formStyles.detail}>{show(option.amount)} · {date(language, option.date, 'full')}</Text>
          {risk?.paymentDay && <Text style={formStyles.warning}>
            {w('paymentsAtRisk')} · {date(language, risk.paymentDay)} · {risk.payments.map((item) => item.terms.name).join(', ')}
          </Text>}
          {risk && <Text style={formStyles.warning}>
            {w('riskDate')} · {date(language, risk.day)} · {show(risk.before)} → {show(risk.after)}
          </Text>}
          {shortage && <Text style={formStyles.hint}>{w('peak')} · {date(language, shortage.day)} · {show(shortage.amount)}</Text>}
          {incomplete
            ? <Text style={formStyles.warning}>{w('missingTitle')}</Text>
            : !risk && <Text style={formStyles.hint}>{w('noNewGap')}</Text>}
          {option.kind === 'later'
            ? <>
              <Text style={formStyles.hint}>{w('sameDayOrder')}</Text>
              {planning && <Field label={w('expenseName')} value={name} change={setName} placeholder={w('everydayExpense')} />}
              {!canPlan && <Text style={formStyles.warning}>{w('eventLimit')}</Text>}
              <Action label={w(planning ? 'save' : 'optionPlanned')} disabled={!canPlan || busy} secondary onPress={() => {
                if (!planning) { setPlanning(true); return; }
                const next = scheduleAlternative(ledger, current, id, name.trim() || w('everydayExpense'), option.date, option.amount);
                if (next) save(next);
              }} />
            </>
            : <Action label={w('optionPreview')} disabled={busy || option.amount === 0} secondary
              onPress={() => save({ ...ledger, trial: { amount: option.amount, method: 'cash', day: current, due: null } })} />}
        </View>;
      })}
    </>}
    <Action label={t(language, 'cancel')} disabled={busy} secondary onPress={cancel} />
  </View>;
}

export function RoomExplanation({ ledger, language, useExpected, result, close }: {
  ledger: Ledger; language: Language; useExpected: boolean; result: Analysis; close: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const { tightest, through, dueOnTightest, includedIncome, incomplete } = explainSpendingRoom(result, useExpected);
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const show = (amount: number | null) => ledgerMoney(language, amount, ledger.currency);
  const source = expanded ? includedIncome : includedIncome.slice(0, 5);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w('explainRoom')}</Text>
    <Text style={formStyles.detail}>{w('openingNow')} · {show(result.available)}</Text>
    {through && <Text style={formStyles.hint}>{t(language, 'through')} · {date(language, through, 'full')}</Text>}
    {incomplete && <Text style={formStyles.warning}>{w('missingTitle')}</Text>}
    {result.missing.slice(0, 5).map(({ id, name, reason }) => <Text key={id} style={formStyles.hint}>
      {name} · {w(reason === 'date' ? 'missingDate' : reason === 'amount' ? 'missingAmount' : 'overdue')}
    </Text>)}
    {tightest && <>
      <Text style={formStyles.title}>{w('lowestPoint')}</Text>
      <Text style={tightest.worst < 0 ? formStyles.warning : formStyles.amount}>{date(language, tightest.day, 'full')} · {show(tightest.worst)}</Text>
      {dueOnTightest.length > 0 && <>
        <Text style={formStyles.label}>{w('paymentsOnDay')}</Text>
        {dueOnTightest.map((item) => <Text style={formStyles.hint} key={item.id}>{item.terms.name} · {show(item.terms.amount)}</Text>)}
      </>}
    </>}
    {result.reserved > 0 && <Text style={formStyles.detail}>{w('savingsScheduled')} · {show(result.reserved)}</Text>}
    <Text style={formStyles.title}>{w('includedIncome')}</Text>
    {source.length
      ? source.map((item) => <Text key={item.id} style={formStyles.hint}>
        {item.terms.name} · {item.date && date(language, item.date, 'full')} · {show(item.terms.amount)}
        {item.terms.assumed ? ` · ${w('assumption')}` : ''}
      </Text>)
      : <Text style={formStyles.hint}>{w('noIncludedIncome')}</Text>}
    {includedIncome.length > source.length && <Action label={w('more')} secondary onPress={() => setExpanded(true)} />}
    <Text style={formStyles.hint}>{w('assumptionsDate')}</Text>
    <Action label={w('previous')} secondary onPress={close} />
  </View>;
}
