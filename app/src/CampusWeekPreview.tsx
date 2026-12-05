import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Language } from './budget';
import { campusWord } from './campusText';
import { addDays, type Day } from './ledger';
import { Action, formStyles } from './ledgerControls';
import { date } from './text';

export function CampusWeekPreview({ language, today, count, open }: {
  language: Language; today: Day; count: number; open: () => void;
}) {
  return <View style={[formStyles.case, styles.card]}>
    <View style={styles.header}>
      <Text accessibilityRole="header" style={formStyles.title}>{campusWord(language, 'campusWeek')}</Text>
      <Text style={formStyles.hint}>{date(language, today)} – {date(language, addDays(today, 6))}</Text>
    </View>
    <Text style={formStyles.hint}>
      {count > 0 ? `${campusWord(language, 'weekListings')} · ${count}` : campusWord(language, 'weekEmpty')}
    </Text>
    <View style={formStyles.wrap}>
      <Action label={campusWord(language, 'openWeek')} onPress={open} secondary />
    </View>
  </View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#F6F8ED', borderColor: '#D9E2CA' },
  header: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, rowGap: 4,
    justifyContent: 'space-between', alignItems: 'baseline' },
});
