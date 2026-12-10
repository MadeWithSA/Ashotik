// Ashotik — unified data, i18n (RU/UZ/EN), geo & storage
export const DISTRICTS = {
  yu: [41.355, 69.285],
  mu: [41.335, 69.33],
  ya: [41.295, 69.265],
  sh: [41.325, 69.245],
  ch: [41.275, 69.205],
  mi: [41.305, 69.29],
  al: [41.335, 69.22],
  se: [41.265, 69.23],
};

export const DISTRICT_NAMES = {
  yu: ['Юнусабадский', 'Yunusobod', 'Yunusabad'],
  mu: ['Мирзо-Улугбекский', "Mirzo Ulug'bek", 'Mirzo Ulugbek'],
  ya: ['Яккасарайский', 'Yakkasaroy', 'Yakkasaray'],
  sh: ['Шайхантахурский', 'Shayxontohur', 'Shaykhantakhur'],
  ch: ['Чиланзарский', 'Chilonzor', 'Chilanzar'],
  mi: ['Мирабадский', 'Mirobod', 'Mirabad'],
  al: ['Алмазарский', 'Olmazor', 'Almazar'],
  se: ['Сергелийский', 'Sergeli', 'Sergeli'],
};

export const LANDMARKS = [
  ['Tashkent City', 41.3139, 69.25],
  ['Сквер Амира Темура', 41.3111, 69.2797],
  ['Mega Planet', 41.3428, 69.287],
  ['м. Буюк Ипак Йули', 41.333, 69.335],
  ['м. Чиланзар', 41.275, 69.204],
  ['Южный вокзал', 41.2744, 69.2796],
];

export const SERVICES = [
  ['cons', 'cons'],
  ['caries', 'caries'],
  ['impl', 'impl'],
  ['brace', 'brace'],
  ['clean', 'clean'],
  ['white', 'white'],
  ['ext', 'ext'],
  ['kid', 'kid'],
];

export const PHOTO_MAP = {
  1: '01_clinic_pistachio_oak.png',
  2: '02_digital_3d_scanner_room.png',
  3: '03_pediatric_dental_room.png',
  4: '04_orthodontic_office.png',
  5: '05_implantology_surgery_suite.png',
  6: '06_vip_patient_lounge.png',
  7: '07_hygiene_whitening_room.png',
  8: '08_sterilization_lab.png',
  9: '09_clinic_reception_clean.png',
  10: '10_clinic_facade_clean.png',
  11: '11_modern_dental_chair.png',
  12: '12_dentist_with_tablet.png',
};

export const I18N = {
  // Navigation (5 distinct pages)
  nv0: ['Главная', 'Bosh sahifa', 'Home'],
  nv1: ['Клиники', 'Klinikalar', 'Clinics'],
  nv2: ['Избранное', 'Sevimlilar', 'Favorites'],
  nv3: ['Запись', 'Yozilish', 'Booking'],
  nv4: ['Профиль', 'Profil', 'Profile'],
  adm: ['Админ', 'Admin', 'Admin'],

  // Footer
  ftd: [
    'Агрегатор-навигатор стоматологий Ташкента: честные цены в сумах, рейтинг и онлайн-запись за 1 минуту.',
    "Toshkent stomatologiyalari agregator-navigatori: so'mdagi halol narxlar, reyting va 1 daqiqada onlayn yozilish.",
    'Tashkent dental clinic finder: transparent prices in UZS, verified ratings, and 1-minute online booking.',
  ],
  ftc: ['Контакты', 'Aloqa', 'Contacts'],

  // Home — About us & Hero
  heroTag: ['Навигатор стоматологий №1 в Ташкенте', 'Toshkentdagi №1 stomatologiya navigatori', '#1 Dental Finder in Tashkent'],
  aboutTitle: ['Ashotik — ваш гид по стоматологиям Ташкента', 'Ashotik — Toshkent stomatologiyalari bo‘yicha yo‘lboshchingiz', 'Ashotik — your guide to Tashkent dental clinics'],
  aboutSub: [
    'Мы объединили лучшие клиники всех 8 районов города в одном месте. Сравнивайте реальные цены в сумах, читайте проверенные отзывы пациентов и записывайтесь на приём без звонков и очередей.',
    "Biz shaharning barcha 8 tumanidagi eng yaxshi klinikalarni bir joyda jamladik. So'mdagi haqiqiy narxlarni solishtiring, bemorlarning tekshirilgan sharhlarini o'qing va qo'ng'iroqlarsiz onlayn yoziling.",
    'We brought together top clinics across all 8 districts of Tashkent. Compare real prices in UZS, read verified patient reviews, and book appointments online without calls or queues.',
  ],
  aboutStoryTitle: ['Коротко о нас', 'Biz haqimizda qisqacha', 'About us in brief'],
  aboutStory1: [
    'Поиск хорошего стоматолога в Ташкенте часто превращается в квест с десятком звонков и непонятными прайсами. Команда Ashotik создала прозрачную платформу, где каждая клиника проходит проверку лицензий, оборудования и реальных отзывов.',
    "Toshkentda yaxshi stomatolog topish ko'pincha o'nlab qo'ng'iroqlar va noaniq narxlarga aylanadi. Ashotik jamoasi har bir klinika litsenziyasi, uskunalari va haqiqiy sharhlar asosida tekshiriladigan shaffof platforma yaratdi.",
    'Finding a trusted dentist in Tashkent often turns into dozens of phone calls and unclear price lists. Ashotik built a transparent platform where every clinic is vetted for equipment, doctors, and real patient reviews.',
  ],
  aboutStory2: [
    'Умный алгоритм подбора учитывает ваш район, бюджет и нужную услугу — от бесплатной консультации до имплантации и детской стоматологии.',
    "Aqlli tanlash algoritmi tumaningiz, byudjetingiz va kerakli xizmatni — bepul konsultatsiyadan tortib implantatsiya va bolalar stomatologiyasigacha hisobga oladi.",
    'Our smart matching engine factors in your district, budget, and needed treatment — from free checkups to implants and pediatric care.',
  ],

  // Home stats & features
  stClinics: ['Проверенных клиник', 'Tekshirilgan klinikalar', 'Verified clinics'],
  stDistricts: ['Районов Ташкента', 'Toshkent tumanlari', 'Tashkent districts'],
  stReviews: ['Реальных отзывов', 'Haqiqiy sharhlar', 'Verified reviews'],
  stFree: ['Первичная консультация', 'Birlamchi konsultatsiya', 'Initial consultation'],

  why: ['Почему выбирают Ashotik', 'Nima uchun Ashotik tanlanadi', 'Why choose Ashotik'],
  w1: ['Прозрачные цены в UZS', "So'mdagi shaffof narxlar", 'Transparent UZS pricing'],
  w1d: ['Актуальный прайс-лист по каждой услуге до визита в клинику', 'Klinikaga borishdan oldin har bir xizmat bo‘yicha aniq narxlar', 'Up-to-date price list for every procedure before your visit'],
  w2: ['Проверенные врачи и отзывы', 'Tekshirilgan shifokorlar va sharhlar', 'Vetted doctors & reviews'],
  w2d: ['Рейтинги формируются только на основе реальных визитов', 'Reytinglar faqat haqiqiy tashriflar asosida shakllanadi', 'Ratings built strictly from real patient appointments'],
  w3: ['Мгновенная онлайн-запись', 'Tezkor onlayn yozilish', 'Instant online booking'],
  w3d: ['Бронируйте удобное время 24/7 с подтверждением статуса в кабинете', 'Kabinetda holatni kuzatish bilan 24/7 qulay vaqtni band qiling', 'Book your preferred slot 24/7 and track status in your profile'],
  w4: ['Умный радар локации', 'Aqlli joylashuv radari', 'Smart location radar'],
  w4d: ['Находим ближайшую клинику рядом с домом, работой или метро', 'Uy, ish yoki metro yaqinidagi eng yaqin klinikani topamiz', 'Find the closest clinic near your home, office, or metro'],

  // Home radar & quick matcher
  locw: ['Локатор Ташкента', 'Toshkent lokatori', 'Tashkent locator'],
  loc: ['Определить мою локацию', 'Joylashuvimni aniqlash', 'Detect my location'],
  lmp: ['Выберите ближайший ориентир', "Eng yaqin mo'ljalni tanlang", 'Pick nearest landmark'],
  loca: ['Локация определена', 'Joylashuv aniqlandi', 'Location detected'],
  nloc: ['Определите локацию, чтобы увидеть расстояние до клиник', 'Klinikalargacha masofani ko‘rish uchun joylashuvni aniqlang', 'Detect location to see exact distance to clinics'],
  nst: ['Ближайшая к вам клиника', 'Sizga eng yaqin klinika', 'Closest clinic to you'],
  cnt: ['клиник в базе', 'klinika bazada', 'clinics listed'],
  away: ['км от вас', 'km sizdan', 'km away'],

  matcherTitle: ['Умный подбор за 10 секунд', '10 soniyada aqlli tanlov', 'Smart match in 10 seconds'],
  matcherSub: ['Укажите услугу и бюджет — подберём идеальную клинику и сразу откроем запись', 'Xizmat va byudjetni belgilang — mos klinikani topamiz', 'Select treatment & budget — we match the best clinic and open booking'],
  budgetLbl: ['Ваш бюджет до', 'Byudjetingizgacha', 'Your budget up to'],
  priorityLbl: ['Что важнее', 'Nima muhimroq', 'Top priority'],
  prRat: ['Высший рейтинг ★', 'Yuqori reyting ★', 'Highest rating ★'],
  prCost: ['Выгодная цена 💰', 'Qulay narx 💰', 'Best price 💰'],
  prNear: ['Ближе ко мне 📍', 'Menga yaqin 📍', 'Closest to me 📍'],
  matchBtn: ['Подобрать клинику', 'Klinika tanlash', 'Find best clinic'],

  goCat: ['Открыть каталог клиник', 'Klinikalar katalogini ochish', 'Explore clinics catalog'],
  goBook: ['Записаться на приём', 'Qabulga yozilish', 'Book appointment'],

  // Clinics page
  ph: ['Название клиники, метро, улица или врач…', "Klinika nomi, metro, ko'cha yoki shifokor…", 'Clinic name, metro, street or doctor…'],
  alld: ['Все районы', 'Barcha tumanlar', 'All districts'],
  allp: ['Любой бюджет', 'Istalgan byudjet', 'Any budget'],
  p1: ['$ Эконом', '$ Iqtisod', '$ Economy'],
  p2: ['$$ Комфорт', '$$ Komfort', '$$ Comfort'],
  p3: ['$$$ Премиум', '$$$ Premium', '$$$ Premium'],
  s0: ['Рекомендуемые', 'Tavsiya etilgan', 'Recommended'],
  s1: ['Высокий рейтинг (5.0 →)', 'Yuqori reyting (5.0 →)', 'Top rating (5.0 →)'],
  s2: ['Сначала дешевле', 'Avval arzonlari', 'Cheapest first'],
  s3: ['Ближайшие ко мне', 'Menga yaqinlari', 'Nearest to me'],
  q1: ['Рядом (< 3 км)', 'Yaqin (< 3 km)', 'Near (< 3 km)'],
  more: ['Подробнее и отзывы', 'Batafsil va sharhlar', 'Details & reviews'],
  book: ['Записаться', 'Yozilish', 'Book'],
  rv: ['отзывов', 'sharh', 'reviews'],
  from: ['от', 'dan', 'from'],
  free: ['Бесплатно', 'Bepul', 'Free'],
  h24: ['24/7', '24/7', '24/7'],
  inst: ['Рассрочка 0%', "Bo'lib to'lash 0%", '0% installments'],
  kids: ['Детский врач', 'Bolalar shifokori', 'Pediatric dentist'],
  empty: ['По вашему запросу клиники не найдены', "So'rovingiz bo'yicha klinikalar topilmadi", 'No clinics match your filters'],
  rst: ['Сбросить фильтры', 'Filtrlarni tozalash', 'Reset filters'],

  // Clinic details modal
  addrs: ['Адрес', 'Manzil', 'Address'],
  wh: ['График работы', 'Ish jadvali', 'Working hours'],
  pl: ['Прайс-лист услуг', 'Xizmatlar narxlari', 'Service price list'],
  rvs: ['Отзывы пациентов', 'Bemorlar sharhlari', 'Patient reviews'],
  addr: ['Оставить отзыв', 'Sharh qoldirish', 'Leave a review'],
  rtx: ['Поделитесь впечатлениями о приёме…', 'Qabul haqida taassurotlaringiz bilan o‘rtoqlashing…', 'Share your visit experience…'],
  snd: ['Опубликовать отзыв', 'Sharhni joylash', 'Publish review'],
  tr2: ['Спасибо! Ваш отзыв опубликован', 'Rahmat! Sharhingiz e’lon qilindi', 'Thank you! Your review is published'],

  // Favorites page
  favs: ['Избранные клиники', 'Sevimli klinikalar', 'Favorite clinics'],
  favsSub: ['Сохраняйте понравившиеся стоматологии, сравнивайте цены и записывайтесь в один клик', 'Yoqqan stomatologiyalarni saqlang, narxlarni solishtiring va bir bosishda yoziling', 'Save your preferred dental clinics, compare prices, and book in one click'],
  noFav: ['В избранном пока пусто. Нажмите ♥ на карточке любой клиники, чтобы сохранить её сюда.', "Sevimlilar hozircha bo'sh. Saqlash uchun istalgan klinika kartochkasidagi ♥ belgisini bosing.", 'Your favorites list is empty. Tap ♥ on any clinic card to save it here.'],
  tf: ['Добавлено в избранное ♥', "Sevimlilarga qo'shildi ♥", 'Added to favorites ♥'],
  tu: ['Удалено из избранного', "Sevimlilardan o'chirildi", 'Removed from favorites'],
  clearFav: ['Очистить избранное', "Sevimlilarni tozalash", 'Clear favorites'],

  // Booking page
  bookT: ['Запись на стоматологию', 'Stomatologiyaga yozilish', 'Dental appointment booking'],
  bookD: ['Оформите онлайн-запись в выбранную клинику или управляйте своими активными визитами', 'Tanlangan klinikaga onlayn yoziling yoki faol tashriflaringizni boshqaring', 'Schedule an online visit or manage your upcoming dental appointments'],
  pickC: ['Выберите клинику', 'Klinikani tanlang', 'Select clinic'],
  pickS: ['Необходимая услуга', 'Kerakli xizmat', 'Treatment / Service'],
  pickD: ['Дата приёма', 'Qabul sanasi', 'Appointment date'],
  pickT: ['Удобное время', 'Qulay vaqt', 'Preferred time'],
  yourN: ['Ваше имя', 'Ismingiz', 'Your name'],
  phone: ['Номер телефона', 'Telefon raqami', 'Phone number'],
  comment: ['Комментарий врачу (необязательно)', 'Shifokorga izoh (ixtiyoriy)', 'Note for doctor (optional)'],
  sendB: ['Подтвердить запись', 'Yozilishni tasdiqlash', 'Confirm booking'],
  bkOk: ['Заявка на приём успешно создана!', 'Qabulga ariza muvaffaqiyatli yaratildi!', 'Appointment request created!'],
  badPhone: ['Введите телефон в формате +998XXXXXXXXX', 'Telefonni +998XXXXXXXXX formatida kiriting', 'Enter phone in +998XXXXXXXXX format'],
  fillAll: ['Заполните имя, дату и клинику', 'Ism, sana va klinikani to‘ldiring', 'Please fill in name, date, and clinic'],
  activeBookings: ['Ваши записи на приём', 'Sizning qabulga yozuvlaringiz', 'Your dental appointments'],
  noBk: ['У вас пока нет активных записей. Заполните форму слева, чтобы записаться.', "Hozircha faol yozuvlaringiz yo'q. Yozilish uchun chapdagi shaklni to'ldiring.", 'You have no appointments yet. Use the form to schedule your visit.'],
  cancelBk: ['Отменить', 'Bekor qilish', 'Cancel'],
  confirmBk: ['Подтвердить', 'Tasdiqlash', 'Confirm'],
  estPrice: ['Ориентировочная стоимость', 'Taxminiy narx', 'Estimated cost'],

  // Profile page
  profile: ['Личный профиль', 'Shaxsiy profil', 'Personal profile'],
  profileSub: ['Управляйте персональными данными, темой оформления и языком интерфейса', "Shaxsiy ma'lumotlar, mavzu va interfeys tilini boshqaring", 'Manage your personal details, appearance theme, and interface language'],
  personalInfo: ['Данные пациента', "Bemor ma'lumotlari", 'Patient details'],
  districtLbl: ['Ваш район в Ташкенте', 'Toshkentdagi tumaningiz', 'Your district in Tashkent'],
  allergyLbl: ['Медицинские заметки / аллергии', 'Tibbiy eslatmalar / allergiyalar', 'Medical notes / allergies'],
  saveProfile: ['Сохранить профиль', 'Profilni saqlash', 'Save profile'],
  profileSaved: ['Данные профиля сохранены', "Profil ma'lumotlari saqlandi", 'Profile details saved'],
  settings: ['Оформление и язык', 'Dizayn va til', 'Appearance & Language'],
  lang: ['Язык интерфейса', 'Interfeys tili', 'Interface language'],
  theme: ['Цветовая тема (Light / Dark Mode)', 'Rang mavzusi (Light / Dark Mode)', 'Color theme (Light / Dark Mode)'],
  light: ['Светлая тема', "Yorug' mavzu", 'Light Mode'],
  dark: ['Тёмная тема', "Qorong'u mavzu", 'Dark Mode'],
  statsTitle: ['Ваша активность', 'Sizning faolligingiz', 'Your activity'],

  // Services
  cons: ['Первичная консультация', 'Birlamchi konsultatsiya', 'Initial consultation'],
  caries: ['Лечение кариеса', 'Kariesni davolash', 'Caries treatment'],
  impl: ['Имплантация зуба', 'Tish implantatsiyasi', 'Dental implant'],
  brace: ['Установка брекетов', "Breketlar o'rnatish", 'Braces installation'],
  clean: ['Профессиональная чистка', 'Professional tozalash', 'Professional cleaning'],
  white: ['Отбеливание зубов', 'Tishlarni oqartirish', 'Teeth whitening'],
  ext: ['Удаление зуба', 'Tishni olib tashlash', 'Tooth extraction'],
  kid: ['Детский стоматолог', 'Bolalar stomatologi', 'Pediatric visit'],

  // Statuses & Admin
  stn: ['Новая заявка', 'Yangi ariza', 'New'],
  stc: ['Подтверждена', 'Tasdiqlangan', 'Confirmed'],
  stx: ['Отменена', 'Bekor qilingan', 'Cancelled'],
  add: ['Добавить клинику', "Klinika qo'shish", 'Add clinic'],
  ed: ['Редактировать', 'Tahrirlash', 'Edit'],
  del: ['Удалить', "O'chirish", 'Delete'],
  cfm: ['Удалить клинику', "Klinikani o'chirish", 'Delete clinic'],
  no: ['Отмена', 'Bekor qilish', 'Cancel'],
  sv: ['Сохранить', 'Saqlash', 'Save'],
  rdb: ['Сбросить базу', 'Bazani tiklash', 'Reset database'],
  srch: ['Поиск…', 'Qidiruv…', 'Search…'],
  cn: ['Название', 'Nomi', 'Name'],
  ds: ['Район', 'Tuman', 'District'],
  ac: ['Действия', 'Amallar', 'Actions'],
  lg: ['Логин', 'Login', 'Login'],
  pw: ['Пароль', 'Parol', 'Password'],
  ent: ['Войти', 'Kirish', 'Enter'],
  out: ['Выйти', 'Chiqish', 'Logout'],
  demo: ['Демо: salom / 0000', 'Demo: salom / 0000', 'Demo: salom / 0000'],
  bad: ['Неверный логин или пароль', "Login yoki parol noto'g'ri", 'Wrong login or password'],
  dash: ['Дашборд', 'Dashboard', 'Dashboard'],
  clinics: ['Клиники', 'Klinikalar', 'Clinics'],
  bookings: ['Заявки', 'Arizalar', 'Bookings'],
  k1: ['Клиник', 'Klinikalar', 'Clinics'],
  k2: ['Ср. рейтинг', "O'rt. reyting", 'Avg rating'],
  k3: ['Просмотры', "Ko'rishlar", 'Views'],
  k4: ['Заявки', 'Arizalar', 'Bookings'],
  k5: ['В избранном', 'Sevimlilarda', 'Favorites'],
  byd: ['По районам', 'Tumanlar boʻyicha', 'By district'],
  byp: ['По цене', 'Narx boʻyicha', 'By price'],
  lastb: ['Последние заявки', 'Oxirgi arizalar', 'Latest bookings'],
};

export function t(key, lang = 'ru') {
  const idx = { ru: 0, uz: 1, en: 2 }[lang] ?? 0;
  return I18N[key]?.[idx] ?? key;
}

export function dn(code, lang = 'ru') {
  const idx = { ru: 0, uz: 1, en: 2 }[lang] ?? 0;
  return DISTRICT_NAMES[code]?.[idx] ?? code;
}

export function photoSrc(img) {
  if (!img) return '/photos/01_clinic_pistachio_oak.png';
  if (img.startsWith('p:')) {
    const n = parseInt(img.slice(2), 10);
    return `/photos/${PHOTO_MAP[n] || PHOTO_MAP[1]}`;
  }
  return img;
}

export function hav(lat1, lng1, lat2, lng2) {
  const r = Math.PI / 180;
  const x =
    Math.sin(((lat2 - lat1) * r) / 2) ** 2 +
    Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lng2 - lng1) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}

const TIER = {
  caries: [150000, 250000, 450000],
  impl: [3500000, 4500000, 7500000],
  brace: [6000000, 9000000, 15000000],
  clean: [100000, 180000, 350000],
  white: [400000, 800000, 1800000],
  ext: [80000, 150000, 300000],
  kid: [100000, 150000, 250000],
};

export function seedClinics() {
  const base = [
    ['DentaLux Tashkent', 'mu', 'ул. Буюк Ипак Йули, 105', 'м. Буюк Ипак Йули', 41.338, 69.334, 3, 4.9, 214, 1, 0, 1, 'Dr. Akmal Rahimov'],
    ['SmileCraft Clinic', 'yu', 'пр-т Амира Темура, 88', 'ор-р Mega Planet', 41.35, 69.285, 2, 4.8, 168, 0, 1, 1, 'Dr. Nilufar Karimova'],
    ['Tashkent Dental Studio', 'sh', 'ул. Навои, 24', 'ор-р Tashkent City', 41.325, 69.248, 3, 5.0, 97, 0, 1, 0, 'Dr. Sherzod Ismoilov'],
    ['Oq Tish Med', 'ch', 'квартал 5, дом 12', 'м. Чиланзар', 41.275, 69.204, 1, 4.6, 311, 0, 1, 1, 'Dr. Malika Yusupova'],
    ['EuroDent Grand', 'ya', 'ул. Шота Руставели, 45', 'ор-р ТВ-центр', 41.295, 69.265, 3, 4.9, 142, 0, 0, 0, 'Dr. Timur Abdullaev'],
    ['Mirabad Family Dental', 'mi', 'ул. Нукусская, 71', 'м. Мирабад', 41.305, 69.29, 2, 4.7, 189, 0, 1, 1, 'Dr. Zilola Nazarova'],
    ['Medion Stom Center', 'al', 'ул. Беруни, 18', 'м. Беруни', 41.335, 69.22, 2, 4.5, 126, 0, 0, 0, 'Dr. Bobur Saidov'],
    ['Sergeli Modern Dent', 'se', 'ул. Янги Сергели, 32', 'Рынок Сергели', 41.265, 69.23, 1, 4.4, 203, 1, 0, 0, 'Dr. Dilshod Tursunov'],
  ];

  return base.map((r, i) => {
    const id = i + 1;
    const s = { cons: 0 };
    for (const k in TIER) {
      s[k] = Math.round((TIER[k][r[6] - 1] * (0.95 + (id % 4) * 0.04)) / 1000) * 1000;
    }
    if (!r[11]) delete s.kid;

    return {
      id,
      name: r[0],
      d: r[1],
      addr: r[2],
      lm: r[3],
      lat: r[4],
      lng: r[5],
      p: r[6],
      r: r[7],
      n: r[8],
      f: { h24: !!r[9], inst: !!r[10], kids: !!r[11] },
      dr: r[12],
      img: `p:${id}`,
      s,
      desc: {
        ru: `${r[0]} — современная стоматология в районе ${DISTRICT_NAMES[r[1]][0]} с опытными врачами, цифровой 3D-диагностикой и комфортной атмосферой без боли.`,
        uz: `${r[0]} — ${DISTRICT_NAMES[r[1]][1]} tumanidagi tajribali shifokorlar va raqamli 3D-diagnostikaga ega zamonaviy stomatologiya.`,
        en: `${r[0]} is a modern dental clinic in ${DISTRICT_NAMES[r[1]][2]} with experienced doctors, digital 3D diagnostics, and a calm pain-free atmosphere.`,
      },
      rev: [
        { n: 'Dilnoza', s: 5, t: 'Zo‘r xizmat, og‘riqsiz davolashdi!', dt: '2026-10-12' },
        { n: 'Алексей', s: 5, t: 'Очень чистая клиника, вежливый персонал и понятный прайс.', dt: '2026-11-04' },
      ],
    };
  });
}

export function loadDB() {
  try {
    const raw = localStorage.getItem('ash_db');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.c) && parsed.c.length > 0) {
        return {
          c: parsed.c,
          f: Array.isArray(parsed.f) ? parsed.f : [],
          b: Array.isArray(parsed.b) ? parsed.b : [],
          v: parsed.v || 0,
          fa: parsed.fa || 0,
        };
      }
    }
  } catch {}
  return { c: seedClinics(), f: [], b: [], v: 0, fa: 0 };
}

export function saveDB(db) {
  localStorage.setItem('ash_db', JSON.stringify(db));
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem('ash_profile');
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    name: 'Азиз Каримов',
    phone: '+998901234567',
    district: 'yu',
    notes: '',
  };
}

export function saveProfile(prof) {
  localStorage.setItem('ash_profile', JSON.stringify(prof));
}

export function fmt(n, lang = 'ru') {
  if (n === 0 || n === '0') return t('free', lang);
  return new Intl.NumberFormat('ru-RU').format(n) + ' UZS';
}

export function pr(c) {
  return '$'.repeat(c.p || 1);
}
