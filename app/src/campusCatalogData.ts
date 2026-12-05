import type { Place } from './campus.ts';

const reviewedOn = '2026-12-06';
const sakarya = {
  campusId: 'esentepe', currency: 'TRY', price: null, observedOn: null, condition: '',
  area: 'Turgut Özal Kültür ve Kongre Merkezi', kind: 'event',
} as const;
const frankfurt = {
  campusId: 'westend', currency: 'EUR', price: null, observedOn: null, condition: '',
  area: 'Campus Westend', kind: 'event',
} as const;

export const campusCalendars: Readonly<Record<string, string>> = {
  esentepe: 'https://etkinlik.sakarya.edu.tr/',
  westend: 'https://www.uni-frankfurt.de/de/events',
};

export const campusCatalog: readonly Place[] = [
  { ...sakarya, id: 'esentepe-deyisler-dec26', title: 'Türk Halk Müziği Konseri: Deyişler', day: '2026-12-07',
    source: 'https://etkinlik.sakarya.edu.tr/trk-halk-mzii-konseri-deyiler',
    bulletin: { reviewedOn, endOn: '2026-12-07', startTime: '20:00' } },
  { ...sakarya, id: 'esentepe-folk-congress-dec26', title: 'Uluslararası Halk Oyunları Kongresi', day: '2026-12-10',
    source: 'https://etkinlik.sakarya.edu.tr/uluslararas-halk-oyunlar-kongresi',
    bulletin: { reviewedOn, endOn: '2026-12-11', startTime: '20:00' } },
  { ...sakarya, id: 'esentepe-berker-dec26', title: 'Prof. Dr. Nihat Berker · Fen Fakültesi etkinliği', day: '2026-12-16',
    source: 'https://etkinlik.sakarya.edu.tr/prof-dr-nihat-berker',
    bulletin: { reviewedOn, endOn: '2026-12-16', startTime: '14:00' } },
  { ...sakarya, id: 'serdivan-illusion-dec26', title: 'Aycey Grand Illusion Show', day: '2026-12-19',
    area: 'Serdivan Belediyesi Kültür ve Kongre Salonu', source: 'https://serdivan.bel.tr/etkinlik/aycey-grand-illusion-show',
    bulletin: { reviewedOn, endOn: '2026-12-19', startTime: '20:00' } },
  { ...frankfurt, id: 'westend-living-dec26', title: 'Living Side by Side', day: '2026-12-07',
    area: 'Campus Westend · IG-Farben-Haus', source: 'https://www.uni-frankfurt.de/de/events?page=1',
    bulletin: { reviewedOn, endOn: '2026-12-07', startTime: '16:00' } },
  { ...frankfurt, id: 'westend-goethe-salon-dec26', title: 'Cornelia Goethe Salon', day: '2026-12-07',
    area: 'Campus Westend · Casino', source: 'https://www.uni-frankfurt.de/de/newsroom/meldungen/pressemitteilungen/2026/vielfalt-im-centrum-geschlechterforschung-aktuell',
    bulletin: { reviewedOn, endOn: '2026-12-07', startTime: '18:00', registerBy: '2026-11-30' } },
  { ...frankfurt, id: 'westend-law-dec26', title: 'Transformationen des Rechts im Anthropozän?', day: '2026-12-08',
    source: 'https://www.uni-frankfurt.de/de/events?page=1',
    bulletin: { reviewedOn, endOn: '2026-12-08', startTime: '16:00' } },
  { ...frankfurt, id: 'westend-data-dialogue-dec26', title: 'RMU Data Dialogue 2026', day: '2026-12-09',
    area: 'Campus Westend · PA', source: 'https://datadialogue.eu/',
    bulletin: { reviewedOn, endOn: '2026-12-11', startTime: '13:00' } },
  { ...frankfurt, id: 'frankfurt-mggu-art-dec26', title: 'Bildgespräch mit Angelika Grünberg', day: '2026-12-12',
    area: 'Museum Giersch · Sachsenhausen', source: 'https://www.mggu.de/kalender/bildgespraech-mit-angelika-gruenberg/',
    bulletin: { reviewedOn, endOn: '2026-12-12', startTime: '15:00', noRegistration: true },
    admission: { amount: 0, audience: 'everyone', observedOn: reviewedOn, validThrough: '2026-12-12' } },
  { ...frankfurt, id: 'frankfurt-mggu', title: 'Museum Giersch', day: null, kind: 'nightlife',
    area: 'Sachsenhausen', source: 'https://www.mggu.de/besuch/',
    admission: { amount: 0, audience: 'campusStudents', observedOn: reviewedOn, validThrough: '2026-12-20' } },
  { ...frankfurt, id: 'westend-dasein', title: 'Cafeteria DASEIN', day: null, kind: 'cafe',
    source: 'https://www.swffm.de/essen-trinken/einrichtungen/goethe-universitaet/campus-westend/cafeteria-dasein/' },
  { ...frankfurt, id: 'westend-anbau', title: 'Mensa Anbau Casino', day: null, kind: 'dining',
    source: 'https://www.swffm.de/essen-trinken/einrichtungen/goethe-universitaet/campus-westend' },
  { ...frankfurt, id: 'westend-rotunde', title: 'Café Rotunde', day: null, kind: 'cafe',
    source: 'https://www.swffm.de/essen-trinken/einrichtungen/goethe-universitaet/campus-westend' },
];
