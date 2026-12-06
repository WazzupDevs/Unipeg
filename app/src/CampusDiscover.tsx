import React, { useMemo, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import type { Language } from './budget';
import {
  campusLocation, directoryCampuses, matchesSearch, maxPersonalCampuses, maxPersonalPlaces, placeKinds, visitTotal,
  type Campus, type CampusState, type PersonalPlace, type Place, type PlaceKind,
} from './campus';
import { CampusBudgetView, emptyBudgetDraft } from './CampusBudgetView';
import { CatalogImport } from './CatalogImport';
import type { VisitEstimate } from './campusBudget';
import type { CatalogPack } from './catalogPack';
import { CampusWeekPreview } from './CampusWeekPreview';
import { campusCalendars } from './campusCatalogData';
import { discoverable, entryPrice, eventDayAllowed, eventEnd, publicAdmission, registrationClosed, weekEvents } from './campusWeek';
import { agendaWord } from './agendaText';
import { campusWord } from './campusText';
import { addDays, analyze, forecastDay, horizon, maximumRules, yearEnd, type Currency, type Day, type Ledger } from './ledger';
import { Action, Choices, CurrencyChoice, Field, FormActions, amountInput, formStyles, optionalDate, optionalMoney } from './ledgerControls';
import { makeId } from './ledgerForms';
import { ledgerMoney, word } from './ledgerText';
import { availableSpending, comparePlan } from './planComparison';
import { date, t } from './text';

type Props = { language: Language; busy: boolean };
type Panel = { kind: 'campus' | 'pack' | 'budget' } | { kind: 'edit'; place?: PersonalPlace } |
  { kind: 'visit'; place: Place; estimate?: VisitEstimate };
type Filter = 'allPlaces' | 'free' | 'withinRoom' | PlaceKind;
type DiscoverView = 'nearby' | 'campusWeek' | 'campusOffers' | 'favorites';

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

function PlaceVisit({ place, similar, language, busy, ledger, current, today, openLedger, apply, onVisit, close, estimate }: Props & {
  place: Place; similar: Place[]; ledger: Ledger | undefined; current: Day; today: Day; openLedger: () => void; estimate?: VisitEstimate;
  apply: (next: Ledger, visitId: string) => Promise<boolean>; onVisit: (place: Place) => void; close: () => void;
}) {
  const currency = ledger?.currency ?? place.currency;
  const different = currency !== place.currency && place.price !== null;
  const [id] = useState(makeId);
  const [manualPrice, setManualPrice] = useState(() => amountInput(different ? null : place.price, language, currency));
  const [applySource, setApplySource] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [linkError, setLinkError] = useState(false);
  const [transport, setTransport] = useState(() => amountInput(estimate?.currency === currency ? estimate.transport : null, language, currency));
  const [extras, setExtras] = useState(() => amountInput(estimate?.currency === currency ? estimate.extras : null, language, currency));
  const [visitDay, setVisitDay] = useState<string>(place.day && place.day >= current ? place.day : current);
  const [paymentDay, setPaymentDay] = useState<string | undefined>();
  const [expected, setExpected] = useState(true);
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  const show = (amount: number | null) => ledgerMoney(language, amount, currency);
  const outingDay = optionalDate(visitDay);
  const offer = publicAdmission(place, today, outingDay ?? current);
  const canUseOffer = Boolean(offer && place.currency === currency);
  const price = applySource ? amountInput(canUseOffer ? offer?.amount : null, language, currency) : manualPrice;
  const costs = [optionalMoney(price, false, currency), optionalMoney(transport, false, currency), optionalMoney(extras, false, currency)] as const;
  const total = visitTotal(...costs);
  const closed = registrationClosed(place, today);
  const expired = Boolean(place.bulletin && !discoverable(place, today));
  const when = optionalDate(total === 0 ? visitDay : paymentDay ?? visitDay);
  const upper = yearEnd(current);
  const validWhen = when && when >= current && when <= upper;
  const sourceDayValid = Boolean(outingDay && eventDayAllowed(place, today, outingDay));
  const validOuting = outingDay && outingDay >= current && outingDay <= upper && sourceDayValid;
  const accessConfirmed = !closed || registered;
  const alternatives = similar.map((item) => ({
    item,
    estimate: item.currency === currency && (!item.day || item.day === outingDay)
      ? visitTotal(entryPrice(item, today, outingDay ?? current), costs[1], costs[2]) : null,
  })).sort((left, right) =>
    (left.estimate ?? Number.MAX_SAFE_INTEGER) - (right.estimate ?? Number.MAX_SAFE_INTEGER)).slice(0, 3);
  const [entryFee, fare, extra] = costs;
  const result = useMemo(() => ledger && !expired && accessConfirmed && total !== null && validWhen && validOuting && when && outingDay ? comparePlan(ledger, current,
    { kind: 'event', id, name: place.title, date: when, amount: total, category: visitCategory(place.kind),
      visit: { placeId: place.id, day: outingDay, area: place.area, entry: entryFee ?? 0, transport: fare ?? 0, extras: extra ?? 0 } },
    null, expected) : null,
  [ledger, expired, accessConfirmed, total, validWhen, validOuting, when, outingDay, current, id, place, entryFee, fare, extra, expected]);

  return <>
    <View style={formStyles.case}>
      <Action label={w('back')} secondary onPress={close} />
      <Text accessibilityRole="header" style={formStyles.heading}>{place.title}</Text>
      {!!place.condition && <Text style={formStyles.hint}>{place.condition}</Text>}
      {place.day && <Text style={formStyles.detail}>{eventDateLabel(place, language)}</Text>}
      {place.source && <View style={formStyles.wrap}>
        <Action label={w('source')} secondary onPress={() => {
          setLinkError(false);
          if (place.source) void Linking.openURL(place.source).catch(() => setLinkError(true));
        }} />
      </View>}
      {linkError && <Text accessibilityLiveRegion="polite" style={formStyles.warning}>{w('sourceError')}</Text>}
      {expired && <Text style={formStyles.warning}>{w('archivedEvent')}</Text>}
      {closed && <View style={formStyles.block}>
        <Text style={formStyles.warning}>{w('registerClosed')}</Text>
        <View style={formStyles.wrap}><Action label={w('registered')} selected={registered} secondary={!registered}
          onPress={() => setRegistered(!registered)} /></View>
      </View>}
      {(different || (offer && !canUseOffer)) && <Text style={formStyles.hint}>{w('currencyHint')}</Text>}
      {offer && <AdmissionSummary item={place} today={today} on={outingDay ?? current} language={language} />}
      {offer && canUseOffer && !applySource && <View style={formStyles.wrap}>
        <Action label={w(offer.audience === 'everyone' ? 'applyAdmission' : 'applyStudentAdmission')} onPress={() => setApplySource(true)} secondary />
      </View>}
      <Field label={`${w('visitPrice')} · ${currency}`} value={price} change={(value) => { setApplySource(false); setManualPrice(value); }} type="money" />
      <Field label={w('visitTransport')} value={transport} change={setTransport} type="money" />
      <Field label={w('visitExtras')} value={extras} change={setExtras} type="money" />
      {ledger && <Field label={agendaWord(language, 'planDay')} value={visitDay} change={setVisitDay} type="date" placeholder={word(language, 'dateHint')} />}
      {ledger && total !== 0 && <Field label={w('visitDay')} value={paymentDay ?? visitDay} change={setPaymentDay} type="date" placeholder={word(language, 'dateHint')} />}
      {ledger && (!validWhen || !validOuting) && <Text style={formStyles.warning}>{w(place.bulletin && !sourceDayValid ? 'sourceDayInvalid' : 'dateRange')}</Text>}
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
        <Action label={`${item.title} · ${ledgerMoney(language, entryPrice(item, today, outingDay ?? current), item.currency)}`}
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

function eventDateLabel(item: Place, language: Language): string {
  if (!item.day) return '';
  const end = eventEnd(item);
  const start = date(language, item.day, 'full');
  if (end && item.day < end) return `${start} – ${date(language, end, 'full')}`;
  return [start, item.bulletin?.startTime].filter(Boolean).join(' · ');
}

function AdmissionSummary({ item, today, on, language }: { item: Place; today: Day; on?: Day; language: Language }) {
  const offer = publicAdmission(item, today, on);
  if (!offer) return null;
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  return <View style={styles.offer}>
    <Text style={formStyles.label}>{w('sourceFee')} · {ledgerMoney(language, offer.amount, item.currency)}</Text>
    {offer.audience === 'campusStudents' && <Text style={formStyles.hint}>{w('studentAdmission')}</Text>}
    {offer.observedOn !== item.bulletin?.reviewedOn && <Text style={formStyles.hint}>
      {w('confirmedOn')} · {date(language, offer.observedOn, 'full')}
    </Text>}
  </View>;
}

export function CampusDiscover({ state, language, busy, ledger, calendarDay, scrollTop, save, apply, openLedger, initialPlace, initialWeek, publicCatalog, pack, savePack }: Props & {
  state: CampusState; publicCatalog: readonly Place[]; pack: CatalogPack | null; savePack: (pack: CatalogPack) => Promise<boolean>;
  ledger: Ledger | undefined; calendarDay: Day; scrollTop: () => void; initialPlace?: string; initialWeek?: boolean;
  save: (next: CampusState) => Promise<boolean>; apply: (next: Ledger, visitId: string) => Promise<boolean>; openLedger: () => void;
}) {
  const [panel, setPanel] = useState<Panel | null>(() => {
    const place = [...publicCatalog, ...state.places].find((item) => item.id === initialPlace);
    return place ? { kind: 'visit', place } : null;
  });
  const [view, setView] = useState<DiscoverView>(initialWeek ? 'campusWeek' : 'nearby');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('allPlaces');
  const [limit, setLimit] = useState(12);
  const [linkError, setLinkError] = useState(false);
  const [budgetDraft, setBudgetDraft] = useState(emptyBudgetDraft);
  const w = (key: Parameters<typeof campusWord>[1]) => campusWord(language, key);
  const allCampuses = [...directoryCampuses, ...state.campuses];
  const campus = allCampuses.find((item) => item.id === state.selected);
  const places: Place[] = [...publicCatalog, ...state.places];
  const currency = ledger?.currency ?? (campus?.id === 'westend' ? 'EUR' : 'TRY');
  const packed = new Set(pack?.entries.map((entry) => entry.id));
  const weekly = weekEvents(places, campus?.id ?? null, calendarDay);
  const campusCalendar = campus ? campusCalendars[campus.id] : undefined;
  const changeView = (next: DiscoverView) => { setView(next); setFilter('allPlaces'); setQuery(''); setLimit(12); setLinkError(false); };
  const openSource = (source: string) => {
    setLinkError(false);
    void Linking.openURL(source).catch(() => setLinkError(true));
  };
  const room = useMemo(() => {
    if (!ledger) return null;
    const current = forecastDay(ledger, calendarDay);
    const end = horizon(ledger, current, 'short');
    return end ? availableSpending(analyze(ledger, current, end, { trial: null, useExpected: false })) : null;
  }, [ledger, calendarDay]);
  const filters: Filter[] = ['allPlaces', ...placeKinds, 'free'];
  if (room !== null) filters.push('withinRoom');
  const activeFilter = filters.includes(filter) ? filter : 'allPlaces';
  const relevant = view === 'campusWeek' ? weekly : places.filter((item) => {
    if (view === 'favorites') return state.favorites.includes(item.id);
    return item.campusId === (campus?.id ?? null) && discoverable(item, calendarDay) &&
      (view !== 'campusOffers' || Boolean(publicAdmission(item, calendarDay)));
  });
  const visible = relevant.filter((item) => {
    if (!matchesSearch(query, item.title, item.area, w(item.kind))) return false;
    const price = discoverable(item, calendarDay) ? entryPrice(item, calendarDay) : null;
    if (activeFilter === 'free') return price === 0;
    if (activeFilter === 'withinRoom') return item.currency === ledger?.currency && price !== null && room !== null && price <= room;
    return activeFilter === 'allPlaces' || activeFilter === item.kind;
  })
    .sort((left, right) => (left.day ?? '9999').localeCompare(right.day ?? '9999'));
  const full = state.places.length >= maxPersonalPlaces;
  const changePanel = (next: Panel | null) => { setPanel(next); setLinkError(false); scrollTop(); };
  const close = () => changePanel(null);
  const visit = (place: Place, estimate?: VisitEstimate) => changePanel({ kind: 'visit', place, estimate });

  if (panel?.kind === 'pack') return <CatalogImport installed={pack} today={calendarDay} language={language} busy={busy} save={savePack} close={close} />;
  if (panel?.kind === 'budget') return <CampusBudgetView places={places} campusId={campus?.id ?? null} language={language}
    today={calendarDay} currency={currency} draft={budgetDraft} change={setBudgetDraft} open={visit} close={close} />;
  if (panel?.kind === 'campus') return <CampusPicker state={state} language={language} busy={busy} close={close} onPick={async (next) => {
    const campuses = next && !allCampuses.some((item) => item.id === next.id) ? [...state.campuses, next] : state.campuses;
    if (!(await save({ ...state, selected: next?.id ?? null, campuses }))) return false;
    setBudgetDraft(emptyBudgetDraft);
    changeView(view === 'campusWeek' ? view : 'nearby'); close();
    return true;
  }} />;
  if (panel?.kind === 'edit') return <PlaceEditor language={language} busy={busy} existing={panel.place} current={calendarDay}
    defaultCurrency={currency}
    campusId={panel.place ? panel.place.campusId : campus?.id ?? null} close={close} onSave={async (place) => {
      const next = state.places.some((item) => item.id === place.id)
        ? state.places.map((item) => item.id === place.id ? place : item) : [...state.places, place];
      if (!(await save({ ...state, places: next }))) return false;
      changeView('nearby'); close();
      return true;
    }} onDelete={async (id) => {
      const ok = await save({ ...state, places: state.places.filter((item) => item.id !== id),
        favorites: state.favorites.filter((item) => item !== id) });
      if (ok) close();
      return ok;
    }} />;
  if (panel?.kind === 'visit') {
    const place = panel.place;
    return <PlaceVisit key={`${place.id}-${ledger?.id ?? 'none'}`} place={place} estimate={panel.estimate}
      similar={places.filter((item) => item.id !== place.id && item.campusId === place.campusId && item.kind === place.kind &&
        discoverable(item, calendarDay))}
      language={language} busy={busy} ledger={ledger} today={calendarDay} current={ledger ? forecastDay(ledger, calendarDay) : calendarDay}
      openLedger={openLedger} apply={apply} onVisit={(item) => visit(item, panel.estimate)}
      close={panel.estimate ? () => changePanel({ kind: 'budget' }) : close} />;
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
    {view === 'nearby' && campus && <CampusWeekPreview today={calendarDay} count={weekly.length}
      language={language} open={() => changeView('campusWeek')} />}
    <View style={formStyles.block}>
      <View style={formStyles.wrap}>
        {(['nearby', 'campusWeek', 'campusOffers', 'favorites'] as const).map((item) =>
          <Action key={item} label={w(item)} selected={view === item} secondary={view !== item} onPress={() => changeView(item)} />)}
      </View>
      {view === 'campusWeek' && <View style={formStyles.block}>
        <Text style={formStyles.hint}>{date(language, calendarDay, 'full')} – {date(language, addDays(calendarDay, 6), 'full')}</Text>
        {campusCalendar && <View style={formStyles.wrap}>
          <Action label={w('campusCalendar')} onPress={() => openSource(campusCalendar)} secondary />
        </View>}
      </View>}
      <Field label={w('findPlace')} value={query} change={(next) => { setQuery(next); setLimit(12); }} />
      <Choices label={w('category')} options={filters.map((item) => [item, w(item)] as const)}
        value={activeFilter} onChange={(next) => { setFilter(next); setLimit(12); }} />
      {activeFilter === 'withinRoom' && <Text style={formStyles.hint}>{w('roomHint')}</Text>}
      <View style={formStyles.wrap}>
        <Action label={w('filterTotal')} onPress={() => changePanel({ kind: 'budget' })} />
        <Action label={w('addPlace')} disabled={busy || full} secondary onPress={() => changePanel({ kind: 'edit' })} />
        <Action label={w('importPack')} disabled={busy} secondary onPress={() => changePanel({ kind: 'pack' })} />
      </View>
      {full && <Text style={formStyles.hint}>{w('placeLimit')}</Text>}
    </View>
    {linkError && <Text accessibilityLiveRegion="polite" style={formStyles.warning}>{w('sourceError')}</Text>}
    {visible.length === 0 && <Text style={formStyles.hint}>{w(relevant.length ? 'noResults' : view === 'favorites' ? 'noFavorites' : view === 'campusWeek' ? 'weekEmpty' :
      view === 'campusOffers' ? 'offersEmpty' : 'noPlaces')}</Text>}
    {visible.slice(0, limit).map((item) => {
      const starred = state.favorites.includes(item.id);
      const source = item.source;
      const placeCampus = allCampuses.find((entry) => entry.id === item.campusId);
      const location = view === 'favorites' && item.campusId !== state.selected ? placeCampus?.name : item.area;
      const archived = Boolean(item.bulletin && !discoverable(item, calendarDay));
      const offer = publicAdmission(item, calendarDay);
      const closed = registrationClosed(item, calendarDay);
      return <View key={item.id} style={formStyles.case}>
        <View style={styles.placeHeader}>
          <Text style={styles.kind}>{w(item.kind)}</Text>
          <Text style={formStyles.hint}>{w(!item.source ? 'personal' : packed.has(item.id) ? 'packTag' : 'directory')}</Text>
        </View>
        <Text accessibilityRole="header" style={styles.placeTitle}>{item.title}</Text>
        {(location || item.day) && <Text style={formStyles.hint}>{[location, item.day && eventDateLabel(item, language)].filter(Boolean).join(' · ')}</Text>}
        {offer && !archived ? <AdmissionSummary item={item} today={calendarDay} language={language} /> :
          <Text style={formStyles.label}>{item.price === null ? w('priceUnknown') :
            item.price === 0 ? w('free') : ledgerMoney(language, item.price, item.currency)}</Text>}
        {archived && <Text style={formStyles.hint}>{w('archivedEvent')}</Text>}
        {item.bulletin && !archived && <>
          <Text style={formStyles.hint}>{w('confirmedOn')} · {date(language, item.bulletin.reviewedOn, 'full')}</Text>
          {closed ? <Text style={formStyles.warning}>{w('registerClosed')}</Text> :
            item.bulletin.registerBy && <Text style={formStyles.hint}>{w('registerBy')} · {date(language, item.bulletin.registerBy, 'full')}</Text>}
          {item.bulletin.noRegistration && <Text style={formStyles.hint}>{w('noRegistration')}</Text>}
        </>}
        {!!item.condition && <Text style={formStyles.hint}>{item.condition}</Text>}
        {item.observedOn && <Text style={formStyles.hint}>{w('priceDate')} · {date(language, item.observedOn, 'full')}</Text>}
        <View style={formStyles.wrap}>
          <Action label={w('budget')} disabled={archived} onPress={() => visit(item)} />
          <Action label={w(starred ? 'removeFavorite' : 'addFavorite')} secondary disabled={busy} selected={starred} onPress={() => {
            const next = starred ? state.favorites.filter((id) => id !== item.id) : [...state.favorites, item.id];
            void save({ ...state, favorites: next });
          }} />
          {source ? <Action label={w('source')} secondary onPress={() => openSource(source)} /> : <Action label={w('editPlace')} secondary disabled={busy} onPress={() => changePanel({ kind: 'edit', place: item })} />}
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
  offer: { backgroundColor: '#F1F5E6', borderRadius: 10, padding: 10, gap: 3 },
  placeTitle: { color: '#18251E', fontSize: 21, fontWeight: '700', letterSpacing: -0.35 },
});
