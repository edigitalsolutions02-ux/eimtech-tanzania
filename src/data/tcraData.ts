export type Language = 'sw' | 'en';

export interface BilingualText {
  sw: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: BilingualText;
  href: string;
  children?: { label: BilingualText; href: string; action?: 'service' | 'tool' | 'contact' | 'scroll'; target?: string }[];
}

export interface HeroSlide {
  id: string;
  kicker: BilingualText;
  title: BilingualText;
  description: BilingualText;
  primaryCta: { label: BilingualText; action: 'scroll' | 'tool' | 'service' | 'contact'; target: string };
  secondaryCta: { label: BilingualText; action: 'scroll' | 'tool' | 'service' | 'contact'; target: string };
  image: string;
  imageAlt: BilingualText;
  accentColor: string;
  published?: boolean;
}

export interface ServiceCardItem {
  id: string;
  iconKey:
    | 'globe'
    | 'chart'
    | 'package'
    | 'radio'
    | 'tower'
    | 'waves'
    | 'shield'
    | 'users'
    | 'headset'
    | 'mapPin'
    | 'recycle'
    | 'fileCheck';
  title: BilingualText;
  shortDesc: BilingualText;
  category: BilingualText;
  accentBg: string;
  accentText: string;
  portalLabel: BilingualText;
  portalUrl: string;
  fullDesc: BilingualText;
  highlights: { sw: string[]; en: string[] };
  shortcodeOrContact: string;
  feeNote: BilingualText;
  image?: string;
  published?: boolean;
}

export interface StatMetric {
  id: string;
  label: BilingualText;
  value: string;
  change: BilingualText;
  context: BilingualText;
  category: 'overview' | 'telecom' | 'internet' | 'mobile_money';
  quarterlyData: { quarter: string; value: number; display: string }[];
}

export interface NewsItem {
  id: string;
  date: string;
  category: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  body: { sw: string[]; en: string[] };
  image: string;
  imageAlt: BilingualText;
  author: BilingualText;
  readTime: BilingualText;
  featured?: boolean;
  kind?: 'news' | 'press' | 'event';
  year?: string;
  location?: BilingualText;
  slug?: string;
  highlights?: { value: string; label: BilingualText; accent?: 'blue' | 'gold' | 'green' }[];
  quote?: BilingualText;
  tags?: { sw: string[]; en: string[] };
  officialUrl?: string;
  published?: boolean;
}

export function getArticleSlug(article: NewsItem): string {
  return article.slug ?? article.id;
}

export interface NoticeItem {
  id: string;
  type: 'notices' | 'licenses' | 'tenders';
  refNumber: string;
  date: string;
  title: BilingualText;
  summary: BilingualText;
  deadline?: string;
  fileSize: string;
  pdfMediaId?: string;
  pdfFileName?: string;
  published?: boolean;
}

export interface LicensedOperator {
  id: string;
  name: string;
  licenseNumber: string;
  category: BilingualText;
  region: string;
  status: 'Active' | 'In Renewal';
  expiryYear: string;
}

export const IMAGES = {
  heroDigitalTanzania: '/src/assets/images/hero_digital_tanzania_1798374721949.jpg',
  heroCyberSafety: '/src/assets/images/hero_cyber_safety_1798374721856.jpg',
  heroDigitalClubs: '/src/assets/images/hero_digital_clubs_1798374723227.jpg',
  headquarters: '/src/assets/images/tcra_headquarters_1798374722164.jpg',
  ituCouncil: '/src/assets/images/news_itu_council_1798374723145.jpg',
  broadcastStudio: '/src/assets/images/news_broadcast_studio_1798374723575.jpg',
};

export const UI_COPY = {
  republic: {
    sw: '',
    en: '',
  },
  authorityName: {
    sw: 'EimaTech Tanzania Limited',
    en: 'EimaTech Tanzania Limited',
  },
  shortName: 'TCRA',
  hotlineLabel: { sw: 'Simu ya Bure', en: 'Toll-Free' },
  hotline: '0800 008272',
  email: 'dawatilahuduma@tcra.go.tz',
  faqs: { sw: 'Maswali', en: 'FAQs' },
  feedback: { sw: 'Maoni', en: 'Feedback' },
  contact: { sw: 'Wasiliana Nasi', en: 'Contact Us' },
  portalBtn: { sw: 'Lango la Tanzanite', en: 'Tanzanite Portal' },
  quickAccessTitle: { sw: 'Huduma za Haraka', en: 'Quick Access Services' },
  statsEyebrow: { sw: 'Ripoti ya Robo ya Tatu 2026', en: 'Q3 2026 Sector Report' },
  statsTitle: { sw: 'Mafanikio katika Takwimu', en: 'Achievements in Statistics' },
  statsSubtitle: {
    sw: 'Ukuaji wa sekta ya mawasiliano ya simu, intaneti, utangazaji na huduma za kifedha mtandaoni nchini Tanzania.',
    en: 'Tracking growth across telecommunications, internet broadband, broadcasting, and digital financial services in Tanzania.',
  },
  servicesEyebrow: { sw: 'Majukumu na Huduma Zetu', en: 'Our Mandate & Services' },
  servicesTitle: { sw: 'Tunachofanya', en: 'What We Do' },
  servicesSubtitle: {
    sw: 'Huduma kuu za udhibiti, utoaji leseni, usalama wa mtandao na ulinzi wa walaji wa huduma za mawasiliano.',
    en: 'Core regulatory functions, licensing frameworks, cybersecurity operations, and consumer protection initiatives.',
  },
  learnMore: { sw: 'Soma zaidi', en: 'Learn more' },
  viewDetails: { sw: 'Angalia maelezo', en: 'View details' },
  newsEyebrow: { sw: 'Taarifa Rasmi', en: 'Official Updates' },
  newsTitle: { sw: 'Kituo cha Habari na Matangazo', en: 'News Centre & Public Notices' },
  latestNews: { sw: 'Habari Mpya', en: 'Latest News' },
  publicNoticesTab: { sw: 'Taarifa kwa Umma', en: 'Public Notices' },
  licensesTab: { sw: 'Maombi ya Leseni', en: 'License Applications' },
  tendersTab: { sw: 'Zabuni', en: 'Tenders' },
  consumerToolsTitle: { sw: 'Zana za Huduma kwa Wananchi', en: 'Consumer Verification Tools' },
  verifyImei: { sw: 'Hakiki IMEI ya Simu', en: 'Verify Device IMEI' },
  searchLicense: { sw: 'Tafuta Leseni', en: 'Search License' },
  reportScam: { sw: 'Ripoti Ulaghai (TZ-CERT)', en: 'Report Fraud (TZ-CERT)' },
  isoLabel: { sw: 'ISO 9001:2015 Imethibitishwa', en: 'ISO 9001:2015 Certified' },
  copyright: {
    sw: '© 2026 EimaTech Tanzania Limited. Haki zote zimehifadhiwa.',
    en: '© 2026 EimaTech Tanzania Limited. All rights reserved.',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: { sw: 'Mwanzo', en: 'Home' }, href: '#mwanzo' },
  {
    id: 'about',
    label: { sw: 'Kuhusu EimaTech', en: 'About EimaTech' },
    href: '#kuhusu',
    children: [
      { label: { sw: 'Ujumbe wa Mkurugenzi Mkuu', en: 'Director General Message' }, href: '#kuhusu', action: 'scroll', target: 'kuhusu' },
      { label: { sw: 'Dira, Dhima na Maadili', en: 'Vision, Mission & Values' }, href: '#kuhusu', action: 'scroll', target: 'kuhusu' },
      { label: { sw: 'Ofisi za Kanda', en: 'Zonal Offices' }, href: '#mawasiliano', action: 'contact' },
    ],
  },
  {
    id: 'licensing',
    label: { sw: 'Leseni', en: 'Licensing' },
    href: '#huduma',
    children: [
      { label: { sw: 'Mfumo wa Leseni Jumuishi (CLF)', en: 'Converged Licensing (CLF)' }, href: '#huduma', action: 'service', target: 'clf-licensing' },
      { label: { sw: 'Tafuta Mtoa Huduma Aliyeidhinishwa', en: 'Verify Licensed Operator' }, href: '#huduma', action: 'tool', target: 'license' },
      { label: { sw: 'Maombi ya Leseni Mpya', en: 'Pending License Applications' }, href: '#habari', action: 'scroll', target: 'habari' },
    ],
  },
  {
    id: 'laws',
    label: { sw: 'Sheria na Miongozo', en: 'Laws & Guidelines' },
    href: '#habari',
    children: [
      { label: { sw: 'Taarifa kwa Umma', en: 'Public Notices' }, href: '#habari', action: 'scroll', target: 'habari' },
      { label: { sw: 'Usimamizi wa Masafa', en: 'Spectrum Regulations' }, href: '#huduma', action: 'service', target: 'spectrum' },
      { label: { sw: 'Usalama Mtandaoni (TZ-CERT)', en: 'Cybersecurity Guidelines' }, href: '#huduma', action: 'service', target: 'tz-cert' },
    ],
  },
  {
    id: 'research',
    label: { sw: 'Machapisho', en: 'Publications' },
    href: '#machapisho',
  },
  {
    id: 'news',
    label: { sw: 'Kituo cha Habari', en: 'News Centre' },
    href: '#habari',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-digital-economy',
    kicker: { sw: 'EimaTech Tanzania Limited', en: 'EimaTech Tanzania Limited' },
    title: {
      sw: 'Kuwezesha Uchumi wa Kidijitali na Mawasiliano Imara kwa Wote',
      en: 'Empowering Tanzania’s Digital Economy and Reliable Connectivity',
    },
    description: {
      sw: 'TCRA inasimamia na kukuza sekta za mawasiliano ya simu, intaneti, utangazaji, posta na usalama wa mtandao kwa ustawi wa taifa na mwananchi.',
      en: 'TCRA regulates and advances telecommunications, broadband internet, broadcasting, postal services, and national cybersecurity for inclusive growth.',
    },
    primaryCta: { label: { sw: 'Chunguza Huduma Zetu', en: 'Explore Services' }, action: 'scroll', target: 'huduma' },
    secondaryCta: { label: { sw: 'Takwimu za Q3 2026', en: 'Q3 2026 Statistics' }, action: 'scroll', target: 'takwimu' },
    image: IMAGES.heroDigitalTanzania,
    imageAlt: {
      sw: 'Mandhari ya jiji la Dar es Salaam na mnara wa mawasiliano karibu na Bahari ya Hindi',
      en: 'Dar es Salaam skyline with modern telecommunications tower overlooking the Indian Ocean',
    },
    accentColor: '#1256B5',
  },
  {
    id: 'slide-sitapeliki',
    kicker: { sw: 'Kampeni ya Usalama Mtandaoni', en: 'National Cybersecurity Campaign' },
    title: {
      sw: 'Sitapeliki: Jilinde Dhidi ya Ulaghai na Uhalifu Mtandaoni',
      en: 'Stay Safe Online: Defend Against Digital Fraud and Cyber Threats',
    },
    description: {
      sw: 'Ripoti namba au ujumbe wa kitapeli kwa urahisi kupitia namba fupi 15040 bila malipo au wasiliana na timu ya dharura ya TZ-CERT muda wote.',
      en: 'Report suspicious numbers and scam messages free of charge via shortcode 15040 or escalate technical incidents to TZ-CERT 24/7.',
    },
    primaryCta: { label: { sw: 'Ripoti Tukio (TZ-CERT)', en: 'Report to TZ-CERT' }, action: 'tool', target: 'report' },
    secondaryCta: { label: { sw: 'Hakiki IMEI ya Simu', en: 'Verify Device IMEI' }, action: 'tool', target: 'imei' },
    image: IMAGES.heroCyberSafety,
    imageAlt: {
      sw: 'Wataalamu wa usalama wa mtandao wakifuatilia mifumo ya mawasiliano ya taifa',
      en: 'Tanzanian cybersecurity analysts monitoring national communications networks',
    },
    accentColor: '#00A35A',
  },
  {
    id: 'slide-digital-clubs',
    kicker: { sw: 'Fursa Sana & Ubunifu', en: 'Fursa Sana & Youth Innovation' },
    title: {
      sw: 'Klabu za Kidijitali: Kukuza Vipaji vya Teknolojia Vyuo na Shuleni',
      en: 'Digital Clubs: Nurturing Next-Generation Tech Talent Across Tanzania',
    },
    description: {
      sw: 'Tunashirikiana na taasisi za elimu nchini kote kujenga uwezo wa vijana katika ubunifu wa programu, roboti, na uchumi wa buluu wa kidijitali.',
      en: 'Partnering with schools and universities nationwide to build youth capacity in software engineering, robotics, and the digital blue economy.',
    },
    primaryCta: { label: { sw: 'Kuhusu Klabu za Kidijitali', en: 'About Digital Clubs' }, action: 'service', target: 'digital-clubs' },
    secondaryCta: { label: { sw: 'Soma Habari Mpya', en: 'Read Latest News' }, action: 'scroll', target: 'habari' },
    image: IMAGES.heroDigitalClubs,
    imageAlt: {
      sw: 'Wanafunzi wa vyuo vikuu Tanzania wakishirikiana katika maabara ya ubunifu wa kidijitali',
      en: 'Tanzanian university students collaborating inside a digital innovation hub',
    },
    accentColor: '#F4B400',
  },
];

export const QUICK_ACCESS_ITEMS = [
  {
    id: 'qa-hotline',
    title: { sw: 'Dawati la Huduma', en: 'Consumer Help Desk' },
    subtitle: { sw: 'Simu ya bure: 0800 008272', en: 'Toll-free: 0800 008272' },
    action: 'contact' as const,
    target: 'contact',
    icon: 'headset' as const,
    accent: 'bg-[#0B4DA2] text-white',
  },
  {
    id: 'qa-tanzanite',
    title: { sw: 'Lango la Tanzanite', en: 'Tanzanite Portal' },
    subtitle: { sw: 'Maombi na usimamizi wa leseni', en: 'Licensing & operator portal' },
    action: 'tool' as const,
    target: 'license',
    icon: 'fileCheck' as const,
    accent: 'bg-[#1256B5] text-white',
  },
  {
    id: 'qa-tzcert',
    title: { sw: 'Kituo cha TZ-CERT', en: 'TZ-CERT Security' },
    subtitle: { sw: 'Ripoti ulaghai · Namba 15040', en: 'Report fraud · Shortcode 15040' },
    action: 'tool' as const,
    target: 'report',
    icon: 'shield' as const,
    accent: 'bg-[#00A35A] text-white',
  },
  {
    id: 'qa-imei',
    title: { sw: 'Hakiki Kifaa (IMEI)', en: 'Verify Device (IMEI)' },
    subtitle: { sw: 'Thibitisha uhalali wa simu yako', en: 'Check handset authenticity' },
    action: 'tool' as const,
    target: 'imei',
    icon: 'smartphone' as const,
    accent: 'bg-[#FFB100] text-white',
  },
];

export const SECTOR_STATS: StatMetric[] = [
  {
    id: 'telecom-subs',
    label: { sw: 'Laini za Simu Zinazotumika', en: 'Active Telecom Subscriptions' },
    value: '123.2M',
    change: { sw: '+5.3% dhidi ya Q2 2026', en: '+5.3% vs Q2 2026' },
    context: { sw: 'Uenezaji wa 167% nchini', en: '167% national penetration' },
    category: 'telecom',
    quarterlyData: [
      { quarter: 'Q4 2025', value: 106.9, display: '106.9M' },
      { quarter: 'Q1 2026', value: 111.9, display: '111.9M' },
      { quarter: 'Q2 2026', value: 117.0, display: '117.0M' },
      { quarter: 'Q3 2026', value: 123.2, display: '123.2M' },
    ],
  },
  {
    id: 'internet-users',
    label: { sw: 'Watumiaji wa Intaneti', en: 'Internet Subscriptions' },
    value: '64.7M',
    change: { sw: '+3.0% dhidi ya Q2 2026', en: '+3.0% vs Q2 2026' },
    context: { sw: '92.4% ya idadi ya watu', en: '92.4% penetration rate' },
    category: 'internet',
    quarterlyData: [
      { quarter: 'Q4 2025', value: 56.8, display: '56.8M' },
      { quarter: 'Q1 2026', value: 59.4, display: '59.4M' },
      { quarter: 'Q2 2026', value: 62.8, display: '62.8M' },
      { quarter: 'Q3 2026', value: 64.7, display: '64.7M' },
    ],
  },
  {
    id: 'smartphone-rate',
    label: { sw: 'Matumizi ya Data (Kwa Robo)', en: 'Quarterly Data Traffic' },
    value: '1,120 PB',
    change: { sw: '+11.8% dhidi ya Q2 2026', en: '+11.8% vs Q2 2026' },
    context: { sw: '45% umiliki wa simu janja', en: '45% smartphone adoption' },
    category: 'internet',
    quarterlyData: [
      { quarter: 'Q4 2025', value: 840, display: '840 PB' },
      { quarter: 'Q1 2026', value: 935, display: '935 PB' },
      { quarter: 'Q2 2026', value: 1002, display: '1,002 PB' },
      { quarter: 'Q3 2026', value: 1120, display: '1,120 PB' },
    ],
  },
  {
    id: 'mobile-money',
    label: { sw: 'Akaunti za Pesa Mtandaoni', en: 'Mobile Money Accounts' },
    value: '68.4M',
    change: { sw: '+4.6% dhidi ya Q2 2026', en: '+4.6% vs Q2 2026' },
    context: { sw: 'Miamala bilioni 1.6+ kwa robo', en: '1.6B+ quarterly transactions' },
    category: 'mobile_money',
    quarterlyData: [
      { quarter: 'Q4 2025', value: 59.8, display: '59.8M' },
      { quarter: 'Q1 2026', value: 62.5, display: '62.5M' },
      { quarter: 'Q2 2026', value: 65.4, display: '65.4M' },
      { quarter: 'Q3 2026', value: 68.4, display: '68.4M' },
    ],
  },
];

export const SERVICES_LIST: ServiceCardItem[] = [
  {
    id: 'tz-domain',
    iconKey: 'globe',
    title: { sw: 'Usimamizi wa Vikoa vya .tz', en: '.tz Domain Administration' },
    shortDesc: {
      sw: 'Usajili, usimamizi na usalama wa majina ya tovuti za utambulisho wa Tanzania kupitia Karibu Portal.',
      en: 'Registration, governance, and DNS security for Tanzania’s national .tz domain via the Karibu Portal.',
    },
    category: { sw: 'Huduma za Kidijitali', en: 'Digital Identity' },
    accentBg: 'bg-[#1256B5]/10',
    accentText: 'text-[#1256B5]',
    portalLabel: { sw: 'Karibu Portal (.tz)', en: 'Karibu Portal (.tz)' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'TCRA inasimamia kikoa cha kitaifa cha .tz (ikiwa ni pamoja na .co.tz, .or.tz, .ac.tz, .go.tz) ili kujenga utambulisho wa kipekee wa biashara, taasisi na wananchi wa Tanzania mtandaoni.',
      en: 'TCRA oversees Tanzania’s country-code top-level domain (.tz, including .co.tz, .or.tz, .ac.tz, .go.tz) to give businesses, institutions, and citizens a trusted local online identity.',
    },
    highlights: {
      sw: [
        'Usajili wa haraka kupitia mawakala walioidhinishwa',
        'Ulinzi wa DNSSEC na uhakika wa mtandao wa ndani',
        'Nafuu ya gharama na msaada wa kiufundi wa masaa 24',
      ],
      en: [
        'Fast registration through accredited local registrars',
        'DNSSEC security and local peering reliability',
        'Affordable annual fees with 24/7 registry support',
      ],
    },
    shortcodeOrContact: 'registry@tz.tcra.go.tz',
    feeNote: { sw: 'Kuanzia TZS 19,500 kwa mwaka kupitia wakala aliyeidhinishwa.', en: 'Starting from TZS 19,500/year via accredited registrars.' },
  },
  {
    id: 'research-stats',
    iconKey: 'chart',
    title: { sw: 'Utafiti na Takwimu', en: 'Research & Statistics' },
    shortDesc: {
      sw: 'Uchambuzi wa soko, ripoti za robo mwaka na takwimu rasmi za mawasiliano, intaneti na posta.',
      en: 'Market research, quarterly communications reports, and official sector performance indicators.',
    },
    category: { sw: 'Taarifa za Sekta', en: 'Sector Intelligence' },
    accentBg: 'bg-[#0B4DA2]/10',
    accentText: 'text-[#0B4DA2]',
    portalLabel: { sw: 'Ripoti za Takwimu', en: 'Statistics Reports' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Kila robo mwaka TCRA huchapisha takwimu rasmi za laini za simu, matumizi ya intaneti, miamala ya pesa mtandaoni, utangazaji na huduma za posta kusaidia wawekezaji na watafiti.',
      en: 'Each quarter TCRA publishes official statistics covering telecom subscriptions, internet usage, mobile money transactions, broadcasting, and postal volumes.',
    },
    highlights: {
      sw: [
        'Ripoti ya Robo ya Mwaka (Q1–Q4) za sekta zote',
        'Utafiti wa ubora wa huduma za mawasiliano (QoS)',
        'Mchango wa sekta ya TEHAMA katika pato la taifa',
      ],
      en: [
        'Quarterly (Q1–Q4) multi-sector performance reports',
        'Quality of Service (QoS) drive-test benchmarks',
        'ICT sector GDP contribution assessments',
      ],
    },
    shortcodeOrContact: 'research@tcra.go.tz',
    feeNote: { sw: 'Ripoti zote zinapatikana bure kwa umma na watafiti.', en: 'All published statistical reports are free for public access.' },
  },
  {
    id: 'postal-courier',
    iconKey: 'package',
    title: { sw: 'Posta na Usafirishaji (Courier)', en: 'Postal & Courier Services' },
    shortDesc: {
      sw: 'Leseni, ufuatiliaji na viwango vya huduma kwa kampuni za posta na usafirishaji vifurushi nchini.',
      en: 'Licensing, compliance oversight, and service quality standards for domestic and international couriers.',
    },
    category: { sw: 'Udhibiti', en: 'Regulation' },
    accentBg: 'bg-[#FFB100]/12',
    accentText: 'text-[#8A6304]',
    portalLabel: { sw: 'Miongozo ya Posta', en: 'Postal Guidelines' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'TCRA inahakikisha huduma za posta na usafirishaji wa vifurushi zinatolewa kwa usalama, uaminifu na kwa kuzingatia leseni halali ili kukuza biashara mtandaoni (e-commerce).',
      en: 'TCRA ensures postal and courier operators deliver parcels safely, reliably, and under valid authorization to support Tanzania’s growing e-commerce ecosystem.',
    },
    highlights: {
      sw: [
        'Orodha ya kampuni za courier zilizosajiliwa',
        'Ulinzi wa haki za wateja na usalama wa vifurushi',
        'Ushirikiano na Shirika la Posta Duniani (UPU)',
      ],
      en: [
        'Verified registry of licensed courier companies',
        'Consumer compensation and parcel safety rules',
        'Alignment with Universal Postal Union (UPU) standards',
      ],
    },
    shortcodeOrContact: '0800 008272',
    feeNote: { sw: 'Leseni hutolewa kwa madaraja ya ndani, kikanda na kimataifa.', en: 'Licensed across domestic, East African, and international tiers.' },
  },
  {
    id: 'broadcasting',
    iconKey: 'radio',
    title: { sw: 'Utangazaji (Redio na TV)', en: 'Broadcasting Services' },
    shortDesc: {
      sw: 'Usimamizi wa vituo vya redio, televisheni, maudhui mtandaoni na maadili ya utangazaji Tanzania.',
      en: 'Regulatory oversight for radio, television, multiplexers, and online content standards.',
    },
    category: { sw: 'Maudhui na Vyombo', en: 'Content & Media' },
    accentBg: 'bg-[#1B6FE0]/12',
    accentText: 'text-[#006498]',
    portalLabel: { sw: 'Mwongozo wa Utangazaji', en: 'Broadcast Standards' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Usimamizi wa leseni za maudhui ya utangazaji wa redio, televisheni ya kidijitali na majukwaa ya mtandaoni ili kulinda maadili, ubora wa matangazo na ushindani wa haki.',
      en: 'Managing content service licenses for radio, digital terrestrial television, and online platforms to safeguard editorial standards, quality, and fair competition.',
    },
    highlights: {
      sw: [
        'Kanuni za Maudhui ya Utangazaji na Mtandaoni',
        'Udhibiti wa miundombinu ya matangazo ya kidijitali',
        'Ufuatiliaji wa maudhui ya kitaifa na watoto',
      ],
      en: [
        'Radio, TV, and Online Content Regulations compliance',
        'Digital terrestrial multiplexing coordination',
        'Local content quotas and child-protection guidelines',
      ],
    },
    shortcodeOrContact: 'broadcasting@tcra.go.tz',
    feeNote: { sw: 'Leseni za kitaifa, kikanda, wilaya na redio za jamii.', en: 'National, regional, district, and community broadcast tiers.' },
  },
  {
    id: 'telecom-tech',
    iconKey: 'tower',
    title: { sw: 'Mawasiliano na Vipimo vya Kiufundi', en: 'Telecoms & Technical Standards' },
    shortDesc: {
      sw: 'Mipango ya namba za simu, uthibitishaji wa vifaa (Type Approval) na ubora wa mitandao (QoS).',
      en: 'National numbering plans, equipment type approval, IMEI verification, and QoS monitoring.',
    },
    category: { sw: 'Uhandisi', en: 'Engineering' },
    accentBg: 'bg-[#0B4DA2]/10',
    accentText: 'text-[#0B4DA2]',
    portalLabel: { sw: 'Hakiki Vifaa (IMEI)', en: 'Type Approval & IMEI' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'TCRA inasimamia viwango vya kiufundi vya vifaa vya mawasiliano vinavyoingizwa nchini, mpango wa taifa wa namba za simu na vipimo vya ubora wa sauti na intaneti.',
      en: 'TCRA enforces technical standards for imported telecom equipment, manages the National Numbering Plan, and conducts nationwide voice and broadband QoS tests.',
    },
    highlights: {
      sw: [
        'Uthibitishaji wa vifaa vya mawasiliano (Type Approval)',
        'Mpango wa Taifa wa Namba na namba fupi',
        'Ukaguzi wa ubora wa mitandao ya 3G, 4G na 5G',
      ],
      en: [
        'Mandatory equipment type approval certification',
        'National Numbering Plan & shortcode allocation',
        '3G, 4G, and 5G network performance inspections',
      ],
    },
    shortcodeOrContact: '*150*00#',
    feeNote: { sw: 'Waagizaji wa vifaa wanapaswa kupata kibali kabla ya kuingiza nchini.', en: 'Equipment importers must obtain approval prior to clearance.' },
  },
  {
    id: 'spectrum',
    iconKey: 'waves',
    title: { sw: 'Mnada na Ugawaji wa Masafa', en: 'Spectrum Auction & Allocation' },
    shortDesc: {
      sw: 'Upangaji, ugawaji na ufuatiliaji wa masafa ya redio na 5G kwa matumizi bora ya rasilimali ya taifa.',
      en: 'Planning, auctioning, and monitoring radio and 5G spectrum bands as a vital national resource.',
    },
    category: { sw: 'Rasilimali', en: 'Spectrum' },
    accentBg: 'bg-[#00A35A]/12',
    accentText: 'text-[#00A35A]',
    portalLabel: { sw: 'Taarifa za Masafa', en: 'Spectrum Notices' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Usimamizi wa masafa ya redio na mawimbi (ikiwemo bendi za 3600–3800 MHz za 5G) kupitia minada ya uwazi na mifumo ya kisasa ya ufuatiliaji nchini kote.',
      en: 'Managing radio frequency spectrum (including 3600–3800 MHz 5G bands) through transparent auctions and automated nationwide interference monitoring.',
    },
    highlights: {
      sw: [
        'Ugawaji wa masafa ya 4G/5G kwa waendeshaji wa mitandao',
        'Vituo vya ufuatiliaji wa mwingiliano wa mawimbi',
        'Uratibu wa kimataifa na ITU',
      ],
      en: [
        '4G/5G spectrum assignment via competitive auctions',
        'Fixed and mobile interference monitoring stations',
        'International coordination with ITU standards',
      ],
    },
    shortcodeOrContact: 'spectrum@tcra.go.tz',
    feeNote: { sw: 'Mchakato wa mnada hutangazwa kupitia Taarifa kwa Umma.', en: 'Auction procedures are published via official Public Notices.' },
  },
  {
    id: 'tz-cert',
    iconKey: 'shield',
    title: { sw: 'TZ-CERT (Usalama Mtandaoni)', en: 'TZ-CERT Cybersecurity' },
    shortDesc: {
      sw: 'Timu ya taifa ya kukabiliana na matukio ya dharura ya usalama wa mtandao na ulaghai wa kidijitali.',
      en: 'Tanzania Computer Emergency Response Team coordinating cyber incident response and alerts.',
    },
    category: { sw: 'Usalama', en: 'Cybersecurity' },
    accentBg: 'bg-[#00A35A]/12',
    accentText: 'text-[#00874A]',
    portalLabel: { sw: 'Ripoti Tukio', en: 'Report Incident' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'TZ-CERT hufanya kazi saa 24 kutoa tahadhari za kiusalama, kushauri taasisi za serikali na binafsi, na kushughulikia matukio ya uhalifu mtandaoni nchini Tanzania.',
      en: 'TZ-CERT operates 24/7 to issue security advisories, support public and private institutions, and coordinate rapid response to cyber threats affecting Tanzania.',
    },
    highlights: {
      sw: [
        'Tahadhari za haraka za virusi na mashambulizi mtandaoni',
        'Huduma ya namba fupi 15040 kuripoti utapeli wa simu',
        'Mafunzo ya uwezo wa usalama mtandaoni kwa taasisi',
      ],
      en: [
        'Real-time advisories for emerging cyber threats',
        'Shortcode 15040 for reporting mobile scams',
        'Institutional capacity building and security drills',
      ],
    },
    shortcodeOrContact: '15040 / incidents@tzcert.go.tz',
    feeNote: { sw: 'Huduma ya ushauri na kuripoti matukio ni bure.', en: 'Incident reporting and security advisories are free.' },
  },
  {
    id: 'digital-clubs',
    iconKey: 'users',
    title: { sw: 'Klabu za Kidijitali & Uchumi wa Buluu', en: 'Digital Clubs & Blue Economy' },
    shortDesc: {
      sw: 'Kuandaa vijana wa shule na vyuo kutumia teknolojia kwa ubunifu, ajira na uchumi wa kidijitali.',
      en: 'Equipping students across Tanzania with coding, innovation, and digital economy skills.',
    },
    category: { sw: 'Ubunifu', en: 'Innovation' },
    accentBg: 'bg-[#1256B5]/10',
    accentText: 'text-[#1256B5]',
    portalLabel: { sw: 'Jukwaa la Klabu', en: 'Digital Clubs Portal' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Mpango wa kitaifa wa TCRA unaochochea uanzishaji wa klabu za kidijitali katika shule na vyuo vikuu ili kujenga kizazi chenye maarifa ya teknolojia na ujasiriamali wa kidijitali.',
      en: 'TCRA’s national initiative promoting digital clubs in secondary schools and universities to build a skilled generation for the digital and blue economies.',
    },
    highlights: {
      sw: [
        'Zaidi ya klabu 200+ zimesajiliwa kote Tanzania',
        'Mashindano ya ubunifu na mafunzo ya vitendo',
        'Usaidizi wa vifaa na ushauri wa kitaalamu',
      ],
      en: [
        'Over 200+ active digital clubs registered nationwide',
        'Annual innovation challenges and mentorship',
        'Technical curriculum support and workshops',
      ],
    },
    shortcodeOrContact: 'innovation@tcra.go.tz',
    feeNote: { sw: 'Usajili wa klabu za shule na vyuo hauna malipo.', en: 'School and university club registration is free.' },
  },
  {
    id: 'consumer-desk',
    iconKey: 'headset',
    title: { sw: 'Dawati la Huduma kwa Mlaji', en: 'Consumer Help Desk' },
    shortDesc: {
      sw: 'Utatuzi wa malalamiko ya huduma za mawasiliano, elimu kwa mlaji na ulinzi wa haki za mtumiaji.',
      en: 'Dispute resolution, consumer rights education, and dedicated citizen support.',
    },
    category: { sw: 'Wananchi', en: 'Consumers' },
    accentBg: 'bg-[#FFB100]/12',
    accentText: 'text-[#8A6304]',
    portalLabel: { sw: 'Wasilisha Malalamiko', en: 'Submit Complaint' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Ikiwa hujapata ufumbuzi wa kuridhisha kutoka kwa mtoa huduma wako wa simu, intaneti, TV au posta, Dawati la Huduma la TCRA lipo tayari kukusaidia bila malipo.',
      en: 'If your service provider has not resolved a telecom, internet, broadcast, or postal complaint satisfactorily, TCRA’s Help Desk mediates free of charge.',
    },
    highlights: {
      sw: [
        'Simu ya bure 0800 008272 siku zote za kazi',
        'Ufuatiliaji wa malalamiko kwa uwazi na haraka',
        'Kampeni za elimu ya mlaji (Fursa Sana & Sitapeliki)',
      ],
      en: [
        'Toll-free helpline 0800 008272 during business hours',
        'Transparent case tracking and mediation procedures',
        'Public awareness drives (Fursa Sana & Sitapeliki)',
      ],
    },
    shortcodeOrContact: '0800 008272',
    feeNote: { sw: 'Huduma ya utatuzi wa malalamiko kwa wananchi ni bure.', en: 'Consumer mediation services are completely free.' },
  },
  {
    id: 'postcodes',
    iconKey: 'mapPin',
    title: { sw: 'Anwani za Makazi na Postikodi', en: 'Addressing & Postcodes' },
    shortDesc: {
      sw: 'Uratibu wa mfumo wa taifa wa anwani za makazi na postikodi (NAPA) kwa urahisi wa huduma.',
      en: 'Coordinating national physical addressing and postcode standards to simplify deliveries.',
    },
    category: { sw: 'Miundombinu', en: 'Infrastructure' },
    accentBg: 'bg-[#1B6FE0]/12',
    accentText: 'text-[#006498]',
    portalLabel: { sw: 'Tafuta Postikodi', en: 'Lookup Postcode' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Mfumo wa Anwani za Makazi na Postikodi unarahisisha utoaji wa huduma za dharura, usafirishaji wa mizigo, ukusanyaji wa mapato na biashara mtandaoni kote nchini.',
      en: 'Tanzania’s National Addressing and Postcode System streamlines emergency response, parcel delivery, civic planning, and digital commerce nationwide.',
    },
    highlights: {
      sw: [
        'Kila kata nchini ina postikodi yenye tarakimu 5',
        'Ushirikiano na halmashauri na wizara husika',
        'Uboreshaji wa huduma za usafirishaji na posta',
      ],
      en: [
        'Unique 5-digit postcode assigned to every ward',
        'Integrated with municipal and national registries',
        'Directly enables accurate e-commerce fulfillment',
      ],
    },
    shortcodeOrContact: 'napa@tcra.go.tz',
    feeNote: { sw: 'Utafutaji wa postikodi unapatikana kwa umma bure.', en: 'Postcode directory access is free to the public.' },
  },
  {
    id: 'ewaste',
    iconKey: 'recycle',
    title: { sw: 'Usimamizi wa Taka za Kielektroniki', en: 'E-Waste Management' },
    shortDesc: {
      sw: 'Vyeti na miongozo ya ukusanyaji na uteketezaji salama wa vifaa chakavu vya mawasiliano.',
      en: 'Certification and environmental guidelines for safe collection and recycling of e-waste.',
    },
    category: { sw: 'Mazingira', en: 'Sustainability' },
    accentBg: 'bg-[#00A35A]/12',
    accentText: 'text-[#00A35A]',
    portalLabel: { sw: 'Miongozo ya E-Waste', en: 'E-Waste Guidelines' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Ili kulinda mazingira na afya ya jamii, TCRA inasimamia vyeti na viwango vya urejelezaji wa vifaa vya kielektroniki na betri chakavu zinazotumika katika sekta ya mawasiliano.',
      en: 'To protect public health and the environment, TCRA certifies e-waste handlers and sets safe recycling guidelines for end-of-life communications equipment.',
    },
    highlights: {
      sw: [
        'Utoaji wa vyeti kwa wakusanyaji wa e-waste',
        'Elimu ya utunzaji salama wa vifaa vilivyokwisha muda',
        'Ushirikiano na NEMC na wadau wa mazingira',
      ],
      en: [
        'Certification for approved e-waste recyclers',
        'Public awareness on responsible handset disposal',
        'Coordination with NEMC and green partners',
      ],
    },
    shortcodeOrContact: 'ewaste@tcra.go.tz',
    feeNote: { sw: 'Vyeti hutolewa baada ya ukaguzi wa vigezo vya kimazingira.', en: 'Certificates issued following environmental compliance review.' },
  },
  {
    id: 'clf-licensing',
    iconKey: 'fileCheck',
    title: { sw: 'Mfumo wa Leseni Jumuishi (CLF)', en: 'Converged Licensing (CLF)' },
    shortDesc: {
      sw: 'Utoaji wa leseni za mtandao, miundombinu, maombi na maudhui kupitia Lango la Tanzanite.',
      en: 'Unified licensing for network facilities, services, applications, and content via Tanzanite Portal.',
    },
    category: { sw: 'Leseni', en: 'Licensing' },
    accentBg: 'bg-[#0B4DA2]/10',
    accentText: 'text-[#0B4DA2]',
    portalLabel: { sw: 'Lango la Tanzanite', en: 'Tanzanite Portal' },
    portalUrl: 'https://www.tcra.go.tz',
    fullDesc: {
      sw: 'Chini ya Mfumo wa Leseni Jumuishi (CLF), TCRA inatoa leseni za aina nne kuu: Miundombinu (NF), Huduma za Mtandao (NS), Maombi ya Huduma (AS), na Maudhui (CS) kwa uwazi na kidijitali.',
      en: 'Under the Converged Licensing Framework (CLF), TCRA issues four core license classes: Network Facilities (NF), Network Services (NS), Application Services (AS), and Content Services (CS).',
    },
    highlights: {
      sw: [
        'Maombi ya mtandaoni saa 24 kupitia Lango la Tanzanite',
        'Uwazi wa tangazo la maombi kwa siku 14 kwa maoni ya umma',
        'Malipo ya kielektroniki kupitia namba ya kumbukumbu (GePG)',
      ],
      en: [
        '24/7 digital applications via the Tanzanite Portal',
        'Mandatory 14-day public notice consultation window',
        'Electronic fee payment via GePG control numbers',
      ],
    },
    shortcodeOrContact: 'licensing@tcra.go.tz',
    feeNote: { sw: 'Ada inategemea daraja na wigo wa leseni (Wilaya, Mkoa, Taifa).', en: 'Fees vary by license class and coverage scope.' },
  },
];

export const LEADERSHIP_INFO = {
  dgName: 'Dkt. Jabiri Kuwe Bakari',
  dgTitle: { sw: 'Mkurugenzi Mkuu, TCRA', en: 'Director General, TCRA' },
  quote: {
    sw: 'Lengo letu ni kuhakikisha kila Mtanzania anapata huduma za mawasiliano zilizo bora, salama, na zenye gharama nafuu ili kuchochea maendeleo ya uchumi wa kidijitali na ustawi wa taifa.',
    en: 'Our commitment is ensuring every Tanzanian enjoys reliable, secure, and affordable communications services that accelerate the digital economy and national prosperity.',
  },
  tabs: {
    vision: {
      label: { sw: 'Dira', en: 'Vision' },
      content: {
        sw: 'Kuwa mdhibiti mahiri wa sekta ya mawasiliano anayechochea mageuzi ya kidijitali na maendeleo endelevu ya jamii na uchumi nchini Tanzania.',
        en: 'To be a world-class communications regulator catalyzing digital transformation and sustainable socio-economic development in Tanzania.',
      },
    },
    mission: {
      label: { sw: 'Dhima', en: 'Mission' },
      content: {
        sw: 'Kudhibiti sekta za mawasiliano ya kielektroniki na posta kwa ufanisi, uwazi na ushindani wa haki ili kulinda maslahi ya wananchi na kuvutia uwekezaji.',
        en: 'To regulate electronic communications and postal sectors effectively, transparently, and fairly to protect consumers and promote sustainable investment.',
      },
    },
    values: {
      label: { sw: 'Maadili Yetu', en: 'Core Values' },
      content: {
        sw: 'Uadilifu, Uwajibikaji, Ubunifu, Weledi, Ushirikiano na Huduma bora inayomlenga mwananchi bila ubaguzi.',
        en: 'Integrity, Accountability, Innovation, Professionalism, Teamwork, and citizen-focused service excellence.',
      },
    },
  },
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-itu-council',
    date: '18 Desemba 2026',
    category: { sw: 'Kimataifa', en: 'International' },
    title: {
      sw: 'Tanzania yaendelea kushikilia kiti chake katika Baraza la Mawasiliano la Umoja wa Mataifa (ITU)',
      en: 'Tanzania retains its seat on the International Telecommunication Union (ITU) Council',
    },
    excerpt: {
      sw: 'Mafanikio haya yanaimarisha nafasi ya Tanzania katika kuunda sera za kimataifa za masafa, usalama wa mtandao na uchumi wa kidijitali.',
      en: 'The milestone reinforces Tanzania’s voice in shaping global spectrum policy, cybersecurity standards, and digital inclusion initiatives.',
    },
    body: {
      sw: [
        'Jamhuri ya Muungano wa Tanzania imeendelea kuaminiwa kimataifa baada ya kuhifadhi kiti chake katika Baraza la Shirika la Mawasiliano Duniani (ITU Council) chini ya Umoja wa Mataifa.',
        'Kupitia uratibu wa Wizara ya Mawasiliano na Teknolojia ya Habari pamoja na TCRA, Tanzania imekuwa mstari wa mbele katika upanuzi wa miundombinu ya mkongo wa taifa, ugawaji wa masafa ya 5G na kuongeza upatikanaji wa intaneti vijijini.',
        'Uanachama huu unawezesha wataalamu wa ndani kushiriki moja kwa moja katika maamuzi muhimu ya kimataifa yanayohusu viwango vya vifaa, usalama wa mtandao na teknolojia zinazoibukia.',
      ],
      en: [
        'The United Republic of Tanzania has reinforced its international standing by retaining its seat on the International Telecommunication Union (ITU) Council.',
        'Through collaboration between the Ministry of Communication and Information Technology and TCRA, Tanzania has championed backbone expansion, 5G spectrum readiness, and universal rural connectivity.',
        'Continued Council membership enables local experts to shape international rules governing spectrum allocation, device standards, cybersecurity, and emerging technologies.',
      ],
    },
    image: IMAGES.ituCouncil,
    imageAlt: {
      sw: 'Wajumbe wa mkutano wa kimataifa wa udhibiti wa mawasiliano',
      en: 'Delegates attending an international telecommunications regulatory summit',
    },
    author: { sw: 'Kitengo cha Mawasiliano na Uhusiano kwa Umma', en: 'Corporate Communications Unit' },
    readTime: { sw: 'Dakika 3', en: '3 min read' },
    featured: true,
  },
  {
    id: 'news-broadband-growth',
    slug: 'matumizi-intaneti-isiyohamishika-yapaa-maradufu-ndani-ya-mwaka-mmoja',
    date: '24 Novemba 2026',
    category: { sw: 'Takwimu', en: 'Statistics' },
    title: {
      sw: 'Matumizi ya Intaneti Isiyohamishika Yapaa Maradufu ndani ya Mwaka Mmoja',
      en: 'Fixed Internet Usage Doubles Nationwide Within One Year',
    },
    excerpt: {
      sw: 'Usajili wa intaneti isiyohamishika (FTTH na FTTO) umeongezeka kwa asilimia 109 kutoka 346,296 Septemba 2025 hadi kufikia 725,270 Septemba 2026, huku matumizi ya data yakipanda kwa asilimia 66.',
      en: 'Fixed broadband subscriptions (FTTH and FTTO) surged by 109% from 346,296 in September 2025 to 725,270 in September 2026, with data traffic rising by 66%.',
    },
    highlights: [
      {
        value: '725,270',
        label: { sw: 'Usajili Septemba 2026 (+109%)', en: 'Subscriptions Sept 2026 (+109%)' },
        accent: 'blue',
      },
      {
        value: 'GB 240.6M',
        label: { sw: 'Matumizi ya Data (+66%)', en: 'Monthly Data Traffic (+66%)' },
        accent: 'green',
      },
      {
        value: 'GB 332',
        label: { sw: 'Wastani kwa Usajili (Mwezi)', en: 'Average per Fixed Line' },
        accent: 'gold',
      },
      {
        value: '98.9%',
        label: { sw: 'Watumiaji wa Vifaa vya Mkononi', en: 'Mobile Internet Share' },
        accent: 'blue',
      },
    ],
    quote: {
      sw: 'Ongezeko hili linaakisi kasi ya uwekezaji katika miundombinu ya nyuzi za faiba nyumbani (FTTH) na maofisini (FTTO) pamoja na mwamko mkubwa wa uchumi wa kidijitali nchini Tanzania.',
      en: 'This surge reflects rapid investment in Fiber-to-the-Home (FTTH) and Fiber-to-the-Office (FTTO) infrastructure alongside Tanzania’s expanding digital economy.',
    },
    body: {
      sw: [
        'Mamlaka ya Mawasiliano Tanzania (TCRA) imebainisha kuwa matumizi na usajili wa intaneti isiyohamishika nchini Tanzania vimeshuhudia ongezeko kubwa ndani ya kipindi cha mwaka mmoja, kati ya Septemba 2025 na Septemba 2026.',
        'Kwa mujibu wa takwimu rasmi za sekta ya mawasiliano, idadi ya usajili wa intaneti isiyohamishika—ikiwemo huduma za nyuzi za faiba maofisini (FTTO) na majumbani (FTTH)—iliongezeka kwa asilimia 109, ikitoka usajili 346,296 mnamo Septemba 2025 hadi kufikia 725,270 mnamo Septemba 2026. Kati ya usajili huo, watu binafsi walikuwa 599,176 na taasisi au kampuni zilikuwa 126,094.',
        'Aidha, kiasi cha matumizi ya data kwenye mitandao isiyohamishika kilipanda kwa asilimia 66, kutoka gigabaiti (GB) 145,253,563 zilizotumika Septemba 2025 hadi kufikia GB 240,570,214 mnamo Septemba 2026.',
        'Ripoti hiyo pia inaonesha kuwa wastani wa matumizi ya data kwa mtumiaji wa intaneti isiyohamishika ulikuwa mkubwa zaidi, ukifikia GB 332 kwa kila usajili mnamo Septemba 2026, ikilinganishwa na wastani wa GB 2.2 kwa watumiaji wa intaneti kupitia vifaa vya mkononi katika kipindi hicho.',
        'Licha ya ukuaji huo wa kasi kwa intaneti isiyohamishika, takwimu za TCRA zinaonesha kuwa takriban asilimia 98.9 ya watumiaji wote wa intaneti nchini bado wanategemea vifaa vya mkononi kama njia kuu ya kupata huduma za mtandao.',
        'TCRA inaendelea kushirikiana na watoa huduma na wadau wa sekta ili kuimarisha upanuzi wa miundombinu ya mkongo wa taifa, kuchochea ushindani wa haki na kuhakikisha wananchi na biashara wanapata intaneti ya kasi, salama na yenye gharama nafuu.',
      ],
      en: [
        'The Tanzania Communications Regulatory Authority (TCRA) has reported that fixed internet subscriptions and data consumption across Tanzania surged dramatically over the twelve months between September 2025 and September 2026.',
        'According to official sector statistics, fixed broadband connections—including Fiber-to-the-Office (FTTO) and Fiber-to-the-Home (FTTH)—grew by 109%, rising from 346,296 subscriptions in September 2025 to 725,270 in September 2026. Of these, 599,176 belong to individual households and 126,094 to corporate and institutional users.',
        'Total data traffic carried across fixed networks rose by 66%, climbing from 145,253,563 gigabytes (GB) in September 2025 to 240,570,214 GB in September 2026.',
        'Average monthly data consumption per fixed subscription reached 332 GB in September 2026, compared with an average of 2.2 GB per mobile internet subscription over the same period.',
        'Despite this rapid expansion in fixed broadband, mobile devices continue to represent approximately 98.9% of Tanzania’s total internet user base.',
        'TCRA continues working with licensed infrastructure operators to accelerate fiber deployment, promote fair competition, and ensure reliable, affordable high-speed connectivity for citizens and enterprises nationwide.',
      ],
    },
    image: IMAGES.heroDigitalTanzania,
    imageAlt: { sw: 'Mnara wa mawasiliano na jiji la Dar es Salaam', en: 'Telecommunications tower in Dar es Salaam' },
    author: { sw: 'Idara ya Utafiti na Takwimu', en: 'Research & Statistics Directorate' },
    readTime: { sw: 'Dakika 3', en: '3 min read' },
    kind: 'news',
    year: '2026',
    tags: {
      sw: ['Intaneti Isiyohamishika', 'FTTH & FTTO', 'Takwimu za Sekta', 'Uchumi wa Kidijitali'],
      en: ['Fixed Broadband', 'FTTH & FTTO', 'Sector Statistics', 'Digital Economy'],
    },
    officialUrl: 'https://www.tcra.go.tz/sw/news/matumizi-intaneti-isiyohamishika-yapaa-maradufu-ndani-ya-mwaka-mmoja',
  },
  {
    id: 'news-broadcast-standards',
    date: '04 Desemba 2026',
    category: { sw: 'Utangazaji', en: 'Broadcasting' },
    title: {
      sw: 'TCRA yatoa mafunzo ya viwango vya maudhui ya kidijitali kwa wahariri wa redio na televisheni',
      en: 'TCRA hosts digital content compliance workshop for radio and television editors',
    },
    excerpt: {
      sw: 'Wahariri kutoka vituo mbalimbali nchini wamepatiwa elimu kuhusu miongozo ya ubora wa sauti, picha na maadili ya utangazaji mtandaoni.',
      en: 'Editors from broadcast stations across the country completed training on technical quality and ethical online broadcasting standards.',
    },
    body: {
      sw: [
        'Katika jitihada za kuboresha sekta ya utangazaji, TCRA imeendesha semina ya kitaalamu kwa wahariri na waandaji wa vipindi vya redio na televisheni.',
        'Mafunzo hayo yalilenga kuhakikisha maudhui yanayorushwa yanaendana na Kanuni za Maudhui na kulinda maslahi ya jamii wakiwemo watoto.',
      ],
      en: [
        'To strengthen quality across Tanzania’s broadcast industry, TCRA conducted a specialized compliance seminar for editors and producers.',
        'Sessions addressed regulatory obligations, digital production standards, and safeguarding audiences including children online.',
      ],
    },
    image: IMAGES.broadcastStudio,
    imageAlt: { sw: 'Chumba cha udhibiti wa matangazo ya televisheni na redio', en: 'Modern digital television and radio broadcast control room' },
    author: { sw: 'Idara ya Huduma za Utangazaji', en: 'Broadcasting Services Directorate' },
    readTime: { sw: 'Dakika 3', en: '3 min read' },
  },
  {
    id: 'news-rukwa-cyber',
    date: '27 Novemba 2026',
    category: { sw: 'Usalama', en: 'Cybersecurity' },
    title: {
      sw: 'Elimu ya kampeni ya Sitapeliki yawafikia wadau na wananchi mikoa ya Nyanda za Juu Kusini',
      en: 'Sitapeliki cybersecurity outreach reaches citizens and stakeholders in Southern Highlands',
    },
    excerpt: {
      sw: 'Wananchi wamehimizwa kutumia namba fupi 15040 kuripoti ujumbe wa kitapeli na kuepuka kutoa namba zao za siri za huduma za kifedha.',
      en: 'Citizens were urged to forward suspicious SMS scams to shortcode 15040 and safeguard personal mobile money PIN credentials.',
    },
    body: {
      sw: [
        'Maafisa wa TCRA wakiwemo wataalamu wa TZ-CERT wameendesha mikutano ya uelimishaji mkoani Rukwa na mikoa jirani kuwawezesha wananchi kutambua mbinu mpya za utapeli mtandaoni.',
        'Kupitia namba 15040, watumiaji wanaweza kuripoti namba zinazotumika kutuma ujumbe wa ulaghai na kuchukuliwa hatua za haraka na mamlaka.',
      ],
      en: [
        'TCRA outreach teams and TZ-CERT specialists held stakeholder forums in Rukwa and neighboring regions to help citizens identify emerging SMS and mobile money scams.',
        'By forwarding fraudulent messages to 15040, users enable rapid investigation and blocking of abusive numbers.',
      ],
    },
    image: IMAGES.heroCyberSafety,
    imageAlt: { sw: 'Wataalamu wa TZ-CERT kazini', en: 'TZ-CERT cybersecurity analysts at work' },
    author: { sw: 'TZ-CERT & Dawati la Huduma', en: 'TZ-CERT & Consumer Affairs' },
    readTime: { sw: 'Dakika 2', en: '2 min read' },
    kind: 'news',
    year: '2026',
  },
  {
    id: 'press-5g-auction-completion',
    date: '09 Desemba 2026',
    category: { sw: 'Taarifa kwa Vyombo vya Habari', en: 'Press Release' },
    title: {
      sw: 'TCRA yakamilisha ugawaji wa masafa ya bendi ya 5G kuongeza kasi ya intaneti nchini',
      en: 'TCRA completes allocation of 5G spectrum bands to accelerate nationwide broadband',
    },
    excerpt: {
      sw: 'Taarifa rasmi ya Mkurugenzi Mkuu inabainisha kuwa watoa huduma wakuu wamepatiwa vibali vya upanuzi wa 5G katika miji mikuu na kanda zote.',
      en: 'An official statement from the Director General confirms spectrum allocations to expand 5G connectivity across major cities and regional corridors.',
    },
    body: {
      sw: [
        'Mamlaka ya Mawasiliano Tanzania (TCRA) imetangaza kukamilika kwa mchakato wa ugawaji wa masafa ya 3600–3800 MHz kwa uwazi na ushindani wa haki.',
        'Hatua hii inalenga kuongeza uwezo wa mitandao ya simu, kupunguza msongamano wa data mijini na kuchochea ubunifu wa viwanda, elimu na huduma za afya kidijitali.',
        'Watoa huduma waliopewa masafa wanatakiwa kutimiza masharti ya uenezaji wa mtandao ndani ya muda uliowekwa kisheria.',
      ],
      en: [
        'The Tanzania Communications Regulatory Authority (TCRA) has announced the successful completion of the transparent 3600–3800 MHz spectrum allocation process.',
        'The milestone expands mobile network capacity, eases urban data congestion, and unlocks next-generation industrial, education, and telehealth innovations.',
        'Licensed operators are bound by statutory rollout milestones to ensure rapid, equitable coverage expansion.',
      ],
    },
    image: IMAGES.headquarters,
    imageAlt: { sw: 'Makao Makuu ya TCRA Mawasiliano Towers Dar es Salaam', en: 'TCRA Headquarters at Mawasiliano Towers in Dar es Salaam' },
    author: { sw: 'Ofisi ya Mkurugenzi Mkuu', en: 'Office of the Director General' },
    readTime: { sw: 'Dakika 3', en: '3 min read' },
    kind: 'press',
    year: '2026',
  },
  {
    id: 'event-digital-clubs-summit',
    date: '14 Januari 2027',
    category: { sw: 'Matukio', en: 'Events' },
    title: {
      sw: 'Kongamano la Kitaifa la Klabu za Kidijitali na Ubunifu wa Vijana 2027',
      en: 'National Digital Clubs & Youth Innovation Summit 2027',
    },
    excerpt: {
      sw: 'Wabunifu kutoka shule na vyuo vikuu zaidi ya 200 watakutana Dar es Salaam kuonesha miradi ya teknolojia, roboti na uchumi wa buluu.',
      en: 'Over 200 school and university clubs will convene in Dar es Salaam to showcase software, robotics, and digital blue economy innovations.',
    },
    body: {
      sw: [
        'TCRA kwa kushirikiana na wadau wa elimu na TEHAMA inaandaa Kongamano la Kitaifa la Klabu za Kidijitali litakalofanyika katika ukumbi wa Mawasiliano Towers, Dar es Salaam.',
        'Kongamano hili litajumuisha maonesho ya ubunifu, mijadala ya wataalamu wa sekta na tuzo maalum kwa miradi bora ya teknolojia yenye tija kwa jamii.',
        'Wanafunzi, walimu na wadau wa teknolojia wanakaribishwa kujisajili kupitia tovuti ya Klabu za Kidijitali.',
      ],
      en: [
        'In partnership with education and ICT stakeholders, TCRA will host the National Digital Clubs Summit at Mawasiliano Towers, Dar es Salaam.',
        'The event features live innovation showcases, expert panel discussions, and awards honoring impactful student-built digital solutions.',
        'Students, educators, and technology partners are invited to register via the Digital Clubs portal.',
      ],
    },
    image: IMAGES.heroDigitalClubs,
    imageAlt: { sw: 'Vijana wakishiriki katika maabara ya ubunifu wa kidijitali', en: 'Students collaborating at a digital innovation workshop' },
    author: { sw: 'Kurugenzi ya Ubunifu na Masuala ya Walaji', en: 'Innovation & Consumer Affairs' },
    readTime: { sw: 'Dakika 2', en: '2 min read' },
    kind: 'event',
    year: '2026',
    location: { sw: 'Mawasiliano Towers, Dar es Salaam', en: 'Mawasiliano Towers, Dar es Salaam' },
  },
  {
    id: 'press-qos-report-reminder',
    date: '20 Novemba 2026',
    category: { sw: 'Taarifa kwa Vyombo vya Habari', en: 'Press Release' },
    title: {
      sw: 'Tamko Rasmi: Viwango vipya vya ubora wa huduma za sauti na intaneti (QoS) vyazingatiwa',
      en: 'Official Statement: Enhanced Quality of Service (QoS) benchmarks enforced for telecom operators',
    },
    excerpt: {
      sw: 'Vipimo vya kiufundi vilivyofanyika katika mikoa 18 vinaonesha maboresho makubwa ya kasi ya upakuaji wa data na kupungua kwa simu zinazokatika.',
      en: 'Nationwide drive-test audits across 18 regions show improved broadband download speeds and lower call-drop rates.',
    },
    body: {
      sw: [
        'TCRA imetoa taarifa ya matokeo ya ukaguzi wa ubora wa huduma za mawasiliano (QoS) uliofanyika katika mikoa 18 ya Tanzania Bara na Zanzibar.',
        'Matokeo yanaonesha kuwa waendeshaji wote wakuu wameboresha miundombinu yao kufikia viwango vya kimataifa vilivyowekwa na Mamlaka.',
        'TCRA itaendelea kufanya ukaguzi wa mara kwa mara ili kuhakikisha mwananchi anapata thamani halisi ya fedha zake.',
      ],
      en: [
        'TCRA has published findings from its Quality of Service (QoS) technical audit conducted across 18 regions in Mainland Tanzania and Zanzibar.',
        'Results demonstrate substantial infrastructure upgrades by licensed operators aligned with statutory performance thresholds.',
        'Routine monitoring continues nationwide to safeguard consumer service value.',
      ],
    },
    image: IMAGES.heroDigitalTanzania,
    imageAlt: { sw: 'Mnara wa mawasiliano na mandhari ya jiji', en: 'Telecommunications tower overlooking the skyline' },
    author: { sw: 'Kitengo cha Mawasiliano na Uhusiano kwa Umma', en: 'Corporate Communications Unit' },
    readTime: { sw: 'Dakika 3', en: '3 min read' },
    kind: 'press',
    year: '2026',
  },
  {
    id: 'event-stakeholder-dodoma',
    date: '18 Desemba 2025',
    category: { sw: 'Matukio', en: 'Events' },
    title: {
      sw: 'Kikao Kazi cha Wadau wa Sekta ya Mawasiliano na Posta — Kanda ya Kati Dodoma',
      en: 'Annual Communications & Postal Stakeholders Forum — Central Zone Dodoma',
    },
    excerpt: {
      sw: 'Watoa huduma za intaneti, posta na vyombo vya habari walikutana kujadili mikakati ya kukuza uchumi wa kidijitali na ulinzi wa walaji.',
      en: 'ISPs, postal firms, and broadcasters convened in Dodoma to discuss digital economy growth and consumer protection priorities.',
    },
    body: {
      sw: [
        'Ofisi ya Kanda ya Kati ya TCRA iliandaa kikao kazi cha pamoja kilichowakutanisha wadau zaidi ya 150 wa sekta ya mawasiliano, utangazaji na posta.',
        'Majadiliano yalihusu uzingatiaji wa masharti ya leseni, ulinzi wa data binafsi na upanuzi wa huduma za kifedha mtandaoni maeneo ya vijijini.',
      ],
      en: [
        'TCRA’s Central Zone Office hosted over 150 licensed stakeholders across telecommunications, broadcasting, and postal logistics.',
        'Discussions centered on license compliance, data protection safeguards, and extending digital financial services to rural wards.',
      ],
    },
    image: IMAGES.ituCouncil,
    imageAlt: { sw: 'Wadau wa mawasiliano wakiwa katika mkutano wa kitaalamu', en: 'Regulatory stakeholders attending a conference forum' },
    author: { sw: 'Ofisi ya Kanda ya Kati — Dodoma', en: 'Central Zone Office — Dodoma' },
    readTime: { sw: 'Dakika 2', en: '2 min read' },
    kind: 'event',
    year: '2025',
    location: { sw: 'PSSSF Plaza, Dodoma', en: 'PSSSF Plaza, Dodoma' },
  },
  {
    id: 'news-ewaste-awareness-2025',
    date: '05 Novemba 2025',
    category: { sw: 'Mazingira', en: 'Sustainability' },
    title: {
      sw: 'TCRA yahimiza utunzaji sahihi wa taka za kielektroniki kulinda mazingira na afya ya jamii',
      en: 'TCRA champions safe e-waste disposal to protect communities and the environment',
    },
    excerpt: {
      sw: 'Kupitia ushirikiano na NEMC, kampuni zilizoidhinishwa zimetajiwa kama vituo salama vya kukusanya simu na vifaa chakavu vya mawasiliano.',
      en: 'Working alongside NEMC, certified collection partners are providing safe recycling pathways for end-of-life electronics.',
    },
    body: {
      sw: [
        'Katika kuimarisha ustawi wa mazingira, TCRA imetoa wito kwa wananchi na taasisi kurejeleza vifaa vya mawasiliano vilivyokwisha muda kupitia wakusanyaji walioidhinishwa.',
        'Utekelezaji wa miongozo ya taka za kielektroniki unapunguza madhara ya kemikali hatari kwenye udongo na vyanzo vya maji.',
      ],
      en: [
        'As part of its sustainability mandate, TCRA urged citizens and enterprises to recycle obsolete telecom hardware through accredited handlers.',
        'Proper e-waste management prevents hazardous substances from contaminating soil and groundwater.',
      ],
    },
    image: IMAGES.broadcastStudio,
    imageAlt: { sw: 'Vifaa vya kisasa vya mawasiliano na utangazaji', en: 'Modern electronic communications equipment' },
    author: { sw: 'Idara ya Viwango na Mazingira', en: 'Standards & Compliance Directorate' },
    readTime: { sw: 'Dakika 2', en: '2 min read' },
    kind: 'news',
    year: '2025',
  },
];

export const PUBLIC_NOTICES: NoticeItem[] = [
  {
    id: 'notice-1',
    type: 'notices',
    refNumber: 'TCRA/PN/2026/084',
    date: '22 Desemba 2026',
    title: {
      sw: 'Tahadhari kwa Umma: Utoaji wa huduma za mawasiliano na usafirishaji vifurushi bila leseni halali',
      en: 'Public Warning: Provision of electronic communications and courier services without a valid license',
    },
    summary: {
      sw: 'TCRA inawakumbusha watoa huduma wote kuhakikisha wanamiliki leseni hai kabla ya kutoa huduma za mawasiliano, intaneti au usafirishaji vifurushi ili kuepuka hatua za kisheria.',
      en: 'All service providers are reminded to hold valid TCRA licenses before operating communications, ISP, or courier services to avoid statutory enforcement.',
    },
    fileSize: '420 KB PDF',
  },
  {
    id: 'notice-2',
    type: 'notices',
    refNumber: 'TCRA/PN/2026/081',
    date: '15 Desemba 2026',
    title: {
      sw: 'Wito wa Ushiriki katika Tuzo za Kimataifa za WSIS Prizes 2027',
      en: 'Call for Submissions: World Summit on the Information Society (WSIS) Prizes 2027',
    },
    summary: {
      sw: 'Taasisi za umma, sekta binafsi, vyuo vikuu na wabunifu wa TEHAMA nchini wanaalikwa kuwasilisha miradi yao ya kidijitali kushindana kimataifa.',
      en: 'Public institutions, private firms, universities, and ICT innovators across Tanzania are invited to submit transformative digital projects for WSIS 2027.',
    },
    deadline: '15 Februari 2027',
    fileSize: '680 KB PDF',
  },
  {
    id: 'notice-3',
    type: 'notices',
    refNumber: 'TCRA/PN/2026/076',
    date: '02 Desemba 2026',
    title: {
      sw: 'Marekebisho ya Mwongozo wa Usimamizi wa Vikoa vya .tz na Usalama wa DNSSEC',
      en: 'Updated Guidelines for .tz Domain Name Administration and DNSSEC Adoption',
    },
    summary: {
      sw: 'Mawakala wote walioidhinishwa kusajili vikoa vya .tz wanatakiwa kukamilisha utekelezaji wa itifaki ya DNSSEC kufikia robo ya pili ya mwaka 2027.',
      en: 'All accredited .tz registrars are directed to finalize DNSSEC adoption milestones before the end of Q2 2027.',
    },
    fileSize: '510 KB PDF',
  },
  {
    id: 'lic-1',
    type: 'licenses',
    refNumber: 'TCRA/CLF/2026/119',
    date: '20 Desemba 2026',
    title: {
      sw: 'Tangazo la Maombi ya Leseni chini ya Mfumo Jumuishi (CLF) — Awamu ya IV Desemba 2026',
      en: 'Notice of License Applications under the Converged Licensing Framework — December 2026 Batch IV',
    },
    summary: {
      sw: 'Umma unakaribishwa kuwasilisha maoni ya maandishi ndani ya siku 14 kuhusu waombaji wa leseni za mtandao, maombi ya huduma na utangazaji wa kanda.',
      en: 'Members of the public are invited to submit written comments within 14 days regarding pending network, application, and content license applications.',
    },
    deadline: '03 Januari 2027',
    fileSize: '940 KB PDF',
  },
  {
    id: 'lic-2',
    type: 'licenses',
    refNumber: 'TCRA/CLF/2026/114',
    date: '06 Desemba 2026',
    title: {
      sw: 'Maombi ya Leseni za Huduma za Usafirishaji Vifurushi (Courier) — Daraja la Ndani',
      en: 'Applications for Domestic Courier Services Licenses — December 2026',
    },
    summary: {
      sw: 'Orodha ya kampuni zilizowasilisha maombi mapya ya utoaji wa huduma za posta na usafirishaji wa vifurushi ndani ya Jamhuri ya Muungano wa Tanzania.',
      en: 'List of entities seeking new authorization to operate domestic postal and courier logistics across Tanzania.',
    },
    deadline: '20 Desemba 2026',
    fileSize: '390 KB PDF',
  },
  {
    id: 'tender-1',
    type: 'tenders',
    refNumber: 'PA/057/2026-27/HQ/G/14',
    date: '19 Desemba 2026',
    title: {
      sw: 'Zabuni ya Ununuzi na Ufungaji wa Vifaa vya Ufuatiliaji wa Masafa Kanda ya Kati',
      en: 'Supply and Installation of Spectrum Monitoring Equipment — Central Zone',
    },
    summary: {
      sw: 'Mamlaka inakaribisha wazabuni wenye sifa kupitia mfumo wa NeST kuwasilisha nyaraka zao za zabuni kabla ya tarehe ya mwisho.',
      en: 'Qualified bidders are invited via the National e-Procurement System of Tanzania (NeST) to submit proposals before the stated deadline.',
    },
    deadline: '22 Januari 2027',
    fileSize: '1.2 MB PDF',
  },
  {
    id: 'tender-2',
    type: 'tenders',
    refNumber: 'PA/057/2026-27/HQ/NC/09',
    date: '10 Desemba 2026',
    title: {
      sw: 'Huduma za Matengenezo ya Kituo cha Kuhifadhi Data (Data Center) — Mawasiliano Towers',
      en: 'Preventive Maintenance Services for Data Center Infrastructure — Mawasiliano Towers',
    },
    summary: {
      sw: 'Zabuni ya kitaifa kwa kampuni zilizosajiliwa na zenye uzoefu katika matengenezo ya mifumo ya seva na nishati ya dharura.',
      en: 'National competitive tendering for certified firms specializing in enterprise server and backup power maintenance.',
    },
    deadline: '14 Januari 2027',
    fileSize: '780 KB PDF',
  },
];

export const SAMPLE_OPERATORS: LicensedOperator[] = [
  {
    id: 'op-1',
    name: 'Vodacom Tanzania PLC',
    licenseNumber: 'TCRA/CLF/NF-NS-AS/001',
    category: { sw: 'Mtandao na Huduma za Simu (NF/NS/AS)', en: 'Network & Mobile Services (NF/NS/AS)' },
    region: 'National',
    status: 'Active',
    expiryYear: '2035',
  },
  {
    id: 'op-2',
    name: 'Airtel Tanzania PLC',
    licenseNumber: 'TCRA/CLF/NF-NS-AS/002',
    category: { sw: 'Mtandao na Huduma za Simu (NF/NS/AS)', en: 'Network & Mobile Services (NF/NS/AS)' },
    region: 'National',
    status: 'Active',
    expiryYear: '2035',
  },
  {
    id: 'op-3',
    name: 'MIXT / Yas Tanzania Limited',
    licenseNumber: 'TCRA/CLF/NF-NS-AS/003',
    category: { sw: 'Mtandao na Huduma za Simu (NF/NS/AS)', en: 'Network & Mobile Services (NF/NS/AS)' },
    region: 'National',
    status: 'Active',
    expiryYear: '2034',
  },
  {
    id: 'op-4',
    name: 'Viettel Tanzania PLC (Halotel)',
    licenseNumber: 'TCRA/CLF/NF-NS-AS/008',
    category: { sw: 'Mtandao na Huduma za Simu (NF/NS/AS)', en: 'Network & Mobile Services (NF/NS/AS)' },
    region: 'National',
    status: 'Active',
    expiryYear: '2036',
  },
  {
    id: 'op-5',
    name: 'Tanzania Telecommunications Corporation (TTCL)',
    licenseNumber: 'TCRA/CLF/NF-NS-AS/004',
    category: { sw: 'Miundombinu ya Taifa & Simu', en: 'National Backbone & Telecom' },
    region: 'National',
    status: 'Active',
    expiryYear: '2038',
  },
  {
    id: 'op-6',
    name: 'Shirika la Utangazaji Tanzania (TBC)',
    licenseNumber: 'TCRA/CS/NAT/001',
    category: { sw: 'Maudhui ya Utangazaji (Redio & TV)', en: 'Broadcasting Content (Radio & TV)' },
    region: 'National',
    status: 'Active',
    expiryYear: '2032',
  },
  {
    id: 'op-7',
    name: 'Shirika la Posta Tanzania (TPC)',
    licenseNumber: 'TCRA/PST/PUB/001',
    category: { sw: 'Huduma ya Posta ya Umma', en: 'Public Postal Operator' },
    region: 'National',
    status: 'Active',
    expiryYear: '2033',
  },
  {
    id: 'op-8',
    name: 'Savannah Courier & Logistics Ltd',
    licenseNumber: 'TCRA/CUR/DOM/142',
    category: { sw: 'Usafirishaji Vifurushi (Ndani)', en: 'Domestic Courier Services' },
    region: 'Dar es Salaam & Arusha',
    status: 'In Renewal',
    expiryYear: '2027',
  },
];

export const ZONAL_OFFICES = [
  {
    name: { sw: 'Ofisi Kuu — Dar es Salaam', en: 'Headquarters — Dar es Salaam' },
    address: 'Mawasiliano Towers, 20 Barabara ya Sam Nujoma, 14414 Dar es Salaam (S.L.P. 474)',
    phone: '+255 22 219 9760-9 / 0800 008272',
    email: 'barua@tcra.go.tz',
  },
  {
    name: { sw: 'Kanda ya Kati — Dodoma', en: 'Central Zone — Dodoma' },
    address: 'Jengo la PSSSF Plaza, Barabara ya Maktaba, S.L.P. 2623, Dodoma',
    phone: '+255 26 232 2324',
    email: 'dodoma@tcra.go.tz',
  },
  {
    name: { sw: 'Kanda ya Kaskazini — Arusha', en: 'Northern Zone — Arusha' },
    address: 'Jengo la PPF Plaza, Barabara ya Haile Selassie, S.L.P. 1134, Arusha',
    phone: '+255 27 254 9044',
    email: 'arusha@tcra.go.tz',
  },
  {
    name: { sw: 'Kanda ya Ziwa — Mwanza', en: 'Lake Zone — Mwanza' },
    address: 'Jengo la NSSF Plaza, Barabara ya Kenyatta, S.L.P. 1765, Mwanza',
    phone: '+255 28 250 1300',
    email: 'mwanza@tcra.go.tz',
  },
  {
    name: { sw: 'Kanda ya Nyanda za Juu Kusini — Mbeya', en: 'Southern Highlands — Mbeya' },
    address: 'Jengo la NSSF Mafiat, S.L.P. 1806, Mbeya',
    phone: '+255 25 250 4035',
    email: 'mbeya@tcra.go.tz',
  },
  {
    name: { sw: 'Ofisi ya Zanzibar', en: 'Zanzibar Office' },
    address: 'Miembeni, Barabara ya Nyerere, S.L.P. 1510, Zanzibar',
    phone: '+255 24 223 4880',
    email: 'zanzibar@tcra.go.tz',
  },
];

export const FOOTER_LINKS = {
  portals: [
    { label: { sw: 'Lango la Tanzanite (Leseni)', en: 'Tanzanite Portal (Licensing)' }, href: 'https://www.tcra.go.tz', tool: 'license' as const },
    { label: { sw: 'TZ-CERT (Usalama Mtandaoni)', en: 'TZ-CERT Cybersecurity' }, href: 'https://www.tzcert.go.tz', tool: 'report' as const },
    { label: { sw: 'Karibu Portal (Vikoa vya .tz)', en: 'Karibu Portal (.tz Domains)' }, href: 'https://www.tcra.go.tz', service: 'tz-domain' },
    { label: { sw: 'Klabu za Kidijitali', en: 'Digital Clubs Portal' }, href: 'https://www.tcra.go.tz', service: 'digital-clubs' },
    { label: { sw: 'Uhakiki wa Vifaa (IMEI)', en: 'Device Verification (IMEI)' }, href: '#huduma', tool: 'imei' as const },
  ],
  useful: [
    { label: { sw: 'Ripoti Rushwa', en: 'Report Corruption' }, href: 'https://www.tcra.go.tz', tool: 'report' as const },
    { label: { sw: 'Zabuni na Ununuzi', en: 'Tenders & Procurement' }, href: '#habari' },
    { label: { sw: 'Nafasi za Kazi', en: 'Careers' }, href: 'https://www.tcra.go.tz' },
    { label: { sw: 'Taarifa za VPN', en: 'VPN Submissions' }, href: 'https://www.tcra.go.tz', service: 'clf-licensing' },
    { label: { sw: 'Barua pepe ya Wafanyakazi', en: 'Staff Webmail' }, href: 'https://www.tcra.go.tz' },
  ],
  government: [
    { label: { sw: 'Tovuti Kuu ya Serikali', en: 'Tanzania Government Portal' }, href: 'https://www.tanzania.go.tz' },
    { label: { sw: 'Bunge la Tanzania', en: 'Parliament of Tanzania' }, href: 'https://www.parliament.go.tz' },
    { label: { sw: 'Wizara ya Mawasiliano (MCIT)', en: 'Ministry of Communication (MCIT)' }, href: 'https://www.mawasiliano.go.tz' },
    { label: { sw: 'Mamlaka ya Serikali Mtandao (e-GA)', en: 'e-Government Authority (e-GA)' }, href: 'https://www.ega.go.tz' },
    { label: { sw: 'Tume ya TEHAMA (ICTC)', en: 'ICT Commission (ICTC)' }, href: 'https://www.ictc.go.tz' },
    { label: { sw: 'Mfuko wa Mawasiliano kwa Wote (UCSAF)', en: 'UCSAF Tanzania' }, href: 'https://www.ucsaf.go.tz' },
  ],
};
