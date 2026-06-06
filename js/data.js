/* ============================================================
   Yungata Resorts — DATA + i18n
   ------------------------------------------------------------
   👉 СОБСТВЕНИК: тук редактирате цени и СВОБОДНИ/ЗАЕТИ дати.
   Виж AVAILABILITY по-долу за инструкции.
   ============================================================ */

/* ---- Снимки (свалени локално от стария сайт) ---- */
function wixImg(file) {
  const base = String(file).replace(/~mv2\.(jpg|png)$/, '');
  return 'assets/img/' + base + '.jpg?v=1';
}

/* Лого */
const LOGO = 'assets/logo.png';

/* ---------- Курс ---------- */
const EUR_RATE = 1.95583; // лв за 1 €

/* ============================================================
   ОБЕКТИ
   ============================================================ */
const PROPERTIES = {
  'vila-yungata': {
    id: 'vila-yungata',
    stars: 3,
    available2026: true,
    cover: 'fb6ad6_de6e4e842ee7423bb7bc9de80da2c7c1~mv2.png',
    fromBGN: 66.50, fromEUR: 34,
    name:  { bg: 'Къща за гости „Юнгата“', en: 'Yungata Guest House' },
    place: { bg: 'Синеморец, България', en: 'Sinemorets, Bulgaria' },
    address:{ bg: 'ул. „Капитанска“ 7, Синеморец', en: '7 Kapitanska St, Sinemorets' },
    short: {
      bg: 'Семеен хотел в подножието на парк „Странджа“, на около 80 м от централния плаж „Бутамята“.',
      en: 'A family hotel at the foot of Strandzha Park, about 80 m from the central Butamyata beach.'
    },
    long: {
      bg: 'Къща за гости „Юнгата“ е семеен хотел, разположен в подножието на „Странджа парк“ и на около 80 м от централния плаж „Бутамята“. Разполага с 11 двойни стаи, 6 тройни стаи и 3 двустайни апартамента — всички със самостоятелен санитарен възел, телевизор с кабелна телевизия, хладилник, климатик, WiFi и тераса с маса и столчета. Към хотела има обособена лятна градина с оборудвана кухня, 2 барбекюта и маси за хранене, на разположение на гостите. За най-малките има детски кът. Ако търсите спокойствие, тишина и уют — заповядайте при нас!',
      en: 'Yungata Guest House is a family hotel at the foot of Strandzha Park, about 80 m from the central Butamyata beach. It offers 11 double rooms, 6 triple rooms and 3 two-room apartments — all with private bathroom, cable TV, fridge, air conditioning, WiFi and a terrace with table and chairs. The hotel has a dedicated summer garden with an equipped kitchen, 2 barbecues and dining tables available to guests, plus a kids’ corner. If you are looking for peace, quiet and comfort — you are very welcome!'
    },
    rooms: [
      { key:'double',    name:{bg:'Двойна стая', en:'Double room'},   sub:{bg:'2 възрастни · спалня или 2 единични легла', en:'2 adults · double or twin beds'}, count:11 },
      { key:'triple',    name:{bg:'Тройна стая', en:'Triple room'},   sub:{bg:'3 възрастни', en:'3 adults'}, count:6 },
      { key:'apartment', name:{bg:'Апартамент',  en:'Apartment'},     sub:{bg:'двустаен · до 4 гости · кухн. бокс', en:'two-room · up to 4 guests · kitchenette'}, count:3 },
    ],
    amenities: [
      { ic:'wifi',         bg:'Безплатен WiFi',        en:'Free WiFi' },
      { ic:'wind',         bg:'Климатик',              en:'Air conditioning' },
      { ic:'tv',           bg:'Кабелна телевизия',     en:'Cable TV' },
      { ic:'refrigerator', bg:'Хладилник',             en:'Refrigerator' },
      { ic:'bath',         bg:'Самостоятелна баня',    en:'Private bathroom' },
      { ic:'sun',          bg:'Тераса',                en:'Private terrace' },
      { ic:'utensils-crossed', bg:'Лятна градина с кухня', en:'Summer garden & kitchen' },
      { ic:'flame',        bg:'2 барбекюта',           en:'2 barbecues' },
      { ic:'baby',         bg:'Детски кът',            en:'Kids’ corner' },
      { ic:'waves',        bg:'80 м от плажа',         en:'80 m from the beach' },
      { ic:'trees',        bg:'Парк „Странджа“',       en:'Strandzha Park' },
      { ic:'car',          bg:'Паркинг',               en:'Parking' },
    ],
    gallery: [
      'fb6ad6_45583e1703f648258377afbcaacf367f~mv2.jpg',
      'fb6ad6_c50b7b7da09c4db4971d627b16d0ad03~mv2.jpg',
      'fb6ad6_a67a6369fb1048caa9c4f84ba5d725f6~mv2.jpg',
      'fb6ad6_3740521d9b804fc0b0d6978e5bcf040f~mv2.jpg',
      'fb6ad6_b1e04b512b244a54bb1fac8a4a8b9213~mv2.jpg',
      'fb6ad6_f3570c4da5434c448050855b9fe33375~mv2.jpg',
      'fb6ad6_1261ea83a904485ea217ee5e2a489d6c~mv2.jpg',
      'fb6ad6_01c5843cfbf74c74b28b04cb6b7ab612~mv2.jpg',
    ],
  },

  'penthouse': {
    id: 'penthouse',
    stars: 4,
    available2026: false,
    cover: 'fb6ad6_b9db2dc4290549e9a7aa2266e405a93c~mv2.png',
    fromBGN: null, fromEUR: null,
    name:  { bg: 'Пентхаус „Юнгата“', en: 'Yungata Penthouse' },
    place: { bg: 'Ахтопол, България', en: 'Ahtopol, Bulgaria' },
    address:{ bg: 'ул. „Георги Кондолов“ 20, Ахтопол', en: '20 Georgi Kondolov St, Ahtopol' },
    short: {
      bg: 'Супериорен апартамент на последен етаж в затворен комплекс с асансьор, сезонен басейн и гледка към морето.',
      en: 'A superior top-floor apartment in a gated complex with elevator, seasonal pool and sea views.'
    },
    long: {
      bg: '„Пентхаус Юнгата“ е супериорен апартамент в затворен комплекс на последния етаж с асансьор. Предлага сезонен открит плувен басейн и безплатен WiFi. Луксозен дизайн, модерно обзавеждане и напълно оборудван кухненски бокс. Просторният апартамент се състои от 1 спалня, 1 баня с тоалетна, хол с висок клас разтегателен диван, маса за хранене и тераса със спираща дъха гледка към морето. 2 LED телевизора с кабелна телевизия, собствена баня с душ и сешоар. Кухненският бокс разполага с микровълнова фурна, кафе машина Lavazza, керамични котлони, хладилник с камера и пералня. Безплатен паркинг, само на 50 м от плажа на Ахтопол — първа линия.',
      en: 'Yungata Penthouse is a superior apartment in a gated complex on the top floor with elevator. It offers a seasonal outdoor pool and free WiFi. Luxurious design, modern furnishing and a fully equipped kitchenette. The spacious apartment has 1 bedroom, 1 bathroom with toilet, a living room with a high-class sofa bed, a dining table and a terrace with breathtaking sea views. 2 LED cable TVs, en-suite bathroom with shower and hairdryer. The kitchenette has a microwave, Lavazza coffee machine, ceramic hob, fridge with freezer and a washing machine. Free parking, just 50 m from Ahtopol beach — first line.'
    },
    rooms: [],
    amenities: [
      { ic:'waves',  bg:'Сезонен басейн',        en:'Seasonal pool' },
      { ic:'wifi',   bg:'Безплатен WiFi',        en:'Free WiFi' },
      { ic:'tv',     bg:'2 LED телевизора',      en:'2 LED TVs' },
      { ic:'utensils-crossed', bg:'Оборудван кухн. бокс', en:'Equipped kitchenette' },
      { ic:'coffee', bg:'Кафе машина Lavazza',   en:'Lavazza coffee machine' },
      { ic:'washing-machine', bg:'Пералня',      en:'Washing machine' },
      { ic:'bath',   bg:'Баня с душ и сешоар',   en:'Shower & hairdryer' },
      { ic:'arrow-up-down', bg:'Асансьор',       en:'Elevator' },
      { ic:'car',    bg:'Безплатен паркинг',     en:'Free parking' },
      { ic:'sun',    bg:'Тераса с морска гледка',en:'Sea-view terrace' },
      { ic:'waves',  bg:'50 м от плажа · 1-ва линия', en:'50 m from beach · 1st line' },
      { ic:'wind',   bg:'Климатик',              en:'Air conditioning' },
    ],
    gallery: [
      'fb6ad6_19be62028f7440899cf7f3845b02c311~mv2.jpg',
      'fb6ad6_243056422085415687dae1898977e859~mv2.jpg',
      'fb6ad6_ce7a16f657994530b02b542aa26f0f48~mv2.jpg',
      'fb6ad6_e0a3a62547354d54b191b94f56065d45~mv2.jpg',
      'fb6ad6_cadb8fc71e1d428f9ccd088d3ed85387~mv2.jpg',
      'fb6ad6_85796db2bb5f4c769be0192731b55fc8~mv2.jpg',
      'fb6ad6_04ab9666a1fd4777add7b9c93951a7eb~mv2.jpg',
      'fb6ad6_833aeb923dab4acb8b358b3e0258f575~mv2.jpg',
      'fb6ad6_d1e5c41019324f8ebb96308f143bac98~mv2.jpg',
      'fb6ad6_90b49b8d87704bfaaec39d2354da1280~mv2.jpg',
      'fb6ad6_4c3a90213fbe42a1a96a5bec64efa3e7~mv2.jpg',
      'fb6ad6_b4d5a61b4d4a48b5824b6b94def859e9~mv2.jpg',
      'fb6ad6_886a1ab5d0db4876bdd89ed67847a87f~mv2.jpg',
      'fb6ad6_5c4674c25e994d4685d7ffa12fffa9b2~mv2.jpg',
    ],
  },

  'vila-dvor': {
    id: 'vila-dvor',
    stars: 4,
    available2026: false,
    cover: 'nsplsh_f72c9cfc904241ddbdcafac8d4d444ae~mv2.jpg',
    fromBGN: null, fromEUR: null,
    name:  { bg: 'Самостоятелна вила с двор', en: 'Private Villa with Yard' },
    place: { bg: 'Паралия Офринио, Гърция', en: 'Paralia Ofrynio, Greece' },
    address:{ bg: 'Паралия Офринио, Гърция', en: 'Paralia Ofrynio, Greece' },
    short: {
      bg: 'Самостоятелна лятна вила с двор и прекрасна веранда с гледка към морето. Капацитет 6 + 2 деца.',
      en: 'A standalone summer villa with a yard and a lovely sea-view veranda. Sleeps 6 + 2 children.'
    },
    long: {
      bg: '„Yungata“ Resorts Ви предлага самостоятелна лятна вила с двор и прекрасна веранда с гледка към морето. Състои се от 2 стаи (спалня и единично легло), 1 баня с тоалетна и просторен хол, оборудван с кухня, барбекю и всички необходими електроуреди. Капацитет на гостите 6 + 2 деца. Цените са за 1 нощувка на цялата вила.',
      en: 'Yungata Resorts offers a standalone summer villa with a yard and a beautiful sea-view veranda. It has 2 rooms (a bedroom and a single bed), 1 bathroom with toilet and a spacious living room equipped with a kitchen, barbecue and all necessary appliances. Sleeps 6 + 2 children. Prices are per night for the whole villa.'
    },
    rooms: [],
    amenities: [
      { ic:'home',  bg:'Цяла вила за Вас',       en:'Entire villa to yourself' },
      { ic:'trees', bg:'Двор',                   en:'Private yard' },
      { ic:'sun',   bg:'Веранда с морска гледка',en:'Sea-view veranda' },
      { ic:'utensils-crossed', bg:'Оборудвана кухня', en:'Equipped kitchen' },
      { ic:'flame', bg:'Барбекю',                en:'Barbecue' },
      { ic:'bath',  bg:'Баня с тоалетна',        en:'Bathroom with toilet' },
      { ic:'users', bg:'6 + 2 деца',             en:'Sleeps 6 + 2 children' },
      { ic:'waves', bg:'Близо до морето',        en:'Close to the sea' },
    ],
    gallery: [
      'fb6ad6_4742366afd9d431187e6027cd93058fe~mv2.jpg',
      'fb6ad6_f6473914ba8746659c507be85e83e605~mv2.jpg',
      'fb6ad6_c3bf5c67a0ef4101a2b9e1e6275401f8~mv2.jpg',
      'fb6ad6_49747fa138a84698ad0f4c1eea99bdcf~mv2.jpg',
      'fb6ad6_1534d8a74c5b4ffda5c031047f58faf2~mv2.jpg',
      'fb6ad6_ae6f981e44c1487890d40238e5fc8c7f~mv2.jpg',
      'fb6ad6_261798e51faa47468c392c62d48190fe~mv2.jpg',
      'fb6ad6_6ab6388ad5d144eaaa12149d1cea6a8b~mv2.jpg',
      'fb6ad6_dbc414969d69456e9e145daa93f0f615~mv2.jpg',
      'fb6ad6_3cf57b7bc7b947f583c880999f2dc46a~mv2.jpg',
      'fb6ad6_21e6af3fefa94bfb8a9078717150a026~mv2.jpg',
      'fb6ad6_f2b4ffd914564b4d9961192a58c6b232~mv2.jpg',
      'fb6ad6_fd215a323ab54bfca3caac8563c17405~mv2.jpg',
    ],
  },
};
const PROP_ORDER = ['vila-yungata', 'penthouse', 'vila-dvor'];

/* ============================================================
   ЦЕНИ — Къща за гости „Юнгата“ (Синеморец)
   Сезони + цени на нощувка (лв / €). Редактирай свободно.
   ============================================================ */
const SEASONS = [
  { from:'01.06', to:'30.06', label:{bg:'01.06 – 30.06', en:'01 Jun – 30 Jun'}, peak:false },
  { from:'01.07', to:'31.07', label:{bg:'01.07 – 31.07', en:'01 Jul – 31 Jul'}, peak:false },
  { from:'01.08', to:'25.08', label:{bg:'01.08 – 25.08', en:'01 Aug – 25 Aug'}, peak:true  },
  { from:'26.08', to:'10.09', label:{bg:'26.08 – 10.09', en:'26 Aug – 10 Sep'}, peak:false },
  { from:'11.09', to:'30.09', label:{bg:'11.09 – 30.09', en:'11 Sep – 30 Sep'}, peak:false },
];
const PRICE_ROWS = [
  { key:'double',    name:{bg:'Двойна стая', en:'Double room'}, sub:{bg:'2 възрастни', en:'2 adults'},
    bgn:[66.50, 76.36, 86.15, 76.36, 66.50], eur:[34, 39, 44, 39, 34] },
  { key:'triple',    name:{bg:'Тройна стая', en:'Triple room'}, sub:{bg:'3 възрастни', en:'3 adults'},
    bgn:[76.36, 86.15, 95.84, 86.15, 76.36], eur:[39, 44, 49, 44, 39] },
  { key:'apartment', name:{bg:'Апартамент', en:'Apartment'},   sub:{bg:'до 4 гости', en:'up to 4 guests'},
    bgn:[115.39, 134.95, 154.51, 134.95, 105.73], eur:[59, 69, 79, 69, 54] },
];

/* ============================================================
   НАЛИЧНОСТ  (СОБСТВЕНИК: РЕДАКТИРАЙ ТУК)
   ------------------------------------------------------------
   За всеки обект задай списък със ЗАЕТИ периоди.
   Формат: { from:'YYYY-MM-DD', to:'YYYY-MM-DD' }  (to = последна заета нощ)
   Всичко извън тези периоди се показва като СВОБОДНО (зелено).
   Ако обект няма свободни дати за сезона — остави available2026:false по-горе
   и сложи booked: 'ALL' за да се запълни целият сезон.
   ============================================================ */
const AVAILABILITY = {
  'vila-yungata': {
    booked: [
      { from:'2026-07-05', to:'2026-07-12' },
      { from:'2026-07-20', to:'2026-07-26' },
      { from:'2026-08-08', to:'2026-08-18' },
      { from:'2026-08-28', to:'2026-09-02' },
    ],
  },
  'penthouse': { booked: 'ALL' },
  'vila-dvor': { booked: 'ALL' },
};
/* Сезонът, който показваме в календара */
const SEASON_RANGE = { start:'2026-06-01', end:'2026-09-30' };

/* ============================================================
   ОБЩИ ПРАВИЛА / ПЛАЩАНЕ
   ============================================================ */
const POLICY = {
  deposit: { bg:'30% капаро (или 2 нощувки) в рамките на 2–3 работни дни от комуникацията ни.',
             en:'30% deposit (or 2 nights) within 2–3 working days of our communication.' },
  payment: { bg:'Начини на плащане: по банков път, Изи Пей или Revolut.',
             en:'Payment methods: bank transfer, EasyPay or Revolut.' },
  pos:     { bg:'Не разполагаме с ПОС терминал.',
             en:'We do not have a card (POS) terminal.' },
  checkin: { bg:'Настаняване от 14:00 ч., освобождаване до 12:00 ч.',
             en:'Check-in from 2:00 PM, check-out by 12:00 PM.' },
};

/* Контакти */
const CONTACT = {
  phones: ['0888 646 312', '0883 585 709'],
  email: 'iveta_j@abv.bg',
  instagram: 'https://www.instagram.com/villa.yungata/?hl=en',
  facebook: 'https://www.facebook.com/VilaYungata',
  tiktok: 'https://www.tiktok.com/@yungata.resorts',
};

/* Локации (за начална страница) */
const LOCATIONS = [
  { img:'fb6ad6_c298f11b794d4051a1acfa275e3e75bb~mv2.jpg',
    name:{bg:'Синеморец', en:'Sinemorets'},
    desc:{bg:'Девствени плажове, устието на река Велека и парк „Странджа“.',
          en:'Pristine beaches, the Veleka river mouth and Strandzha Park.'},
    url:'https://en.wikipedia.org/wiki/Sinemorets' },
  { img:'fb6ad6_8002f20fe8014694a70d16b050e952a9~mv2.jpg',
    name:{bg:'Ахтопол', en:'Ahtopol'},
    desc:{bg:'Уютно крайбрежно градче с автентична атмосфера и красив залив.',
          en:'A cosy seaside town with authentic charm and a beautiful bay.'},
    url:'https://en.wikipedia.org/wiki/Ahtopol' },
];

/* Hero изображение (дрон, плаж Синеморец) */
const HERO_IMG = 'fb6ad6_c298f11b794d4051a1acfa275e3e75bb~mv2.jpg';

Object.assign(window, {
  wixImg, LOGO, EUR_RATE, PROPERTIES, PROP_ORDER, SEASONS, PRICE_ROWS,
  AVAILABILITY, SEASON_RANGE, POLICY, CONTACT, LOCATIONS, HERO_IMG
});
