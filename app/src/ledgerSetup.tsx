import React, { useState } from 'react';
import { Text, View } from 'react-native';
import type { Language } from './budget';
import { maximumRules, newLedger, type Currency, type Day, type Ledger, type Rule } from './ledger';
import { Action, Choices, CurrencyChoice, Field, formStyles, optionalDate, optionalMoney } from './ledgerControls';
import { makeId } from './ledgerForms';
import { word } from './ledgerText';
import { t } from './text';

type Intent = 'add' | 'none' | 'unknown';
type Draft = { id: string; name: string; amount: string; day: string };
const headings = ['setupBalance', 'setupIncome', 'setupBills'] as const;

function blank(): Draft {
  return { id: makeId(), name: '', amount: '', day: '' };
}

function setupRule(draft: Draft, asOf: Day, fallback: string, kind: 'income' | 'essential', currency: Currency): Rule | null {
  const date = optionalDate(draft.day), amount = optionalMoney(draft.amount, false, currency);
  if (date === undefined || amount === undefined || (date !== null && date < asOf)) return null;
  return { name: draft.name.trim() || fallback, id: draft.id, date, amount, kind, assumed: kind === 'income',
    order: null, repeat: 'once', until: null, stopFrom: null, amendments: [] };
}

function SetupFields({ draft, update, language, index }: {
  draft: Draft; update: (value: Draft) => void; language: Language; index?: number;
}) {
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const suffix = index === undefined ? '' : ` · ${index + 1}`;
  return <>
    <Field label={w('name') + suffix} value={draft.name} change={(name) => update({ ...draft, name })} />
    <Field label={w('optionalAmount') + suffix} type="money" value={draft.amount} change={(amount) => update({ ...draft, amount })} />
    <Field label={w('optionalDate') + suffix} type="date" value={draft.day} change={(day) => update({ ...draft, day })} placeholder={w('dateHint')} />
  </>;
}

export function LedgerSetup({ language, current, busy, save, cancel, scrollTop }: {
  language: Language; current: Day; busy: boolean; save: (ledger: Ledger) => void; cancel: () => void; scrollTop: () => void;
}) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [settings, setSettings] = useState(false);
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState<Currency>('TRY');
  const [begin, setBegin] = useState<string>(current);
  const [balance, setBalance] = useState('');
  const [unknownBalance, setUnknownBalance] = useState(false);
  const [incomeIntent, setIncomeIntent] = useState<Intent | null>(null);
  const [billIntent, setBillIntent] = useState<Intent | null>(null);
  const [income, setIncome] = useState(blank);
  const [bills, setBills] = useState(() => [blank()]);
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const start = optionalDate(begin);
  const opening = unknownBalance ? null : optionalMoney(balance, true, currency);
  const incomeRule = start && incomeIntent !== 'none' && incomeIntent !== null
    ? setupRule(incomeIntent === 'add' ? income : { ...income, name: '', amount: '', day: '' }, start, w('nextIncome'), 'income', currency) : null;
  const billRules = !start || billIntent === 'none' || billIntent === null ? []
    : billIntent === 'add' ? bills.map((item) => setupRule(item, start, w('nextBill'), 'essential', currency))
    : [setupRule({ ...bills[0], name: '', amount: '', day: '' }, start, w('nextBill'), 'essential', currency)];
  const canContinue = [Boolean(start) && opening !== undefined && (opening !== null || unknownBalance),
    Boolean(incomeIntent && (incomeIntent === 'none' || incomeRule)), Boolean(billIntent && billRules.every(Boolean))] as const;

  function go(next: 0 | 1 | 2) {
    setStep(next);
    scrollTop();
  }

  return <View style={formStyles.case}>
    <Text style={formStyles.hint}>{w('start')} · {step + 1}/3</Text>
    <Text accessibilityRole="header" style={formStyles.heading}>{w(headings[step])}</Text>
    {step === 0 && <>
      {!unknownBalance && <Field label={w('opening')} value={balance} change={setBalance} placeholder="0" />}
      <View style={formStyles.wrap}>
        <Action label={w('notSure')} selected={unknownBalance} secondary={!unknownBalance} onPress={() => setUnknownBalance(!unknownBalance)} />
        <Action label={w('setupOptions')} selected={settings} onPress={() => setSettings(!settings)} secondary />
      </View>
      {settings && <>
        <Field label={w('title')} value={name} change={setName} placeholder={w('personal')} />
        <CurrencyChoice language={language} value={currency} change={(next) => {
          if (next !== currency) { setCurrency(next); setBalance(''); setIncome({ ...income, amount: '' }); setBills(bills.map((bill) => ({ ...bill, amount: '' }))); }
        }} />
        <Field label={w('anchor')} type="date" value={begin} change={setBegin} placeholder={w('dateHint')} />
      </>}
      {!unknownBalance && opening === undefined && <Text style={formStyles.warning}>{word(language, 'moneyInvalid')}</Text>}
    </>}
    {step === 1 && <>
      <Choices label={w('setupYourIncome')} options={[[ 'add', w('addIncome') ], [ 'none', w('noIncome') ], [ 'unknown', w('notSure') ]]}
        value={incomeIntent} onChange={setIncomeIntent} />
      {incomeIntent === 'add' && <SetupFields language={language} draft={income} update={setIncome} />}
    </>}
    {step === 2 && <>
      <Choices label={w('setupYourBills')} options={[[ 'add', w('addBill') ], [ 'none', w('noBill') ], [ 'unknown', w('notSure') ]]}
        value={billIntent} onChange={setBillIntent} />
      {billIntent === 'add' && <>
        {bills.map((draft, index) => <View key={draft.id} style={formStyles.block}>
          <SetupFields language={language} draft={draft} index={index}
            update={(item) => setBills(bills.map((bill) => bill.id === item.id ? item : bill))} />
          {bills.length > 1 && <Action label={w('removeDraft')} onPress={() => setBills(bills.filter((item) => item.id !== draft.id))} secondary />}
        </View>)}
        <Action label={w('addMore')} onPress={() => setBills([...bills, blank()])} disabled={bills.length >= maximumRules - 1} secondary />
      </>}
    </>}
    {((step === 0 && !start) || (step === 1 && incomeIntent === 'add' && !incomeRule) ||
      (step === 2 && billIntent === 'add' && !billRules.every(Boolean))) && <Text style={formStyles.warning}>{w('invalid')}</Text>}
    <View style={formStyles.wrap}>
      <Action label={step === 2 ? w('create') : w('next')} disabled={!canContinue[step] || busy} onPress={() => {
        if (step === 0) go(1);
        else if (step === 1) go(2);
        else if (start && opening !== undefined) {
          const rules = [incomeRule, ...billRules].filter((item): item is Rule => item !== null);
          save({ ...newLedger(makeId(), name.trim() || w('personal'), currency, start), opening, rules });
        }
      }} />
      <Action label={step === 0 ? t(language, 'cancel') : w('previous')} disabled={busy}
        onPress={step === 0 ? cancel : () => go(step === 2 ? 1 : 0)} secondary />
    </View>
  </View>;
}
