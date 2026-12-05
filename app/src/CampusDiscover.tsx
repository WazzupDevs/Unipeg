import React, { useMemo, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import type { Language } from './budget';
import {
  campusLocation, directoryCampuses, directoryPlaces, matchesSearch, maxPersonalCampuses, maxPersonalPlaces, placeKinds, visitTotal,
  type Campus, type CampusState, type PersonalPlace, type Place, type PlaceKind,
} from './campus';
import { agendaWord } from './agendaText';
import { campusWord } from './campusText';
import { analyze, forecastDay, horizon, maximumRules, yearEnd, type Currency, type Day, type Ledger } from './ledger';
import { Action, Choices, CurrencyChoice, Field, FormActions, amountInput, formStyles, optionalDate, optionalMoney } from './ledgerControls';
import { makeId } from './ledgerForms';
import { ledgerMoney, word } from './ledgerText';
import { availableSpending, comparePlan } from './planComparison';
import { date, t } from './text';

type Props = { language: Language; busy: boolean };
type Panel = { kind: 'campus' } | { kind: 'edit'; place?: PersonalPlace } | { kind: 'visit'; place: Place };
type Filter = 'allPlaces' | 'free' | 'withinRoom' | PlaceKind;

function CampusPicker({ state, language, busy, onPick, close }: Props & {
  state: CampusState; onPick: (campus: Campus | null) => Promise<boolean>; close: () => void;
}) {
  const [query, setQuery] = useState('');
  const [custom, setCustom] = useState(false);
  const [id] = useState(makeId);
  const [university, setUniversity] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  const campuses = [...directoryCampuses, ...state.campuses].filter((campus) => matchesSearch(query, campus.university, campusLocation(campus),
    campus.id === 'esentepe' ? 'SAÜ SAU Sakarya University Turkey' :
      campus.id === 'westend' ? 'Goethe University Frankfurt Germany Almanya' : ''));
  const candidate = { id, university: university.trim(), name: name.trim(), city: city.trim(), country: country.trim() };
  const full = state.campuses.length >= maxPersonalCampuses;
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w(custom ? 'ownCampus' : 'chooseCampus')}</Text>
    {custom ? <>
      <Field label={w('university')} value={university} change={setUniversity} />
      <Field label={w('campusName')} value={name} change={setName} />
      <Field label={w('city')} value={city} change={setCity} />
      <Field label={w('country')} value={country} change={setCountry} />
      <FormActions language={language} busy={busy} invalid={full || !candidate.university || !candidate.city || !candidate.country}
        save={() => { void onPick(candidate); }} cancel={() => setCustom(false)} />
    </> : <>
      <Field label={w('campusSearch')} value={query} change={setQuery} />
      {campuses.map((campus) => <Action key={campus.id} label={`${campus.university} · ${campusLocation(campus)}`}
        disabled={busy} secondary={campus.id !== state.selected} selected={campus.id === state.selected}
        onPress={() => { void onPick(campus); }} />)}
      {campuses.length === 0 && <Text style={formStyles.hint}>{w('noResults')}</Text>}
      {full && <Text style={formStyles.hint}>{w('locationLimit')}</Text>}
      <View style={formStyles.wrap}>
        <Action label={w('addCampus')} disabled={busy || full} onPress={() => setCustom(true)} />
        {state.selected && <Action label={w('noCampus')} disabled={busy} secondary onPress={() => { void onPick(null); }} />}
        <Action label={t(language, 'cancel')} disabled={busy} secondary onPress={close} />
      </View>
    </>}
  </View>;
}

function PlaceEditor({ language, busy, existing, campusId, current, defaultCurrency, onSave, onDelete, close }: Props & {
  existing?: PersonalPlace; campusId: string | null; current: Day; defaultCurrency: Currency;
  onSave: (place: PersonalPlace) => Promise<boolean>; onDelete: (id: string) => Promise<boolean>; close: () => void;
}) {
  const [id] = useState(() => existing?.id ?? makeId());
  const [title, setTitle] = useState(existing?.title ?? '');
  const [area, setArea] = useState(existing?.area ?? '');
  const [kind, setKind] = useState<PlaceKind>(existing?.kind ?? 'cafe');
  const [day, setDay] = useState<string>(existing?.day ?? '');
  const [price, setPrice] = useState(() => amountInput(existing?.price, language, existing?.currency ?? defaultCurrency));
  const [currency, setCurrency] = useState(existing?.currency ?? defaultCurrency);
  const [condition, setCondition] = useState(existing?.condition ?? '');
  const [deleting, setDeleting] = useState(false);
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  const value = optionalMoney(price, false, currency);
  const when = kind === 'event' ? optionalDate(day) : null;
  const observedOn = value == null ? null :
    existing && existing.price === value && existing.currency === currency && existing.condition === condition.trim()
      ? existing.observedOn : current;
  return <View style={formStyles.case}>
    <Text accessibilityRole="header" style={formStyles.heading}>{w(existing ? 'editPlace' : 'addPlace')}</Text>
    <Field label={w('placeName')} value={title} change={setTitle} />
    <Choices label={w('category')} options={placeKinds.map((item) => [item, w(item)] as const)} value={kind} onChange={setKind} />
    <Field label={w('area')} value={area} change={setArea} />
    {kind === 'event' && <Field label={w('day')} value={day} change={setDay} type="date" placeholder={word(language, 'dateHint')} />}
    <CurrencyChoice language={language} value={currency} change={(next) => {
      if (next !== currency) { setCurrency(next); setPrice(''); }
    }} />
    <Field label={w('price')} value={price} change={setPrice} type="money" />
    <Field label={w('conditions')} value={condition} change={setCondition} />
    <FormActions language={language} busy={busy} invalid={!title.trim() || value === undefined || when === undefined} cancel={close} save={() => {
      if (value !== undefined && when !== undefined) void onSave({ id, campusId, title: title.trim(), kind, area: area.trim(),
        day: when, price: value, currency, observedOn, condition: condition.trim() });
    }} />
    {existing && (deleting ? <>
      <Text style={formStyles.warning}>{w('confirmDeletePlace')}</Text>
      <View style={formStyles.wrap}>
        <Action label={w('deletePlace')} disabled={busy} onPress={() => { void onDelete(existing.id); }} />
        <Action label={t(language, 'cancel')} disabled={busy} secondary onPress={() => setDeleting(false)} />
      </View>
    </> : <Action label={w('deletePlace')} disabled={busy} secondary onPress={() => setDeleting(true)} />)}
  </View>;
}

function PlaceVisit({ place, similar, language, busy, ledger, current, openLedger, apply, onVisit, close }: Props & {
  place: Place; similar: Place[]; ledger: Ledger | undefined; current: Day; openLedger: () => void;
  apply: (next: Ledger, visitId: string) => Promise<boolean>; onVisit: (place: Place) => void; close: () => void;
}) {
  const currency = ledger?.currency ?? place.currency;
  const different = currency !== place.currency && place.price !== null;
  const [id] = useState(makeId);
  const [price, setPrice] = useState(() => amountInput(different ? null : place.price, language, currency));
  const [transport, setTransport] = useState('');
  const [extras, setExtras] = useState('');
  const [visitDay, setVisitDay] = useState<string>(place.day && place.day >= current ? place.day : current);
  const [paymentDay, setPaymentDay] = useState<string | undefined>();
  const [expected, setExpected] = useState(true);
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  const show = (amount: number | null) => ledgerMoney(language, amount, currency);
  const costs = [optionalMoney(price, false, currency), optionalMoney(transport, false, currency), optionalMoney(extras, false, currency)] as const;
  const total = visitTotal(...costs);
  const outingDay = optionalDate(visitDay);
  const when = optionalDate(total === 0 ? visitDay : paymentDay ?? visitDay);
  const upper = yearEnd(current);
  const validWhen = when && when >= current && when <= upper;
  const validOuting = outingDay && outingDay >= current && outingDay <= upper;
  const alternatives = similar.map((item) => ({
    item,
    estimate: item.currency === currency && (!item.day || item.day === outingDay)
      ? visitTotal(item.price, costs[1], costs[2]) : null,
  })).sort((left, right) =>
    (left.estimate ?? Number.MAX_SAFE_INTEGER) - (right.estimate ?? Number.MAX_SAFE_INTEGER)).slice(0, 3);
  const [entryFee, fare, extra] = costs;
  const result = useMemo(() => ledger && total !== null && validWhen && validOuting && when && outingDay ? comparePlan(ledger, current,
    { kind: 'event', id, name: place.title, date: when, amount: total, category: visitCategory(place.kind),
      visit: { placeId: place.id, day: outingDay, area: place.area, entry: entryFee ?? 0, transport: fare ?? 0, extras: extra ?? 0 } },
    null, expected) : null,
  [ledger, total, validWhen, validOuting, when, outingDay, current, id, place, entryFee, fare, extra, expected]);

  return <>
    <View style={formStyles.case}>
      <Action label={w('back')} secondary onPress={close} />
      <Text accessibilityRole="header" style={formStyles.heading}>{place.title}</Text>
      {!!place.condition && <Text style={formStyles.hint}>{place.condition}</Text>}
      {place.day && <Text style={formStyles.detail}>{date(language, place.day, 'full')}</Text>}
      {different && <Text style={formStyles.hint}>{w('currencyHint')}</Text>}
      <Field label={`${w('visitPrice')} · ${currency}`} value={price} change={setPrice} type="money" />
      <Field label={w('visitTransport')} value={transport} change={setTransport} type="money" />
      <Field label={w('visitExtras')} value={extras} change={setExtras} type="money" />
      {ledger && <Field label={agendaWord(language, 'planDay')} value={visitDay} change={setVisitDay} type="date" placeholder={word(language, 'dateHint')} />}
      {ledger && total !== 0 && <Field label={w('visitDay')} value={paymentDay ?? visitDay} change={setPaymentDay} type="date" placeholder={word(language, 'dateHint')} />}
      {ledger && (!validWhen || !validOuting) && <Text style={formStyles.warning}>{w('dateRange')}</Text>}
      {ledger && ledger.rules.length >= maximumRules && <Text style={formStyles.warning}>{word(language, 'eventLimit')}</Text>}
    </View>
    <View style={[formStyles.case, formStyles.hero]} accessibilityLiveRegion="polite">
      <Text style={[formStyles.title, formStyles.heroTitle]}>{w('total')}</Text>
      <Text style={[formStyles.amount, formStyles.heroAmount]}>{show(total)}</Text>
      {total === null && <Text style={[formStyles.hint, formStyles.heroDetail]}>
        {costs[0] === null ? w('totalHint') : word(language, 'moneyInvalid')}
      </Text>}
      {total === 0 && <Text style={[formStyles.hint, formStyles.heroDetail]}>{w('unchanged')}</Text>}
    </View>
    {!ledger && <View style={formStyles.case}>
      <Text style={formStyles.hint}>{w('needLedger')}</Text>
      <Action label={w('openLedger')} onPress={openLedger} secondary />
    </View>}
    {result && total === 0 && <View style={formStyles.wrap}>
      <Action label={agendaWord(language, 'freeSave')} disabled={busy} onPress={() => { void apply(result.ledger, id); }} />
    </View>}
    {result && total !== 0 && <View style={formStyles.case}>
      <Text style={formStyles.hint}>{word(language, 'compareWindow')} · {date(language, result.through, 'full')}</Text>
      <Text style={formStyles.title}>{word(language, 'todayRoom')} · {show(availableSpending(result.before))} → {show(availableSpending(result.after))}</Text>
      <Text style={formStyles.hint}>{word(language, result.before.expected > 0 || result.after.expected > 0 ? 'projected' : 'projections')}</Text>
      <Action label={word(language, expected ? 'compare' : 'include')} secondary onPress={() => setExpected(!expected)} />
      {(result.after.available === null || result.after.missing.length > 0) && <Text style={formStyles.warning}>{word(language, 'missingTitle')}</Text>}
      {result.risk && <View style={formStyles.riskCase}>
        <Text style={formStyles.title}>{word(language, 'riskDate')} · {date(language, result.risk.day, 'full')}</Text>
        <Text style={formStyles.detail}>{show(result.risk.before)} → {show(result.risk.after)}</Text>
        {result.risk.paymentDay && <Text style={formStyles.detail}>{word(language, 'paymentsAtRisk')} · {date(language, result.risk.paymentDay)} · {result.risk.payments.map((item) => item.terms.name).join(', ')}</Text>}
      </View>}
      {result.after.largest && <Text style={formStyles.warning}>
        {word(language, 'peak')} · {date(language, result.after.largest.day)} · {show(result.after.largest.amount)}
      </Text>}
      <Text style={formStyles.hint}>{w('addAsPlanned')}</Text>
      <Action label={w('addToPlan')} disabled={busy} onPress={() => { void apply(result.ledger, id); }} />
    </View>}
    {alternatives.length > 0 && <View style={formStyles.case}>
      <Text style={formStyles.title}>{w('otherPlaces')}</Text>
      {alternatives.map(({ item, estimate }) => <View key={item.id} style={formStyles.block}>
        <Action label={`${item.title} · ${item.price === null ? w('priceUnknown') : ledgerMoney(language, item.price, item.currency)}`}
          secondary onPress={() => onVisit(item)} />
        {total !== null && estimate !== null && estimate < total && <Text style={formStyles.hint}>
          {w('sameCosts')} · {show(estimate)} · {show(total - estimate)} {w('lowerCost')}
        </Text>}
      </View>)}
    </View>}
  </>;
}

function visitCategory(kind: PlaceKind) {
  return kind === 'dining' || kind === 'cafe' || kind === 'market' ? 'food' : 'social';
}

export function CampusDiscover({ state, language, busy, ledger, calendarDay, scrollTop, save, apply, openLedger, initialPlace }: Props & {
  state: CampusState; ledger: Ledger | undefined; calendarDay: Day; scrollTop: () => void; initialPlace?: string;
  save: (next: CampusState) => Promise<boolean>; apply: (next: Ledger, visitId: string) => Promise<boolean>; openLedger: () => void;
}) {
  const [panel, setPanel] = useState<Panel | null>(() => {
    const place = [...directoryPlaces, ...state.places].find((item) => item.id === initialPlace);
    return place ? { kind: 'visit', place } : null;
  });
  const [favorites, setFavorites] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('allPlaces');
  const [limit, setLimit] = useState(12);
  const [linkError, setLinkError] = useState(false);
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  const allCampuses = [...directoryCampuses, ...state.campuses];
  const campus = allCampuses.find((item) => item.id === state.selected);
  const places: Place[] = [...directoryPlaces, ...state.places];
  const room = useMemo(() => {
    if (!ledger) return null;
    const current = forecastDay(ledger, calendarDay);
    const end = horizon(ledger, current, 'short');
    return end ? availableSpending(analyze(ledger, current, end, { trial: null, useExpected: false })) : null;
  }, [ledger, calendarDay]);
  const filters: Filter[] = ['allPlaces', ...placeKinds, 'free'];
  if (room !== null) filters.push('withinRoom');
  const activeFilter = filters.includes(filter) ? filter : 'allPlaces';
  const relevant = places.filter((item) => favorites ? state.favorites.includes(item.id) :
    item.campusId === (campus?.id ?? null) && (!item.day || item.day >= calendarDay));
  const visible = relevant.filter((item) => {
    if (!matchesSearch(query, item.title, item.area, w(item.kind))) return false;
    if (activeFilter === 'free') return item.price === 0;
    if (activeFilter === 'withinRoom') return item.currency === ledger?.currency && item.price !== null && room !== null && item.price <= room;
    return activeFilter === 'allPlaces' || activeFilter === item.kind;
  })
    .sort((left, right) => (left.day ?? '9999').localeCompare(right.day ?? '9999'));
  const full = state.places.length >= maxPersonalPlaces;
  const changePanel = (next: Panel | null) => { setPanel(next); setLinkError(false); scrollTop(); };
  const close = () => changePanel(null);
  const visit = (place: Place) => changePanel({ kind: 'visit', place });

  if (panel?.kind === 'campus') return <CampusPicker state={state} language={language} busy={busy} close={close} onPick={async (next) => {
    const campuses = next && !allCampuses.some((item) => item.id === next.id) ? [...state.campuses, next] : state.campuses;
    if (!(await save({ ...state, selected: next?.id ?? null, campuses }))) return false;
    setFavorites(false); setFilter('allPlaces'); setQuery(''); setLimit(12); close();
    return true;
  }} />;
  if (panel?.kind === 'edit') return <PlaceEditor language={language} busy={busy} existing={panel.place} current={calendarDay}
    defaultCurrency={ledger?.currency ?? (campus?.id === 'westend' ? 'EUR' : 'TRY')}
    campusId={panel.place ? panel.place.campusId : campus?.id ?? null} close={close} onSave={async (place) => {
      const next = state.places.some((item) => item.id === place.id)
        ? state.places.map((item) => item.id === place.id ? place : item) : [...state.places, place];
      if (!(await save({ ...state, places: next }))) return false;
      setFavorites(false); setFilter('allPlaces'); setQuery(''); setLimit(12); close();
      return true;
    }} onDelete={async (id) => {
      const ok = await save({ ...state, places: state.places.filter((item) => item.id !== id),
        favorites: state.favorites.filter((item) => item !== id) });
      if (ok) close();
      return ok;
    }} />;
  if (panel?.kind === 'visit') {
    const place = panel.place;
    return <PlaceVisit key={`${place.id}-${ledger?.id ?? 'none'}`} place={place}
      similar={places.filter((item) => item.id !== place.id && item.campusId === place.campusId && item.kind === place.kind &&
        (!item.day || item.day >= calendarDay))}
      language={language} busy={busy} ledger={ledger} current={ledger ? forecastDay(ledger, calendarDay) : calendarDay}
      openLedger={openLedger} apply={apply} onVisit={visit} close={close} />;
  }
  return <>
    <View style={formStyles.block}>
      <Text accessibilityRole="header" style={styles.heading}>{w('discover')}</Text>
      <View style={[formStyles.case, formStyles.hero]}>
        <Text style={[formStyles.title, formStyles.heroTitle]}>{campus?.university ?? w('ownCampus')}</Text>
        <Text style={[formStyles.hint, formStyles.heroDetail]}>{campus ? campusLocation(campus) : w('campusOptional')}</Text>
        <View style={formStyles.wrap}>
          <Action label={w(campus ? 'changeCampus' : 'chooseCampus')} disabled={busy} secondary onPress={() => changePanel({ kind: 'campus' })} />
        </View>
      </View>
    </View>
    <View style={formStyles.block}>
      <View style={formStyles.wrap}>
        <Action label={w('nearby')} selected={!favorites} secondary={favorites} onPress={() => { setFavorites(false); setLimit(12); }} />
        <Action label={w('favorites')} selected={favorites} secondary={!favorites} onPress={() => { setFavorites(true); setLimit(12); }} />
      </View>
      <Field label={w('findPlace')} value={query} change={(next) => { setQuery(next); setLimit(12); }} />
      <Choices label={w('category')} options={filters.map((item) => [item, w(item)] as const)}
        value={activeFilter} onChange={(next) => { setFilter(next); setLimit(12); }} />
      {activeFilter === 'withinRoom' && <Text style={formStyles.hint}>{w('roomHint')}</Text>}
      <View style={formStyles.wrap}>
        <Action label={w('addPlace')} disabled={busy || full} secondary onPress={() => changePanel({ kind: 'edit' })} />
      </View>
      {full && <Text style={formStyles.hint}>{w('placeLimit')}</Text>}
    </View>
    {linkError && <Text accessibilityLiveRegion="polite" style={formStyles.warning}>{w('sourceError')}</Text>}
    {visible.length === 0 && <Text style={formStyles.hint}>{w(relevant.length ? 'noResults' : favorites ? 'noFavorites' : 'noPlaces')}</Text>}
    {visible.slice(0, limit).map((item) => {
      const starred = state.favorites.includes(item.id);
      const source = item.source;
      const placeCampus = allCampuses.find((entry) => entry.id === item.campusId);
      const location = favorites && item.campusId !== state.selected ? placeCampus?.name : item.area;
      return <View key={item.id} style={formStyles.case}>
        <View style={styles.placeHeader}>
          <Text style={styles.kind}>{w(item.kind)}</Text>
          <Text style={formStyles.hint}>{w(item.source ? 'directory' : 'personal')}</Text>
        </View>
        <Text accessibilityRole="header" style={styles.placeTitle}>{item.title}</Text>
        {(location || item.day) && <Text style={formStyles.hint}>{[location, item.day && date(language, item.day, 'full')].filter(Boolean).join(' · ')}</Text>}
        <Text style={formStyles.label}>{item.price === null ? w('priceUnknown') :
          item.price === 0 ? w('free') : ledgerMoney(language, item.price, item.currency)}</Text>
        {!!item.condition && <Text style={formStyles.hint}>{item.condition}</Text>}
        {item.observedOn && <Text style={formStyles.hint}>{w('priceDate')} · {date(language, item.observedOn, 'full')}</Text>}
        <View style={formStyles.wrap}>
          <Action label={w('budget')} onPress={() => visit(item)} />
          <Action label={w(starred ? 'removeFavorite' : 'addFavorite')} secondary disabled={busy} selected={starred} onPress={() => {
            const next = starred ? state.favorites.filter((id) => id !== item.id) : [...state.favorites, item.id];
            void save({ ...state, favorites: next });
          }} />
          {source ? <Action label={w('source')} secondary onPress={() => {
            setLinkError(false);
            void Linking.openURL(source).catch(() => setLinkError(true));
          }} /> : <Action label={w('editPlace')} secondary disabled={busy} onPress={() => changePanel({ kind: 'edit', place: item })} />}
        </View>
      </View>;
    })}
    {visible.length > limit && <Action label={word(language, 'more')} secondary onPress={() => setLimit(limit + 12)} />}
  </>;
}

const styles = StyleSheet.create({
  heading: { fontSize: 35, fontWeight: '800', letterSpacing: -1.55, color: '#18251E' },
  placeHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', columnGap: 10 },
  kind: { fontWeight: '700', color: '#23553E', fontSize: 13 },
  placeTitle: { color: '#18251E', fontSize: 21, fontWeight: '700', letterSpacing: -0.35 },
});
