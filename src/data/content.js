/* Centralised, editable content for Flourish Hajj & Umrah Services.
   Agency: add prices/dates/hotels here only after confirming them.
   Never link the old advertised domain — it opens an unrelated gambling page. */

export const SITE_URL = 'https://flourish.example.com'; // replace with the confirmed new domain
export const WA = '8801329726873';
export const waLink = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
export const img = (name) => `/images/${name}`;
export const video = (name) => `/videos/${name}`;

export const CONTACT = {
  hotline: '01329-726873', office: '01329-726872', ceo: '01329-726862',
  email: 'flourishtourstravels@gmail.com',
  address: { en: '15/17 (2nd Floor), Tajmahal Road, Block-C, Mohammadpur, Dhaka-1207',
             bn: '১৫/১৭ (২য় তলা), তাজমহল রোড, ব্লক-সি, মোহাম্মাদপুর, ঢাকা-১২০৭' },
  fbHajj: 'https://www.facebook.com/flourishhajjandumrah',
  fbTours: 'https://www.facebook.com/flourishtourstravels',
  maps: 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('15/17 Tajmahal Road Block-C Mohammadpur Dhaka 1207'),
};

export const NAV = [
  ['home', '/'], ['hajj', '/hajj-umrah'], ['flights', '/flights'],
  ['visa', '/visa'], ['tours', '/tours-study'], ['about', '/about'], ['contact', '/contact'],
];
export const PATH_TO_PAGE = Object.fromEntries(NAV.map(([id, path]) => [path, id]));
export const pathFor = (id) => (NAV.find(([n]) => n === id) || NAV[0])[1];
/* Boarding-pass destination names (Latin, for the DAC -> PAGE wipe). */
export const PAGE_NAMES = {
  home: 'Home', hajj: 'Hajj & Umrah', flights: 'Flights', visa: 'Visa',
  tours: 'Tours & Study', about: 'About', contact: 'Contact',
};
/* Cursor-reveal imagery for destination rows (existing /images only). */
export const DEST_IMG = {
  'Saudi Arabia': 'kaaba-close.jpg', Thailand: 'bangkok.jpg', Malaysia: 'kl.jpg',
  Singapore: 'kl.jpg', Indonesia: 'cox.jpg', China: 'dubai.jpg', Japan: 'sunset.jpg',
  'United Kingdom': 'office.jpg', USA: 'wing.jpg', Canada: 'cox.jpg',
  Australia: 'sunset.jpg', 'Türkiye': 'minaret.jpg', Schengen: 'passport.jpg',
  'South Korea': 'bangkok.jpg', Vietnam: 'cox.jpg', Philippines: 'cox.jpg',
  Qatar: 'dubai.jpg',
};

/* 17 destinations and visa categories supplied by the agency.
   Schengen is a visa area, not a country. */
export const VISA = [
  'Saudi Arabia', 'Thailand', 'Malaysia', 'Singapore', 'Indonesia', 'China',
  'Japan', 'United Kingdom', 'USA', 'Canada', 'Australia', 'Türkiye',
  'Schengen', 'South Korea', 'Vietnam', 'Philippines', 'Qatar',
];

export const SERVICES = [
  { id: 'hajj', img: 'hero.jpg', page: 'hajj', span: 'wide',
    en: ['Hajj Packages', 'Hajj arranged with care from Dhaka.'],
    bn: ['হজ প্যাকেজ', 'ঢাকা থেকে যত্নের সঙ্গে হজের আয়োজন।'] },
  { id: 'umrah', img: 'madinah.jpg', page: 'hajj', span: 'wide',
    en: ['Umrah Packages', 'Regular Umrah departures, organised end to end.'],
    bn: ['ওমরাহ প্যাকেজ', 'নিয়মিত ওমরাহ যাত্রা — শুরু থেকে শেষ পর্যন্ত গোছানো আয়োজন।'] },
  { id: 'tickets', img: 'wing.jpg', page: 'flights',
    en: ['Air Ticketing', 'Domestic and international tickets, group booking and reissue.'],
    bn: ['এয়ার টিকিটিং', 'দেশি ও আন্তর্জাতিক টিকিট, গ্রুপ বুকিং ও রিইস্যু।'] },
  { id: 'visa', img: 'bangkok.jpg', page: 'visa',
    en: ['Visa Processing', 'Visa assistance for 17 destinations and categories.'],
    bn: ['ভিসা প্রসেসিং', '১৭টি গন্তব্য ও ক্যাটাগরিতে ভিসা সহায়তা।'] },
  { id: 'hotel', img: 'dubai.jpg', page: 'tours',
    en: ['Hotel Booking', 'Hotel reservations for your journey.'],
    bn: ['হোটেল বুকিং', 'আপনার সফরের জন্য হোটেল বুকিংয়ের ব্যবস্থা।'] },
  { id: 'tours', img: 'kl.jpg', page: 'tours',
    en: ['Tours & Travels', 'Domestic and international tour packages.'],
    bn: ['ট্যুর ও ট্রাভেলস', 'দেশি ও আন্তর্জাতিক ট্যুর প্যাকেজ।'] },
  { id: 'study', img: 'office.jpg', page: 'tours',
    en: ['Study Abroad Consultancy', 'University admission and student visa guidance.'],
    bn: ['বিদেশে উচ্চশিক্ষা পরামর্শ', 'বিশ্ববিদ্যালয়ে ভর্তি ও স্টুডেন্ট ভিসা বিষয়ে পরামর্শ।'] },
];

/* Editable packages — price/date/hotel stay null until the agency confirms. */
export const PACKAGES = [
  { id: 'hajj2028', img: 'kaaba-close.jpg', price: null, date: null, hotel: null,
    en: ['Hajj 2028 Pre-registration', 'Pre-registration is open. Talk to our team about the process and required documents.'],
    bn: ['হজ ২০২৮-এর প্রাক-নিবন্ধন', 'প্রাক-নিবন্ধন চলছে। প্রক্রিয়া ও প্রয়োজনীয় কাগজপত্র সম্পর্কে আমাদের টিমের সঙ্গে কথা বলুন।'] },
  { id: 'umrah', img: 'minaret.jpg', price: null, date: null, hotel: null,
    en: ['Regular Umrah Packages', 'Regular Umrah booking is open. Dates and arrangements are confirmed directly with our team.'],
    bn: ['নিয়মিত ওমরাহ প্যাকেজ', 'নিয়মিত ওমরাহ বুকিং চলছে। তারিখ ও আয়োজন সরাসরি আমাদের টিমের সঙ্গে নিশ্চিত করুন।'] },
];

export const CONSULTANTS = [
  'Sheikh Abdur Razzak bin Yusuf',
  'Sheikh Abdullah bin Abdur Razzak',
];
