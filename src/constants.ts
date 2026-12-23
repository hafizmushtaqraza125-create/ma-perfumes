import type { BankAccountInfo } from './types';

export const BRAND = {
  name: 'MA Perfumes',
  fullName: 'M.A Perfumes and Fragrance',
  tagline: 'Fine Extrait & Luxury Perfumery',
  phoneDisplay: '03703176701',
  phoneTel: 'tel:03703176701',
  whatsappNumber: '923703176701',
  email: 'hafizmushtaqraza123@gmail.com',
  emailHref: 'mailto:hafizmushtaqraza123@gmail.com',
  locationShort: 'Nazimabad, Karachi',
  location: 'Nazimabad, Karachi, Pakistan',
  hours: 'Mon – Sun · 11:00 AM – 10:00 PM PKT',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nazimabad+Karachi+Pakistan',
  discountRate: 0,
  freeDeliveryThreshold: 5000,
  standardDeliveryFee: 250,
  defaultAdminPasscode: 'ma2026',
};

export const IMAGES = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_2.01.18_AM_57130dee.jpeg',
  hero: '/src/assets/images/hero_ma_perfume_1797934699350.jpg',
  flaconObsidian: '/src/assets/images/flacon_obsidian_male_1797936313544.jpg',
  flaconCobalt: '/src/assets/images/flacon_cobalt_sport_1797936315241.jpg',
  flaconAmberOud: '/src/assets/images/flacon_emerald_oud_1797936314580.jpg',
  flaconCrystalWomen: '/src/assets/images/flacon_crystal_women_1797936315698.jpg',
  flaconHoney: '/src/assets/images/flacon_ruby_vanilla_1797936316659.jpg',
  flaconTester: '/src/assets/images/flacon_tester_vial_1797936316633.jpg',
};

export const CATEGORIES = ['All', 'Men', 'Women', 'Unisex', 'Oud', 'Testers'] as const;

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Mardan',
];

export const DEFAULT_BANK_ACCOUNTS: BankAccountInfo[] = [
  {
    id: 'meezan-nazimabad',
    bankName: 'Meezan Bank Limited',
    branchName: 'Nazimabad Branch, Karachi',
    branchCode: '0107',
    accountTitle: 'M.A Perfumes and Fragrance',
    accountNumber: '',
    iban: '',
  },
  {
    id: 'hbl-nazimabad',
    bankName: 'Habib Bank Limited (HBL)',
    branchName: 'Nazimabad Block 2 Branch, Karachi',
    branchCode: '0724',
    accountTitle: 'M.A Perfumes and Fragrance',
    accountNumber: '',
    iban: '',
  },
  {
    id: 'ubl-paposh',
    bankName: 'United Bank Limited (UBL)',
    branchName: 'Paposh Nagar / Nazimabad Branch, Karachi',
    branchCode: '0512',
    accountTitle: 'M.A Perfumes and Fragrance',
    accountNumber: '',
    iban: '',
  },
  {
    id: 'mcb-north-nazimabad',
    bankName: 'MCB Bank Limited',
    branchName: 'North Nazimabad Branch, Karachi',
    branchCode: '0891',
    accountTitle: 'M.A Perfumes and Fragrance',
    accountNumber: '',
    iban: '',
  },
  {
    id: 'alfalah-hydery',
    bankName: 'Bank Alfalah Limited',
    branchName: 'Hydery, North Nazimabad Branch, Karachi',
    branchCode: '0245',
    accountTitle: 'M.A Perfumes and Fragrance',
    accountNumber: '',
    iban: '',
  },
  {
    id: 'abl-nazimabad',
    bankName: 'Allied Bank Limited (ABL)',
    branchName: 'Nazimabad No. 4 Branch, Karachi',
    branchCode: '0318',
    accountTitle: 'M.A Perfumes and Fragrance',
    accountNumber: '',
    iban: '',
  },
];

export const DELIVERY_TIMELINES = [
  { region: 'Karachi (Nazimabad & All Areas)', time: '1–2 Working Days' },
  { region: 'Major Cities (Lahore, Islamabad, RWP, Multan)', time: '2–3 Working Days' },
  { region: 'Nationwide Pakistan (150+ Cities)', time: '3–5 Working Days' },
];

export const PAYMENT_INSTRUCTIONS: Record<
  'EasyPaisa' | 'JazzCash',
  { title: string; accountTitle: string; accountNumber: string; note: string }
> = {
  EasyPaisa: {
    title: 'EasyPaisa Mobile Wallet',
    accountTitle: 'M.A Perfumes',
    accountNumber: '03703176701',
    note: 'Send the payable amount to the EasyPaisa number above and share the Transaction ID (TID) or screenshot on WhatsApp.',
  },
  JazzCash: {
    title: 'JazzCash Mobile Wallet',
    accountTitle: 'M.A Perfumes',
    accountNumber: '03703176701',
    note: 'Send the payable amount to the JazzCash number above and share the Transaction ID (TID) or screenshot on WhatsApp.',
  },
};

export const FAQS = [
  {
    q: 'Where is MA Perfumes located?',
    a: 'MA Perfumes operates from Nazimabad, Karachi, Pakistan. Same-day courier riders serve Karachi orders placed before 4:00 PM, and insured nationwide Cash on Delivery reaches cities across Pakistan.',
  },
  {
    q: 'How long does delivery take across Pakistan?',
    a: 'Karachi deliveries arrive within 1–2 working days. Major cities (Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Hyderabad) receive parcels within 2–3 working days. All other cities take 3–5 working days.',
  },
  {
    q: 'Do you offer Cash on Delivery (COD)?',
    a: 'Yes. COD (Cash on Delivery) is available nationwide. You may also select EasyPaisa, JazzCash, or Bank Transfer and provide your payment details after confirming your order. Orders of PKR 5,000 or more include complimentary shipping.',
  },
  {
    q: 'Are 5ml tester bottles available?',
    a: 'Our updated 5ml tester bottle lineup is being curated and will be added directly to the Tester Bottles page. Every tester vial displays its exact fragrance name and volume. Message us on WhatsApp at 03703176701 for custom requests.',
  },
  {
    q: 'How long do MA Perfumes last on skin and fabric?',
    a: 'Each bottle is blended with high-concentration Extrait and Eau de Parfum oils suited for Pakistan’s climate. Expect 8–12 hours on skin and 18–24+ hours on fabric, particularly with our Oud and Amber reserves.',
  },
  {
    q: 'What is your damage-replacement and exchange policy?',
    a: 'If any bottle arrives damaged or incorrect, message our Nazimabad, Karachi concierge on WhatsApp at 03703176701 within 48 hours of delivery with a clear photo and we will arrange a prompt replacement.',
  },
];
