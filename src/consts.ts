// Факты о салоне. Всё здесь взято с monreal.lviv.ua; выдуманного нет.
// Расхождение источников по второму адресу — см. PRODUCT.md, Open decisions.

export const SITE = 'https://monreal.lviv.ua';

// Префикс для внутренних ссылок и ассетов из public/.
// На GitHub Pages base = '/monreal/', на своём домене base = '/' и u() становится тождеством.
export const u = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, '');
export const NAME = 'Студія краси Mon Real Beauté';
export const CITY = 'Львів';

// Виджет записи клиента. Тема виджета настраивается в кабинете BeautyPro — задача клиента.
export const BOOKING_URL = 'https://beautyprosoftware.com/b/757467/order/details';

// TODO(клиент): подставить реальный GA4 Measurement ID. Пока плейсхолдер — событий не будет.
export const GA_ID = 'G-XXXXXXXXXX';

export const EMAIL = 'lviv.monreal@gmail.com';

export const LOCATIONS = [
  {
    id: 'chornovola',
    street: 'пр-т В. Чорновола, 67-Б',
    landmark: 'біля ТЦ «Інтерсіті»',
    phone: '+380966463881',
    phoneLabel: '+380 (96) 646-38-81',
    maps: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('Mon Real Beaute, проспект Вячеслава Чорновола, 67Б, Львів'),
  },
  {
    id: 'shevchenka',
    street: 'вул. Шевченка, 21',
    landmark: 'ЖК «Велика Британія»',
    phone: '+380996463881',
    phoneLabel: '+380 (99) 646-38-81',
    maps: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('вулиця Шевченка, 21, Львів'),
  },
] as const;

export const HOURS = [
  { days: 'Пн–Сб', time: '10:00–20:00' },
  { days: 'Нд', time: '10:00–16:00' },
];
// Формат Schema.org для тех же часов
export const HOURS_SCHEMA = ['Mo-Sa 10:00-20:00', 'Su 10:00-16:00'];

export const SOCIAL = {
  instagram: 'https://www.instagram.com/mon_real_beaute/',
  facebook: 'https://www.facebook.com/466557220046287/',
  // профиль в Google Maps — источник отзывов
  google: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Monreal Studio Львів'),
};

export const NAV = [
  { href: '/poslugy/', label: 'Послуги' },
  { href: '/price/', label: 'Ціни' },
  { href: '/pro-nas/', label: 'Про нас' },
  { href: '/kontakty/', label: 'Контакти' },
];
