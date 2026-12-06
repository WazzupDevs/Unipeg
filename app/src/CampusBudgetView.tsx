import React, { useState } from 'react';
import { Text, View } from 'react-native';
import type { Language } from './budget';
import type { Place } from './campus';
import { campusBudgetOptions, type VisitEstimate } from './campusBudget';
import { campusWord } from './campusText';
import { addDays, type Currency, type Day } from './ledger';
import { Action, Field, formStyles, optionalMoney } from './ledgerControls';
import { ledgerMoney, word } from './ledgerText';
import { date } from './text';

const groups = [['fits', 'totalFits'], ['unknown', 'totalUnknown'], ['over', 'totalOver']] as const;

export type BudgetDraft = { cap: string; fare: string; other: string };
export const emptyBudgetDraft: BudgetDraft = { cap: '', fare: '', other: '' };

export function CampusBudgetView({ places, campusId, language, today, currency, draft, change, open, close }: {
  places: readonly Place[]; campusId: string | null; language: Language; today: Day; currency: Currency;
  draft: BudgetDraft; change: (draft: BudgetDraft) => void;
  open: (place: Place, estimate: VisitEstimate) => void; close: () => void;
}) {
  const { cap, fare, other } = draft;
  const [shown, setShown] = useState(12);
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  const limit = optionalMoney(cap, false, currency), transport = optionalMoney(fare, false, currency), extras = optionalMoney(other, false, currency);
  const invalid = limit === undefined || transport === undefined || extras === undefined;
  const estimate = { currency, transport: transport ?? null, extras: extras ?? null };
  const options = !invalid && limit !== null ? campusBudgetOptions(places, { ...estimate, campusId, today, limit }) : null;

  return <>
    <View style={formStyles.case}>
      <View style={formStyles.wrap}><Action label={w('back')} secondary onPress={close} /></View>
      <Text accessibilityRole="header" style={formStyles.title}>{w('filterTotal')}</Text>
      <Text style={formStyles.hint}>{w('budgetDate')} · {date(language, today)} – {date(language, addDays(today, 6))}</Text>
      <Field label={`${w('totalBudget')} · ${currency}`} value={cap} change={(value) => { change({ ...draft, cap: value }); setShown(12); }} type="money" />
      <Field label={w('estimateFare')} value={fare} change={(value) => { change({ ...draft, fare: value }); setShown(12); }} type="money" />
      <Field label={w('estimateExtras')} value={other} change={(value) => { change({ ...draft, other: value }); setShown(12); }} type="money" />
      <Text style={formStyles.hint}>{w('totalHelp')}</Text>
      {invalid ? <Text style={formStyles.warning}>{word(language, 'moneyInvalid')}</Text> :
        limit === null && <Text style={formStyles.hint}>{w('totalNeedLimit')}</Text>}
    </View>
    {options?.length === 0 && <Text style={formStyles.hint}>{w('totalNone')}</Text>}
    {options && groups.map(([status, label]) => {
      const matches = options.filter((item) => item.status === status);
      if (!matches.length) return null;
      return <View key={status} style={formStyles.block}>
        <Text accessibilityRole="header" style={formStyles.title}>{w(label)} · {matches.length}</Text>
        {matches.slice(0, shown).map(({ place, total, reason }) => <View key={place.id} style={formStyles.case}>
          <Text accessibilityRole="header" style={formStyles.title}>{place.title}</Text>
          <Text style={formStyles.hint}>{[place.area, place.day && date(language, place.day)].filter(Boolean).join(' · ')}</Text>
          {reason ? <Text style={formStyles.hint}>{reason === 'moneyInvalid' ? word(language, reason) : w(reason)}</Text> :
            <Text style={formStyles.label}>{w('estimateLabel')} · {ledgerMoney(language, total, currency)}</Text>}
          <View style={formStyles.wrap}><Action label={w('budget')} secondary onPress={() => open(place, estimate)} /></View>
        </View>)}
        {matches.length > shown && <Action label={word(language, 'more')} onPress={() => setShown(shown + 12)} secondary />}
      </View>;
    })}
  </>;
}
