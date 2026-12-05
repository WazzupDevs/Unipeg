import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { type Language } from './budget';
import {
  analyze, horizon, isCredit, kinds, occurrenceId, remainingCard, repeats, scenarioRisk, yearEnd,
  type Currency, type Day, type Kind, type Ledger, type Occurrence, type Repeat, type Rule, type SpendingCategory, type Terms, type Trial,
} from './ledger';
import { linkedStatement } from './cardAndWeekly';
import { changeOccurrence, previousPlan } from './ledgerState';
import { Action, CategoryChoices, Choices, Field, FormActions, amountInput, formStyles, optionalDate, optionalMoney } from './ledgerControls';
import { ledgerMoney, word } from './ledgerText';
import { date, t } from './text';

type Props = { language: Language; current: Day; busy: boolean; save: (ledger: Ledger) => void; cancel: () => void };
type Values = { name: string; kind: Kind; amount: string; order: string; assumed: boolean; category?: SpendingCategory };

export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function fields(terms: Terms | undefined, language: Language, currency: Currency): Values {
  return { name: terms?.name ?? '', kind: terms?.kind ?? 'income', amount: amountInput(terms?.amount, language, currency),
    order: terms?.order ? String(terms.order) : '', assumed: terms?.assumed ?? true, category: terms?.category };
}

function readTerms(values: Values, currency: Currency): Terms | null {
  const amount = optionalMoney(values.amount, false, currency);
  const order = values.order === '' ? null : /^[1-9]\d?$/.test(values.order) ? Number(values.order) : undefined;
  if (!values.name.trim() || amount === undefined || order === undefined) return null;
  const category = values.kind === 'essential' || values.kind === 'flexible' ? values.category : undefined;
  return { name: values.name.trim(), kind: values.kind, amount, order, assumed: isCredit(values.kind) && values.assumed,
    ...(category ? { category } : {}) };
}

function TermFields({ language, values, change, actual = false, lockedKind = false }: {
  language: Language; values: Values; change: (value: Values) => void; actual?: boolean; lockedKind?: boolean;
}) {
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  return <>
    <Field label={w('name')} value={values.name} change={(name) => change({ ...values, name })} />
    {!lockedKind && <Choices label={w('kind')} options={kinds.map((kind) => [kind, w(kind)] as const)} value={values.kind}
      onChange={(kind) => change({ ...values, kind })} />}
    {(values.kind === 'essential' || values.kind === 'flexible') && <CategoryChoices language={language}
      value={values.category} change={(category) => change({ ...values, category })} />}
    <Field label={actual ? w('actualAmount') : w('optionalAmount')} type="money" value={values.amount} change={(amount) => change({ ...values, amount })} />
    {!actual && <>
      <Field label={w('optionalOrder')} type="number" value={values.order} change={(order) => change({ ...values, order })} />
      <Text style={formStyles.hint}>{w('orderHint')}</Text>
      {isCredit(values.kind) && <Choices label={w('confidence')} options={[[ 'yes', w('assumption') ], [ 'no', w('scheduled') ]]}
        value={values.assumed ? 'yes' : 'no'} onChange={(value) => change({ ...values, assumed: value === 'yes' })} />}
    </>}
  </>;
}

export function LedgerSettings({ ledger, language, current, busy, save, cancel }: Props & { ledger: Ledger }) {
  const [values, setValues] = useState({
    name: ledger.name, opening: amountInput(ledger.opening, language, ledger.currency), shortEnd: ledger.shortEnd ?? '',
    termEnd: ledger.termEnd ?? '', savings: amountInput(ledger.savings?.amount, language, ledger.currency), goalEnd: ledger.savings?.until ?? '',
    risk: amountInput(ledger.riskLimit, language, ledger.currency), limit: amountInput(ledger.card?.limit, language, ledger.currency), used: amountInput(ledger.card?.used, language, ledger.currency),
  });
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const opening = optionalMoney(values.opening, true, ledger.currency), shortEnd = optionalDate(values.shortEnd), termEnd = optionalDate(values.termEnd);
  const goal = optionalMoney(values.savings, false, ledger.currency), goalEnd = optionalDate(values.goalEnd), riskLimit = optionalMoney(values.risk, false, ledger.currency);
  const limit = optionalMoney(values.limit, false, ledger.currency), used = optionalMoney(values.used, false, ledger.currency);
  const validHorizon = (end: Day | null | undefined) => end === null || (end !== undefined && end >= ledger.asOf && end <= yearEnd(current));
  const valid = values.name.trim() && opening !== undefined && shortEnd !== undefined && termEnd !== undefined &&
    validHorizon(shortEnd) && validHorizon(termEnd) && riskLimit !== undefined && goal !== undefined &&
    (goal === null ? goalEnd === null : goal > 0 && Boolean(goalEnd && goalEnd >= ledger.asOf && goalEnd <= yearEnd(current))) &&
    limit !== undefined && used !== undefined && ((limit === null) === (used === null));
  function field(key: keyof typeof values, label: string, type: 'text' | 'money' | 'date' = 'text') {
    return <Field label={label} type={type} placeholder={type === 'date' ? w('dateHint') : undefined}
      value={values[key]} change={(value) => setValues({ ...values, [key]: value })} />;
  }
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w('details')}</Text>
    {field('name', w('title'))}
    <Text style={formStyles.detail}>{w('anchor')} · {date(language, ledger.asOf, 'full')} · {ledger.currency}</Text>
    {field('opening', w('opening'))}
    <Text style={formStyles.hint}>{w('openingHint')}</Text>
    {field('shortEnd', w('shortEnd'), 'date')}
    <Text style={formStyles.hint}>{w('shortNote')}</Text>
    {field('termEnd', w('termEnd'), 'date')}
    {field('savings', w('savings'), 'money')}
    {field('goalEnd', w('savingsEnd'), 'date')}
    {field('risk', w('risk'), 'money')}
    {field('limit', w('cardLimit'), 'money')}
    {field('used', w('cardUsed'), 'money')}
    <Text style={formStyles.hint}>{w('cardNotice')}</Text>
    <FormActions language={language} invalid={!valid} busy={busy} cancel={cancel} save={() => {
      if (valid) save({ ...ledger, name: values.name.trim(), opening, shortEnd, termEnd, riskLimit,
        savings: goal && goalEnd ? { amount: goal, until: goalEnd } : null,
        card: limit !== null && used !== null ? { limit, used } : null });
    }} />
  </View>;
}

export function RuleForm({ ledger, language, current, busy, save, cancel }: Props & { ledger: Ledger }) {
  const [values, setValues] = useState(() => fields(undefined, language, ledger.currency));
  const [when, setWhen] = useState<string>(current);
  const [repeat, setRepeat] = useState<Repeat>('once');
  const [until, setUntil] = useState('');
  const first = optionalDate(when);
  const last = repeat === 'once' ? null : optionalDate(until);
  const terms = readTerms(values, ledger.currency);
  const valid = terms && first !== undefined && (first === null ? repeat === 'once' : first >= ledger.asOf) &&
    last !== undefined && (!last || (first !== null && last >= first));
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{word(language, 'add')}</Text>
    <TermFields language={language} values={values} change={setValues} />
    <Field label={word(language, 'optionalDate')} value={when} change={setWhen} type="date" placeholder={word(language, 'dateHint')} />
    <Choices label={word(language, 'repeat')} options={repeats.map((item) => [item, word(language, item)] as const)} value={repeat} onChange={setRepeat} />
    {repeat !== 'once' && <Field label={word(language, 'ends')} value={until} change={setUntil} type="date" placeholder={word(language, 'dateHint')} />}
    <FormActions language={language} invalid={!valid} busy={busy} cancel={cancel} save={() => {
      if (valid) save({ ...ledger, rules: [...ledger.rules, { ...terms, id: makeId(), date: first, repeat, until: last, stopFrom: null, amendments: [] }] });
    }} />
  </View>;
}

export function OccurrenceForm({ ledger, item, language, current, busy, save, cancel }: Props & { ledger: Ledger; item: Occurrence }) {
  const [values, setValues] = useState(() => fields(item.terms, language, ledger.currency));
  const [when, setWhen] = useState<string>(item.date ?? '');
  const [status, setStatus] = useState<'planned' | 'posted'>(item.status === 'posted' ? 'posted' : 'planned');
  const [included, setIncluded] = useState<'yes' | 'no' | null>(item.status === 'posted' ? item.included ? 'yes' : 'no' : null);
  const record = ledger.changes[item.id];
  const previous = previousPlan(record);
  const original = item.original;
  const series = ledger.rules.find((rule) => rule.id === item.ruleId);
  const linked = linkedStatement(ledger, item.id);
  const cardVisit = ledger.cardPurchases?.some((purchase) => purchase.visitRuleId === item.ruleId);
  const protectedSeries = ledger.cardPurchases?.some((purchase) => purchase.statement.startsWith(item.ruleId + '@'));
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const timestamp = optionalDate(when);
  const terms = readTerms(values, ledger.currency);
  const partial = linked && item.status === 'planned' && status === 'posted' && terms?.amount != null &&
    terms.amount < (item.terms.amount ?? 0);
  const valid = terms && timestamp !== undefined && !partial && ((!linked && !item.visit) || terms.amount !== null) && (!item.visit || Boolean(timestamp)) && (status === 'planned' ||
    (timestamp && timestamp <= current && included !== null && terms.amount !== null));
  const canEditSeries = series && !protectedSeries && series.repeat !== 'once' && original && item.status === 'planned' &&
    status === 'planned' && timestamp === item.date && terms;
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w('edit')}</Text>
    {item.status === 'skipped'
      ? <>
        <Text style={formStyles.detail}>{item.terms.name} · {w('skipped')}</Text>
        {!cardVisit && <Action label={w('restore')} disabled={busy} onPress={() => save(changeOccurrence(ledger, item.id, previous))} />}
        <Action label={t(language, 'cancel')} disabled={busy} onPress={cancel} secondary />
      </>
      : <>
        <Choices label={w('status')} options={[[ 'planned', w('planned') ], [ 'posted', w('posted') ]]} value={status} onChange={setStatus} />
        <TermFields language={language} values={values} change={setValues} actual={status === 'posted'} lockedKind={linked || Boolean(item.visit)} />
        {linked && <Text style={formStyles.hint}>{w('linkedCardStatement')}</Text>}
        {partial && <Text style={formStyles.warning}>{w('cardPartial')}</Text>}
        <Field label={status === 'posted' ? w('date') : w('optionalDate')} value={when} change={setWhen} type="date" placeholder={w('dateHint')} />
        {status === 'posted' && <Choices label={w('included')} options={[[ 'yes', w('includedYes') ], [ 'no', w('includedNo') ]]}
          value={included} onChange={setIncluded} />}
        <FormActions language={language} invalid={!valid} busy={busy} cancel={cancel} save={() => {
          if (!valid || !terms || timestamp === undefined) return;
          if (status === 'planned') {
            save(changeOccurrence(ledger, item.id, { status: 'planned', date: timestamp, terms }));
          } else if (timestamp && terms.amount !== null) {
            save(changeOccurrence(ledger, item.id, {
              status: 'posted', date: timestamp, terms: { ...terms, amount: terms.amount, assumed: false }, included: included === 'yes', previous,
            }));
          }
        }} />
        {item.status === 'posted'
          ? <Action label={w('restore')} disabled={busy} secondary onPress={() => save(changeOccurrence(ledger, item.id, previous))} />
          : !linked && <Action label={w('skip')} disabled={busy} secondary onPress={() => save(changeOccurrence(ledger, item.id, { status: 'skipped', previous }))} />}
        {canEditSeries && <Action label={w('changeSeries')} disabled={busy} secondary onPress={() => {
          const amendments = [...series.amendments.filter((item) => item.from < original), { from: original, terms }];
          const updated = changeOccurrence(ledger, item.id, item.date === original ? undefined : { status: 'planned', date: item.date, terms });
          save({ ...updated, rules: ledger.rules.map((rule) => rule.id === series.id ? { ...series, amendments } : rule) });
        }} />}
        {series && !protectedSeries && series.repeat !== 'once' && original && item.status === 'planned' &&
          <Action label={w('stopSeries')} disabled={busy} secondary onPress={() => save({ ...ledger,
            rules: ledger.rules.map((rule) => rule.id === series.id ? { ...series, stopFrom: original } : rule),
          })} />}
      </>}
  </View>;
}

export function PostedForm({ ledger, item, credit, language, current, busy, save, cancel }: Props & {
  ledger: Ledger; item: Occurrence | null; credit: boolean;
}) {
  const [name, setName] = useState(item?.terms.name ?? '');
  const [value, setValue] = useState(() => amountInput(item?.terms.amount, language, ledger.currency));
  const [timestamp, setTimestamp] = useState<string>(current);
  const [included, setIncluded] = useState<'yes' | 'no' | null>(null);
  const [category, setCategory] = useState(item?.terms.category);
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const amount = optionalMoney(value, false, ledger.currency), postedDate = optionalDate(timestamp);
  const partial = item && linkedStatement(ledger, item.id) && amount != null && amount < (item.terms.amount ?? 0);
  const valid = Boolean((item || name.trim()) && amount != null && postedDate && postedDate <= current && included !== null && !partial);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w(credit ? 'logIncome' : 'logPayment')}</Text>
    {item ? <Text style={formStyles.title}>{item.terms.name}</Text> : <Field label={w('name')} value={name} change={setName} />}
    <Field label={w('actualAmount')} type="money" value={value} change={setValue} />
    {!credit && item?.terms.kind !== 'debt' && <CategoryChoices language={language} value={category} change={setCategory} />}
    {partial && <Text style={formStyles.warning}>{w('cardPartial')}</Text>}
    <Field label={w('actualDate')} type="date" value={timestamp} change={setTimestamp} placeholder={w('dateHint')} />
    <Choices label={w('included')} options={[[ 'yes', w('includedYes') ], [ 'no', w('includedNo') ]]} value={included} onChange={setIncluded} />
    <FormActions language={language} busy={busy} invalid={!valid} saveLabel={w('confirmActual')} cancel={cancel} save={() => {
      if (!valid || amount == null || !postedDate) return;
      const terms = { name: item?.terms.name ?? name.trim(), amount, kind: item?.terms.kind ?? (credit ? 'income' : 'essential'),
        assumed: false, order: item?.terms.order ?? null, ...(!credit && item?.terms.kind !== 'debt' && category ? { category } : {}) } as const;
      const original = postedDate < ledger.asOf ? null : postedDate;
      const rule: Rule = { ...terms, id: makeId(), date: original, repeat: 'once', until: null, stopFrom: null, amendments: [] };
      const key = item?.id ?? occurrenceId(rule.id, original);
      const base = item ? ledger : { ...ledger, rules: [...ledger.rules, rule] };
      save(changeOccurrence(base, key, { status: 'posted', date: postedDate, terms, included: included === 'yes',
        previous: previousPlan(ledger.changes[key]) }));
    }} />
  </View>;
}

export function TrialRisk({ ledger, baseline, result, language }: {
  ledger: Ledger; baseline: ReturnType<typeof analyze>; result: ReturnType<typeof analyze>; language: Language;
}) {
  const risk = scenarioRisk(baseline, result);
  const incomplete = result.available === null || result.missing.length > 0;
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const show = (amount: number) => ledgerMoney(language, amount, ledger.currency);
  if (!risk) return <Text style={formStyles.hint}>{w(incomplete ? 'missingTitle' : 'noNewGap')}</Text>;
  return <View style={formStyles.riskCase} accessibilityLiveRegion="polite">
    <Text style={formStyles.title}>{date(language, risk.day, 'full')} · {w('afterTrial')} {show(risk.after)}</Text>
    <Text style={formStyles.detail}>{w('beforeTrial')} · {show(risk.before)}</Text>
    {risk.paymentDay && <Text style={formStyles.detail}>
      {w('paymentsAtRisk')} · {date(language, risk.paymentDay)} · {risk.payments.map((item) => item.terms.name).join(', ')}
    </Text>}
    {!risk.payments.length && <Text style={formStyles.hint}>
      {w(ledger.trial?.method === 'card' && ledger.trial.due === risk.day ? 'scenarioDue' : 'provisional')}
    </Text>}
    {incomplete && <Text style={formStyles.warning}>{w('missingTitle')}</Text>}
  </View>;
}

export function TrialForm({ ledger, language, current, busy, save, cancel, useExpected }: Props & { ledger: Ledger; useExpected: boolean }) {
  const [amount, setAmount] = useState(() => amountInput(ledger.trial?.amount, language, ledger.currency));
  const [method, setMethod] = useState<Trial['method']>(ledger.trial?.method ?? 'cash');
  const [due, setDue] = useState(ledger.trial?.due && ledger.trial.due >= current ? ledger.trial.due : '');
  const w = (key: Parameters<typeof word>[1]) => word(language, key);
  const value = optionalMoney(amount, false, ledger.currency);
  const validDue = method === 'cash' ? null : optionalDate(due);
  const trial: Trial | null = value && (method === 'cash' || (validDue && validDue >= current && validDue <= yearEnd(current)))
    ? { amount: value, day: current, method, due: validDue ?? null } : null;
  const end = horizon(ledger, current, 'short')!;
  const limit = remainingCard(ledger);
  const impact = useMemo(() => trial ? analyze(ledger, current, end, { trial, useExpected }) : null,
    [ledger, current, end, useExpected, trial?.amount, trial?.method, trial?.due]);
  const year = useMemo(() => trial ? analyze(ledger, current, yearEnd(current), { trial, useExpected }) : null,
    [ledger, current, useExpected, trial?.amount, trial?.method, trial?.due]);
  const baseline = useMemo(() => analyze(ledger, current, yearEnd(current), { trial: null, useExpected }), [ledger, current, useExpected]);
  const show = (amount: number | null) => ledgerMoney(language, amount, ledger.currency);
  const warning = year?.largest && ledger.riskLimit !== null && year.largest.amount >= ledger.riskLimit;
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w('trial')}</Text>
    <Text style={formStyles.hint}>{t(language, 'simulatedNote')}</Text>
    <Field label={t(language, 'field')} value={amount} change={setAmount} type="money" />
    <Choices label={w('method')} options={[[ 'cash', w('cash') ], [ 'card', w('card') ]]} value={method} onChange={setMethod} />
    {method === 'card' && <>
      <Field label={w('due')} value={due} change={setDue} type="date" placeholder={w('dateHint')} />
      <Text style={limit === null || (value && value > limit) ? formStyles.warning : formStyles.hint}>
        {limit === null ? w('noCard') : `${w('cardAvailable')} · ${show(limit)}`}
        {limit !== null && value && value > limit ? ` · ${w('overCard')}` : ''}
      </Text>
    </>}
    {impact && <Text accessibilityLiveRegion="polite" style={impact.firstPossible ? formStyles.warning : formStyles.detail}>
      {impact.firstPossible
        ? `${w('possible')} · ${date(language, impact.firstPossible.day)} · ${show(impact.firstPossible.amount)}`
        : `${t(language, 'preview')} · ${show(impact.safe)}`} · {date(language, end)}
    </Text>}
    {year && <TrialRisk ledger={{ ...ledger, trial }} baseline={baseline} result={year} language={language} />}
    {year?.largest && <Text style={formStyles.warning}>
      {w('peak')} · {date(language, year.largest.day, 'full')} · {show(year.largest.amount)}
      {warning ? ` · ${w('riskExceeded')}` : ''}
    </Text>}
    <FormActions language={language} invalid={trial === null} busy={busy} cancel={cancel} save={() => {
      if (trial) save({ ...ledger, trial });
    }} />
    {ledger.trial && <Action label={w('clearTrial')} disabled={busy} secondary onPress={() => save({ ...ledger, trial: null })} />}
  </View>;
}
