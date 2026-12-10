import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { Language } from './budget';
import { currencyLabel, moneyInput, parseMoney, type Currency } from './money';
import { currencies, parseDay, spendingCategories, type SpendingCategory } from './ledger';
import { word } from './ledgerText';
import { t } from './text';
import { agendaWord } from './agendaText';

export const formStyles = StyleSheet.create({
  block: { gap: 10 },
  case: { gap: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E4E7DD', padding: 16, borderRadius: 14 },
  riskCase: { gap: 8, backgroundColor: '#FAEBE3', padding: 14, borderRadius: 12 },
  hero: { backgroundColor: '#183C2D', borderColor: '#183C2D', padding: 18, gap: 7 },
  heroTitle: { color: '#FFFFFF', maxWidth: 310 },
  heroAmount: { color: '#E0EDB9', fontSize: 43 },
  heroDetail: { color: '#E1EADD' },
  heroWarning: { color: '#FFD6C3' },
  heading: { color: '#18251E', fontSize: 28, fontWeight: '700' },
  title: { color: '#18251E', fontSize: 17, fontWeight: '700' },
  detail: { color: '#18251E', fontSize: 15 },
  amount: { color: '#183C2D', fontSize: 34, fontWeight: '700', fontVariant: ['tabular-nums'] },
  hint: { color: '#58665D', fontSize: 14, lineHeight: 20 },
  warning: { color: '#983F29', fontSize: 14, lineHeight: 20 },
  label: { color: '#18251E', fontWeight: '600', fontSize: 14 },
  group: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E4E7DD', borderRadius: 12 },
  rowRule: { borderTopWidth: 1, borderTopColor: '#E4E7DD' },
  field: { borderWidth: 1, borderColor: '#D5DBCF', backgroundColor: '#FFFFFF', borderRadius: 9, minHeight: 46, paddingHorizontal: 12, paddingVertical: 8, color: '#18251E', fontSize: 16 },
  wrap: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  button: { minHeight: 44, justifyContent: 'center', alignItems: 'center', borderRadius: 9, paddingVertical: 9, paddingHorizontal: 12, backgroundColor: '#183C2D' },
  buttonText: { color: '#FFFFFF', fontWeight: '600', textAlign: 'center', fontSize: 14 },
  secondary: { backgroundColor: '#E7EFDE' },
  secondaryText: { color: '#183C2D' },
  accent: { backgroundColor: '#CFE3AE' },
  quiet: { backgroundColor: 'transparent', paddingHorizontal: 4, alignSelf: 'flex-start' },
  quietText: { color: '#23553E', textDecorationLine: 'underline' },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.75 },
});

export function Action({ label, onPress, secondary = false, disabled = false, selected, tone, expanded }: {
  label: string; onPress: () => void; secondary?: boolean; disabled?: boolean; selected?: boolean; expanded?: boolean;
  tone?: 'accent' | 'quiet' | 'heroLink';
}) {
  const quiet = tone === 'quiet' || tone === 'heroLink';
  return <Pressable accessibilityRole="button" accessibilityState={{ selected, disabled, expanded }} aria-expanded={expanded} disabled={disabled} onPress={onPress}
    style={({ pressed }) => [formStyles.button, secondary && formStyles.secondary, tone === 'accent' && formStyles.accent,
      quiet && formStyles.quiet, disabled && formStyles.disabled, pressed && formStyles.pressed]}>
    <Text style={[formStyles.buttonText, (secondary || tone === 'accent') && formStyles.secondaryText,
      quiet && formStyles.quietText, tone === 'heroLink' && formStyles.heroDetail]}>{label}</Text>
  </Pressable>;
}

export function ListAction({ label, detail, value, onPress, divider = false, disabled = false, danger = false, accessibilityLabel }: {
  label: string; detail?: string; value?: string; onPress: () => void; divider?: boolean; disabled?: boolean; danger?: boolean;
  accessibilityLabel?: string;
}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? [label, value].filter(Boolean).join(' · ')}
    accessibilityHint={detail} disabled={disabled} accessibilityState={{ disabled }} onPress={onPress}
    style={({ pressed }) => [listStyles.row, divider && formStyles.rowRule, disabled && formStyles.disabled, pressed && formStyles.pressed]}>
    <View style={listStyles.copy}>
      <Text style={[formStyles.label, danger && formStyles.warning]}>{label}</Text>
      {detail && <Text style={formStyles.hint}>{detail}</Text>}
    </View>
    {value && <Text style={listStyles.value}>{value}</Text>}
    <Text accessible={false} accessibilityElementsHidden importantForAccessibility="no" style={listStyles.chevron}>›</Text>
  </Pressable>;
}

export function PlanTabs({ language, calendar, select }: { language: Language; calendar: boolean; select: (calendar: boolean) => void }) {
  return <View accessibilityRole="tablist" style={listStyles.segment}>{[false, true].map((item) => (
    <Pressable key={String(item)} accessibilityRole="tab" accessibilityState={{ selected: item === calendar }} aria-selected={item === calendar}
      onPress={() => { if (item !== calendar) select(item); }}
      style={[listStyles.segmentItem, item === calendar && listStyles.segmentSelected]}>
      <Text style={[formStyles.buttonText, item !== calendar && formStyles.secondaryText]}>
        {agendaWord(language, item ? 'agenda' : 'budget')}
      </Text>
    </Pressable>
  ))}</View>;
}

const listStyles = StyleSheet.create({
  row: { minHeight: 48, paddingHorizontal: 13, paddingVertical: 9, flexDirection: 'row', alignItems: 'center', gap: 8 },
  copy: { flex: 1, gap: 2 },
  value: { maxWidth: '43%', color: '#18251E', fontWeight: '600', fontSize: 14, fontVariant: ['tabular-nums'], textAlign: 'right' },
  chevron: { color: '#58665D', fontSize: 19 },
  segment: { flexDirection: 'row', backgroundColor: '#E7EFDE', borderRadius: 11, padding: 3, gap: 3 },
  segmentItem: { flex: 1, minHeight: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 6 },
  segmentSelected: { backgroundColor: '#183C2D' },
});

export function Choices<T extends string>({ label, options, value, onChange }: {
  label: string; options: ReadonlyArray<readonly [T, string]>; value: T | null; onChange: (next: T) => void;
}) {
  return <View style={formStyles.block}>
    <Text style={formStyles.label}>{label}</Text>
    <View style={formStyles.wrap}>{options.map(([id, name]) => (
      <Action key={id} label={name} selected={id === value} secondary={id !== value} onPress={() => onChange(id)} />
    ))}</View>
  </View>;
}

export function categoryLabel(language: Language, category: SpendingCategory) {
  return word(language, { food: 'food', transport: 'transportCategory', social: 'socialCategory' }[category] as 'food' | 'transportCategory' | 'socialCategory');
}

export function CategoryChoices({ language, value, change }: {
  language: Language; value: SpendingCategory | undefined; change: (value: SpendingCategory | undefined) => void;
}) {
  return <Choices label={word(language, 'spendCategory')}
    options={[[ 'none', word(language, 'uncategorized') ], ...spendingCategories.map((item) => [item, categoryLabel(language, item)] as const)]}
    value={value ?? 'none'} onChange={(next) => change(next === 'none' ? undefined : next)} />;
}

export function Field({ label, value, change, placeholder, type = 'text' }: {
  label: string; value: string; change: (value: string) => void; placeholder?: string; type?: 'text' | 'money' | 'number' | 'date';
}) {
  return <View style={formStyles.block}>
    <Text style={formStyles.label}>{label}</Text>
    <TextInput value={value} onChangeText={change} accessibilityLabel={label} placeholder={placeholder}
      placeholderTextColor="#58665D" autoCorrect={false} autoCapitalize={type === 'text' ? 'sentences' : 'none'}
      keyboardType={type === 'money' ? 'decimal-pad' : type === 'number' ? 'number-pad' : 'default'}
      maxLength={type === 'text' ? 80 : type === 'number' ? 2 : 10} style={formStyles.field} />
  </View>;
}

export function FormActions({ language, save, cancel, invalid, busy, saveLabel }: {
  language: Language; save: () => void; cancel: () => void; invalid: boolean; busy: boolean; saveLabel?: string;
}) {
  return <>
    {invalid && <Text accessibilityLiveRegion="polite" style={formStyles.warning}>{word(language, 'invalid')}</Text>}
    <View style={formStyles.wrap}>
      <Action label={saveLabel ?? word(language, 'save')} disabled={busy || invalid} onPress={save} />
      <Action label={t(language, 'cancel')} disabled={busy} onPress={cancel} secondary />
    </View>
  </>;
}

export function optionalDate(input: string) {
  return input.trim() === '' ? null : parseDay(input.trim()) ?? undefined;
}

export function optionalMoney(input: string, allowNegative = false, currency: Currency = 'TRY') {
  return parseMoney(input, currency, allowNegative);
}

export function amountInput(amount: number | null | undefined, language: Language, currency: Currency = 'TRY') {
  return moneyInput(amount, language, currency);
}

export function CurrencyChoice({ language, value, change }: { language: Language; value: Currency; change: (next: Currency) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const quick: Currency[] = ['TRY', 'EUR', 'USD'];
  if (!quick.includes(value)) quick.push(value);
  const filter = query.trim().toLowerCase();
  const options = currencies.map((currency) => [currency, currencyLabel(language, currency)] as const)
    .filter(([_, label]) => label.toLowerCase().includes(filter));
  return <View style={formStyles.block}>
    <Choices label={t(language, 'currency')} options={quick.map((currency) => [currency, currency] as const)} value={value} onChange={change} />
    <View style={formStyles.wrap}>
      <Action label={word(language, 'moreCurrencies')} selected={expanded} secondary onPress={() => setExpanded(!expanded)} />
    </View>
    {expanded && <>
      <Field label={word(language, 'currencySearch')} value={query} change={setQuery} />
      {options.length === 0 && <Text style={formStyles.hint}>{word(language, 'currencyEmpty')}</Text>}
      <View style={formStyles.wrap}>{options.map(([currency, label]) =>
        <Action key={currency} label={label} secondary={currency !== value} selected={currency === value} onPress={() => {
          change(currency); setExpanded(false); setQuery('');
        }} />)}</View>
    </>}
  </View>;
}
