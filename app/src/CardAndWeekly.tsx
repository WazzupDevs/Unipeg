import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import type { Language } from './budget';
import { cardStatements, recordCardTrial, weeklySpending, type StatementChoice } from './cardAndWeekly';
import { occurrenceFor, spendingCategories, type Day, type Ledger, type SpendingCategory } from './ledger';
import { Action, CategoryChoices, Choices, Field, FormActions, amountInput, categoryLabel, formStyles, optionalMoney } from './ledgerControls';
import { makeId } from './ledgerForms';
import { ledgerMoney, word } from './ledgerText';
import { date, t } from './text';

export function RecordCardExpense({ ledger, current, language, busy, save, cancel, defaultName, defaultCategory, purchaseId }: {
  ledger: Ledger; current: Day; language: Language; busy: boolean; save: (value: Ledger) => void; cancel: () => void;
  defaultName?: string; defaultCategory?: SpendingCategory; purchaseId?: string;
}) {
  const [id] = useState(() => purchaseId ?? makeId());
  const [name, setName] = useState(defaultName ?? '');
  const [category, setCategory] = useState(defaultCategory);
  const [selected, setSelected] = useState<string | null>(null);
  const [included, setIncluded] = useState<'yes' | 'no' | null>(null);
  const [inUsed, setInUsed] = useState<'yes' | 'no' | null>(null);
  const trial = ledger.trial;
  const due = trial?.method === 'card' && trial.day === current ? trial.due : null;
  const statements = useMemo(() => due ? cardStatements(ledger, due) : [], [ledger, due]);
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const show = (amount: number | null) => ledgerMoney(language, amount, ledger.currency);
  const choices: ReadonlyArray<readonly [string, string]> = [
    ['new', w('cardStatementNew')], ...statements.map((item) => [item.id, `${item.terms.name} · ${show(item.terms.amount)}`] as const),
  ];
  const statement: StatementChoice | null = selected === 'new' ? { type: 'new', name: w('cardStatement') }
    : selected && included !== null ? { type: 'existing', id: selected, included: included === 'yes' } : null;
  const ready = Boolean(statement && (!ledger.card || inUsed !== null));
  const next = ready && statement ? recordCardTrial(ledger, current, id, name.trim() || w('everydayExpense'), statement, inUsed === 'yes', category) : null;

  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w('recordCard')}</Text>
    {trial && due ? <>
      <Text style={formStyles.amount}>{show(trial.amount)}</Text>
      <Text style={formStyles.detail}>{w('due')} · {date(language, due, 'full')}</Text>
      <Text style={formStyles.hint}>{w('cardNoCash')}</Text>
      <Field label={w('expenseName')} value={name} change={setName} placeholder={w('everydayExpense')} />
      <CategoryChoices language={language} value={category} change={setCategory} />
      <Choices label={w('cardStatementChoose')} options={choices} value={selected} onChange={(item) => { setSelected(item); setIncluded(null); }} />
      {selected && selected !== 'new' && <Choices label={w('cardStatement')} options={[
        ['yes', w('cardStatementIncluded')], ['no', w('cardStatementAdd')],
      ]} value={included} onChange={setIncluded} />}
      {ledger.card && <Choices label={w('cardUsedIncluded')} options={[
        ['yes', w('cardUsedYes')], ['no', w('cardUsedNo')],
      ]} value={inUsed} onChange={setInUsed} />}
      {ready && !next && <Text style={formStyles.warning}>{w('cardStatementInvalid')}</Text>}
    </> : <Text style={formStyles.warning}>{w('trialExpired')}</Text>}
    <View style={formStyles.wrap}>
      <Action label={w('confirmActual')} disabled={busy || !next} onPress={() => { if (next) save(next); }} />
      <Action label={t(language, 'cancel')} disabled={busy} secondary onPress={cancel} />
    </View>
  </View>;
}

export function WeeklySpending({ ledger, current, language, edit }: { ledger: Ledger; current: Day; language: Language; edit: () => void }) {
  const result = useMemo(() => weeklySpending(ledger, current), [ledger, current]);
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const show = (amount: number) => ledgerMoney(language, amount, ledger.currency);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.title}>{w('weeklyTargets')}</Text>
    <Text style={formStyles.hint}>{date(language, result.from)} – {date(language, result.through)} · {w('weeklyHint')}</Text>
    {result.categories.map((item) => <View key={item.category}>
      <Text style={formStyles.label}>{categoryLabel(language, item.category)} · {show(item.target)}</Text>
      <Text style={item.remaining < 0 ? formStyles.warning : formStyles.detail}>
        {w('weeklyUsed')} {show(item.used)} · {w(item.remaining < 0 ? 'weeklyOver' : 'weeklyLeft')} {show(Math.abs(item.remaining))}
      </Text>
    </View>)}
    <Action label={w('weeklyAdd')} secondary onPress={edit} />
  </View>;
}

export function WeeklyTargets({ ledger, language, busy, save, cancel }: {
  ledger: Ledger; language: Language; busy: boolean; save: (value: Ledger) => void; cancel: () => void;
}) {
  const [targets, setTargets] = useState(() => ({
    food: amountInput(ledger.weeklyTargets?.food, language, ledger.currency),
    transport: amountInput(ledger.weeklyTargets?.transport, language, ledger.currency),
    social: amountInput(ledger.weeklyTargets?.social, language, ledger.currency),
  }));
  const amounts = spendingCategories.map((category) => [category, optionalMoney(targets[category], false, ledger.currency)] as const);
  const invalid = amounts.some(([, amount]) => amount === undefined);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{word(language, 'weeklyTargets')}</Text>
    <Text style={formStyles.hint}>{word(language, 'weeklySetupHint')}</Text>
    {spendingCategories.map((category) => <Field key={category} label={categoryLabel(language, category)} value={targets[category]} type="money"
      change={(text) => setTargets({ ...targets, [category]: text })} />)}
    <FormActions language={language} busy={busy} invalid={invalid} cancel={cancel} save={() => {
      if (!invalid) save({ ...ledger, weeklyTargets: Object.fromEntries(amounts.filter(([, amount]) => amount != null)) });
    }} />
  </View>;
}

export function CardHistory({ ledger, language }: { ledger: Ledger; language: Language }) {
  const purchases = ledger.cardPurchases ?? [];
  const [limit, setLimit] = useState(6);
  if (!purchases.length) return null;
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.title}>{word(language, 'cardPurchases')}</Text>
    {[...purchases].reverse().slice(0, limit).map((item) => {
      const statement = occurrenceFor(ledger, item.statement);
      return <View key={item.id}>
        <Text style={formStyles.label}>{item.name} · {ledgerMoney(language, item.amount, ledger.currency)}</Text>
        <Text style={formStyles.hint}>{date(language, item.date)} · {statement?.terms.name}
          {statement?.date && ` · ${date(language, statement.date)}`}</Text>
      </View>;
    })}
    {purchases.length > limit && <Action label={word(language, 'more')} onPress={() => setLimit(limit + 6)} secondary />}
  </View>;
}
