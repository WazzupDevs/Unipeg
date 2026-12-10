import React, { useMemo, useState } from 'react';
import { Platform, Share, StyleSheet, Text, View } from 'react-native';
import type { Language } from './budget';
import { agendaWord } from './agendaText';
import { campusWord } from './campusText';
import { RecordCardExpense } from './CardAndWeekly';
import { yearEnd, type Day, type Ledger, type Occurrence } from './ledger';
import { Action, Choices, Field, FormActions, PlanTabs, amountInput, formStyles, optionalDate, optionalMoney } from './ledgerControls';
import { makeId, OccurrenceForm, PostedForm } from './ledgerForms';
import { ledgerMoney, word } from './ledgerText';
import { date, t } from './text';
import { agendaFor, closeVisit, finishCardVisit, invitationDetails, moveVisit, visitAgenda, type AgendaEntry, type AgendaFilter } from './visits';

type AgendaProps = { ledger: Ledger; current: Day; language: Language };
type ScreenProps = AgendaProps & { busy: boolean; save: (next: Ledger) => Promise<boolean> };
type Editor = 'detail' | 'cash' | 'card' | 'payment' | 'move' | 'invitation';

function AgendaRow({ item, current, ledger, language, onOpen }: AgendaProps & { item: AgendaEntry; onOpen: () => void }) {
  const w = (key: Parameters<typeof agendaWord>[1]) => agendaWord(language, key);
  const due = item.entry.date;
  const waiting = item.status !== 'canceled' && !item.paid && due && due <= current && item.entry.terms.amount !== 0;
  const amount = item.card?.amount ?? item.entry.terms.amount;
  return <View style={styles.row}>
    <View style={styles.dayTile}><Text style={styles.dayText}>{date(language, item.visit.day)}</Text></View>
    <View style={styles.summary}>
      <Text style={formStyles.title}>{item.name}</Text>
      <Text style={waiting ? formStyles.warning : formStyles.hint}>{w(waiting ? 'waiting' : item.status === 'scheduled' ? 'planned' : item.status)}</Text>
      <Text style={formStyles.label}>{amount === 0 ? w('free') : ledgerMoney(language, amount, ledger.currency)}</Text>
      <View style={formStyles.wrap}><Action label={w('open')} secondary onPress={onOpen} /></View>
    </View>
  </View>;
}

export function TodayAgenda({ ledger, current, language, openAgenda, discover }: AgendaProps & {
  openAgenda: (id?: string) => void; discover: () => void;
}) {
  const entries = useMemo(() => agendaFor(visitAgenda(ledger), current, 'week'), [ledger, current]);
  const w = (key: Parameters<typeof agendaWord>[1]) => agendaWord(language, key);
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.title}>{w('weekly')}</Text>
    {entries.length ? <AgendaRow item={entries[0]} ledger={ledger} current={current} language={language} onOpen={() => openAgenda(entries[0].id)} /> :
      <Text style={formStyles.hint}>{w('weekEmpty')}</Text>}
    <View style={formStyles.wrap}>
      <Action label={w('agenda')} onPress={() => openAgenda()} secondary />
      <Action label={w('discover')} onPress={discover} secondary />
    </View>
  </View>;
}

function CardCheckout({ ledger, current, language, busy, entry, save, cancel }: ScreenProps & { entry: Occurrence; cancel: () => void }) {
  const [step, setStep] = useState<'amount' | 'statement'>('amount');
  const [id] = useState(makeId);
  const [cost, setCost] = useState(() => amountInput(entry.terms.amount, language, ledger.currency));
  const [due, setDue] = useState('');
  const amount = optionalMoney(cost, false, ledger.currency);
  const dateDue = optionalDate(due);
  const valid = amount && dateDue && dateDue >= current && dateDue <= yearEnd(current);
  if (step === 'statement' && valid) {
    return <RecordCardExpense ledger={{ ...ledger, trial: { method: 'card', amount, day: current, due: dateDue } }}
      current={current} language={language} busy={busy} purchaseId={id} defaultName={entry.terms.name} defaultCategory={entry.terms.category}
      save={(next) => { void save(finishCardVisit(ledger, next, entry, id)); }} cancel={() => setStep('amount')} />;
  }
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{agendaWord(language, 'card')}</Text>
    <Text style={formStyles.hint}>{agendaWord(language, 'cardExplain')}</Text>
    <Field label={word(language, 'actualAmount')} value={cost} change={setCost} type="money" />
    <Field label={word(language, 'due')} value={due} change={setDue} type="date" placeholder={word(language, 'dateHint')} />
    <View style={formStyles.wrap}>
      <Action label={word(language, 'next')} disabled={busy || !valid} onPress={() => setStep('statement')} />
      <Action label={t(language, 'cancel')} secondary onPress={cancel} />
    </View>
  </View>;
}

function MoveVisitForm({ item, ledger, current, language, busy, save, cancel }: ScreenProps & { item: AgendaEntry; cancel: () => void }) {
  const [day, setDay] = useState<string>(item.visit.day);
  const next = optionalDate(day);
  const valid = Boolean(next && next >= current && next <= yearEnd(current));
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{agendaWord(language, 'move')}</Text>
    <Text style={formStyles.hint}>{agendaWord(language, 'moveHint')}</Text>
    <Field label={agendaWord(language, 'planDay')} value={day} change={setDay} type="date" placeholder={word(language, 'dateHint')} />
    <FormActions language={language} busy={busy} invalid={!valid} cancel={cancel}
      save={() => { if (valid && next) void save(moveVisit(ledger, item.entry, next)); }} />
  </View>;
}

function InvitePreview({ item, language, close }: { item: AgendaEntry; language: Language; close: () => void }) {
  const [error, setError] = useState(false);
  const message = invitationDetails(item.name, item.visit, date(language, item.visit.day, 'full'));
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{agendaWord(language, 'share')}</Text>
    <Text style={formStyles.hint}>{agendaWord(language, 'shareHint')}</Text>
    <Text selectable style={formStyles.detail}>{message}</Text>
    {error && <Text accessibilityLiveRegion="polite" style={formStyles.warning}>{agendaWord(language, 'shareError')}</Text>}
    <View style={formStyles.wrap}>
      {Platform.OS !== 'web' && <Action label={agendaWord(language, 'shareAction')} onPress={() => {
        setError(false); void Share.share({ message }).catch(() => setError(true));
      }} />}
      <Action label={word(language, 'previous')} secondary onPress={close} />
    </View>
  </View>;
}

export function VisitAgenda({ ledger, current, language, busy, initialId, save, undo, backToBudget, discover, revisit, scrollTop }: ScreenProps & {
  initialId?: string; undo?: () => Promise<boolean>; backToBudget: () => void; discover: () => void; revisit: (id: string) => void; scrollTop: () => void;
}) {
  const [selected, setSelected] = useState(initialId);
  const [filter, setFilter] = useState<AgendaFilter>('week');
  const [editor, setEditor] = useState<Editor>('detail');
  const [confirm, setConfirm] = useState(false);
  const [limit, setLimit] = useState(12);
  const entries = useMemo(() => visitAgenda(ledger), [ledger]);
  const entry = entries.find((item) => item.id === selected);
  const list = agendaFor(entries, current, filter);
  const w = (key: Parameters<typeof agendaWord>[1]) => agendaWord(language, key);
  const show = (amount: number | null) => ledgerMoney(language, amount, ledger.currency);
  const back = () => { setEditor('detail'); setConfirm(false); scrollTop(); };
  const close = () => { setSelected(undefined); back(); };
  const update = async (next: Ledger) => {
    const ok = next === ledger || await save(next);
    if (ok) back();
    return ok;
  };
  const edit = (next: Editor) => { setEditor(next); scrollTop(); };
  const form = { ledger, current, language, busy, save: (next: Ledger) => { void update(next); }, cancel: back };

  if (entry && editor === 'cash') return <PostedForm {...form} item={entry.entry} credit={false} />;
  if (entry && editor === 'payment') return <OccurrenceForm {...form} item={entry.entry} />;
  if (entry && editor === 'card') return <CardCheckout {...form} save={update} entry={entry.entry} />;
  if (entry && editor === 'move') return <MoveVisitForm {...form} save={update} item={entry} />;
  if (entry && editor === 'invitation') return <InvitePreview item={entry} language={language} close={back} />;

  return <>
    <Text accessibilityRole="header" style={formStyles.heading}>{t(language, 'plan')}</Text>
    <PlanTabs language={language} calendar select={backToBudget} />
    {entry && <Action label={w('allVisits')} onPress={close} tone="quiet" />}
    {undo && <Action label={word(language, 'undoChange')} disabled={busy} onPress={() => { void undo().then((ok) => { if (ok) back(); }); }} tone="quiet" />}
    {entry ? <View style={formStyles.case}>
      <Text accessibilityRole="header" style={formStyles.heading}>{entry.name}</Text>
      <Text style={formStyles.hint}>{[w('planDay'), date(language, entry.visit.day, 'full'), entry.visit.area].filter(Boolean).join(' · ')}</Text>
      <Text style={formStyles.title}>{w(entry.status === 'scheduled' ? 'planned' : entry.status)}</Text>
      <Text style={formStyles.label}>{w('estimate')} · {show(entry.visit.entry + entry.visit.transport + entry.visit.extras)}</Text>
      <View style={styles.breakdown}>
        <Text style={formStyles.hint}>{campusWord(language, 'visitPrice')} · {show(entry.visit.entry)}</Text>
        <Text style={formStyles.hint}>{t(language, 'transport')} · {show(entry.visit.transport)}</Text>
        <Text style={formStyles.hint}>{campusWord(language, 'visitExtras')} · {show(entry.visit.extras)}</Text>
      </View>
      {entry.paid && <Text style={formStyles.detail}>
        {w('actual')} · {show(entry.card?.amount ?? entry.entry.terms.amount)}
        {entry.card ? ` · ${w('statement')}` : ''}
      </Text>}
      {entry.status === 'completed' && <View style={formStyles.wrap}>
        <Action label={w('planAgain')} secondary onPress={() => revisit(entry.visit.placeId)} />
      </View>}
      {entry.status === 'canceled' ?
        <Action label={w('restore')} disabled={busy} secondary onPress={() => { void update(closeVisit(ledger, entry.entry, 'restore', current)); }} />
        : <>
          {!entry.paid && entry.entry.terms.amount !== 0 && entry.entry.date && <Text style={formStyles.detail}>
            {campusWord(language, 'visitDay')} · {date(language, entry.entry.date, 'full')} · {show(entry.entry.terms.amount)}
          </Text>}
          <View style={formStyles.wrap}>
            {!entry.paid && entry.entry.terms.amount !== 0 && <>
              <Action label={w('cash')} disabled={busy} onPress={() => edit('cash')} />
              <Action label={w('card')} disabled={busy} secondary onPress={() => edit('card')} />
              <Action label={w('editPayment')} disabled={busy} secondary onPress={() => edit('payment')} />
            </>}
            {entry.status === 'scheduled' && <>
              <Action label={w('completeFree')} disabled={busy || entry.visit.day > current}
                secondary={entry.entry.terms.amount !== 0} onPress={() => { void update(closeVisit(ledger, entry.entry, 'attend', current)); }} />
              <Action label={w('move')} disabled={busy} secondary onPress={() => edit('move')} />
              <Action label={w('share')} secondary onPress={() => edit('invitation')} />
            </>}
          </View>
          {entry.status === 'scheduled' && (confirm ? <>
            <Text style={formStyles.warning}>{w(entry.paid ? 'paidCancelHint' : 'cancelHint')}</Text>
            <View style={formStyles.wrap}>
              <Action label={w('cancel')} disabled={busy} onPress={() => { void update(closeVisit(ledger, entry.entry, 'cancel', current)); }} />
              <Action label={w('keep')} secondary onPress={() => setConfirm(false)} />
            </View>
          </> : <View style={formStyles.wrap}><Action label={w('cancel')} disabled={busy} secondary onPress={() => setConfirm(true)} /></View>)}
        </>}
    </View> : <View style={formStyles.case}>
      <Choices label={w('agenda')} options={[[ 'week', w('weekly') ], [ 'upcoming', w('upcoming') ], [ 'history', w('history') ]]}
        value={filter} onChange={(next) => { setFilter(next); setLimit(12); }} />
      {list.slice(0, limit).map((item) => <AgendaRow key={item.id} item={item} ledger={ledger} current={current} language={language}
        onOpen={() => { setSelected(item.id); back(); }} />)}
      {list.length > limit && <Action label={word(language, 'more')} secondary onPress={() => setLimit(limit + 12)} />}
      {list.length === 0 && <Text style={formStyles.hint}>{w(filter === 'history' ? 'historyEmpty' : filter === 'upcoming' ? 'allEmpty' : 'weekEmpty')}</Text>}
      <View style={formStyles.wrap}><Action label={w('discover')} secondary onPress={discover} /></View>
    </View>}
  </>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, borderBottomColor: '#E4E7DD', borderBottomWidth: 1, paddingVertical: 12 },
  dayTile: { borderRadius: 10, backgroundColor: '#E7EFDE', padding: 9, marginTop: 2, alignItems: 'center', minWidth: 52 },
  dayText: { color: '#23553E', fontWeight: '800', fontSize: 12 },
  summary: { flex: 1, gap: 4 },
  breakdown: { borderLeftColor: '#C9DCBB', borderLeftWidth: 3, paddingLeft: 12, gap: 3 },
});
