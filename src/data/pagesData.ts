import { Language, BilingualText } from './tcraData';

export type PageRoute =
  | 'home'
  | 'about'
  | 'licensing'
  | 'laws'
  | 'research'
  | 'news'
  | 'contact'
  | 'admin';

export interface LawDocument {
  id: string;
  category: 'acts' | 'regulations' | 'guidelines' | 'technical';
  refNumber: string;
  year: string;
  title: BilingualText;
  summary: BilingualText;
  fileSize: string;
  pdfMediaId?: string;
  pdfFileName?: string;
  published?: boolean;
}

export interface DirectorateItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  responsibilities: { sw: string[]; en: string[] };
}

export interface MilestoneItem {
  year: string;
  title: BilingualText;
  description: BilingualText;
}

export interface MarketShareRow {
  operator: string;
  subscriptions: string;
  sharePercent: number;
  technology: string;
}

export interface QuarterlyReport {
  id: string;
  quarter: string;
  date: string;
  title: BilingualText;
  highlights: BilingualText;
  fileSize: string;
  pdfMediaId?: string;
  pdfFileName?: string;
  published?: boolean;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const PAGE_HASH_MAP: Record<PageRoute, string> = {
  home: '#/',
  about: '#/kuhusu',
  licensing: '#/leseni',
  laws: '#/sheria',
  research: '#/machapisho',
  news: '#/habari',
  contact: '#/mawasiliano',
  admin: '#/admin',
};

export interface ParsedLocation {
  page: PageRoute;
  articleSlug?: string;
}

export function parseLocationFromHash(hash: string): ParsedLocation {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, '');
  const lower = cleaned.toLowerCase();

  // Check article detail routes: #/habari/<slug>, #/news/<slug>, #/sw/news/<slug>, #/en/news/<slug>
  const newsMatch = cleaned.match(/^(?:(?:sw|en)\/)?(?:habari|news)\/(.+)$/i);
  if (newsMatch && newsMatch[1]) {
    return { page: 'news', articleSlug: decodeURIComponent(newsMatch[1]) };
  }

  switch (lower) {
    case 'kuhusu':
    case 'about':
      return { page: 'about' };
    case 'leseni':
    case 'huduma':
    case 'licensing':
      return { page: 'licensing' };
    case 'sheria':
    case 'laws':
      return { page: 'laws' };
    case 'utafiti':
    case 'takwimu':
    case 'research':
    case 'machapisho':
    case 'publications':
    case 'sw/publications':
    case 'en/publications':
    case 'sw/publications/communication-sector-plans':
    case 'en/publications/communication-sector-plans':
    case 'machapisho/mipango-ya-sekta':
      return { page: 'research' };
    case 'habari':
    case 'news':
    case 'sw/news':
    case 'en/news':
      return { page: 'news' };
    case 'mawasiliano':
    case 'contact':
      return { page: 'contact' };
    case 'admin':
    case 'paneli':
    case 'cms':
      return { page: 'admin' };
    default:
      return { page: 'home' };
  }
}

export function parseRouteFromHash(hash: string): PageRoute {
  return parseLocationFromHash(hash).page;
}

export const PAGE_META: Record<PageRoute, { title: BilingualText }> = {
  home: {
    title: {
      sw: 'EimaTech Tanzania Limited | Mwanzo',
      en: 'EimaTech Tanzania Limited | Home',
    },
  },
  about: {
    title: {
      sw: 'Kuhusu Sisi | EimaTech Tanzania Limited',
      en: 'About Us | EimaTech Tanzania Limited',
    },
  },
  licensing: {
    title: {
      sw: 'Leseni na Huduma | TCRA Tanzania',
      en: 'Licensing & Services | TCRA Tanzania',
    },
  },
  laws: {
    title: {
      sw: 'Sheria, Kanuni na Miongozo | TCRA Tanzania',
      en: 'Laws, Regulations & Guidelines | TCRA Tanzania',
    },
  },
  research: {
    title: {
      sw: 'Machapisho — Mipango ya Sekta ya Mawasiliano | TCRA Tanzania',
      en: 'Publications — Communication Sector Plans | TCRA Tanzania',
    },
  },
  news: {
    title: {
      sw: 'Kituo cha Habari na Matangazo | TCRA Tanzania',
      en: 'News Centre & Public Notices | TCRA Tanzania',
    },
  },
  contact: {
    title: {
      sw: 'Wasiliana Nasi na Ofisi za Kanda | EimaTech Tanzania Limited',
      en: 'Contact Us & Zonal Offices | EimaTech Tanzania Limited',
    },
  },
  admin: {
    title: {
      sw: 'Paneli ya Usimamizi (CMS) | EimaTech Tanzania Limited',
      en: 'CMS Publishing Panel | EimaTech Tanzania Limited',
    },
  },
};

export const DIRECTORATES: DirectorateItem[] = [
  {
    id: 'dir-licensing',
    title: {
      sw: 'Kurugenzi ya Leseni na Uzingatiaji',
      en: 'Licensing & Compliance Directorate',
    },
    description: {
      sw: 'Inasimamia utoaji wa leseni chini ya Mfumo Jumuishi (CLF), uzingatiaji wa masharti ya leseni na usimamizi wa soko.',
      en: 'Oversees licensing under the Converged Licensing Framework (CLF), compliance audits, and market regulation.',
    },
    responsibilities: {
      sw: ['Leseni za NF, NS, AS na CS', 'Ukaguzi wa uzingatiaji wa sheria', 'Uratibu wa Lango la Tanzanite'],
      en: ['NF, NS, AS & CS licensing', 'Regulatory compliance inspections', 'Tanzanite Portal administration'],
    },
  },
  {
    id: 'dir-spectrum',
    title: {
      sw: 'Kurugenzi ya Usimamizi wa Masafa na Teknolojia',
      en: 'Spectrum & Technology Directorate',
    },
    description: {
      sw: 'Inapanga, inagawa na kufuatilia matumizi ya masafa ya redio, mitandao ya 4G/5G na uthibitishaji wa vifaa (Type Approval).',
      en: 'Plans, allocates, and monitors radio spectrum, 4G/5G deployments, and telecom equipment type approval.',
    },
    responsibilities: {
      sw: ['Mnada na ugawaji wa masafa', 'Ufuatiliaji wa mwingiliano wa mawimbi', 'Usimamizi wa Mpango wa Namba'],
      en: ['Spectrum auctions & allocation', 'RF interference monitoring', 'National Numbering Plan'],
    },
  },
  {
    id: 'dir-broadcast',
    title: {
      sw: 'Kurugenzi ya Huduma za Utangazaji na Maudhui',
      en: 'Broadcasting & Content Directorate',
    },
    description: {
      sw: 'Inasimamia ubora na maadili ya maudhui kwa vituo vya redio, televisheni ya kidijitali na majukwaa ya mtandaoni.',
      en: 'Regulates content quality and statutory standards across radio, digital television, and online media platforms.',
    },
    responsibilities: {
      sw: ['Maudhui ya redio na TV', 'Maudhui ya mtandaoni', 'Ulinzi wa maadili na watoto'],
      en: ['Radio & TV standards', 'Online content compliance', 'Child-safety safeguards'],
    },
  },
  {
    id: 'dir-postal',
    title: {
      sw: 'Kurugenzi ya Huduma za Posta na Usafirishaji',
      en: 'Postal & Courier Directorate',
    },
    description: {
      sw: 'Inasimamia kampuni za posta na courier, anwani za makazi (NAPA) na kukuza mazingira salama ya biashara mtandaoni.',
      en: 'Oversees postal and courier operators, National Addressing (NAPA), and parcel logistics for e-commerce.',
    },
    responsibilities: {
      sw: ['Leseni za posta na courier', 'Anwani za makazi na postikodi', 'Viwango vya usalama wa vifurushi'],
      en: ['Postal & courier licensing', 'Physical addressing & postcodes', 'Parcel safety standards'],
    },
  },
  {
    id: 'dir-tzcert',
    title: {
      sw: 'Kituo cha Usalama wa Mtandao (TZ-CERT)',
      en: 'National Cybersecurity Centre (TZ-CERT)',
    },
    description: {
      sw: 'Timu ya dharura ya kitaifa inayotoa tahadhari, uchunguzi wa matukio ya mtandaoni na ulinzi wa miundombinu muhimu.',
      en: 'National computer emergency response team providing advisories, incident response, and critical infrastructure defense.',
    },
    responsibilities: {
      sw: ['Ufuatiliaji wa vitisho saa 24', 'Ushughulikiaji wa namba 15040', 'Elimu ya usalama kwa umma'],
      en: ['24/7 threat monitoring', 'Shortcode 15040 fraud intake', 'National cyber awareness'],
    },
  },
  {
    id: 'dir-consumer',
    title: {
      sw: 'Kurugenzi ya Masuala ya Walaji na Utafiti',
      en: 'Consumer Affairs & Research Directorate',
    },
    description: {
      sw: 'Inalinda haki za watumiaji wa mawasiliano, inatatua malalamiko na kutoa takwimu rasmi za robo mwaka.',
      en: 'Protects consumer rights, resolves operator disputes, and compiles official quarterly market statistics.',
    },
    responsibilities: {
      sw: ['Dawati la Huduma 0800 008272', 'Ripoti za takwimu (Q1–Q4)', 'Kampeni za Fursa Sana'],
      en: ['Help Desk 0800 008272', 'Quarterly statistics (Q1–Q4)', 'Fursa Sana outreach'],
    },
  },
];

export const HISTORICAL_MILESTONES: MilestoneItem[] = [
  {
    year: '2003',
    title: { sw: 'Kuanzishwa kwa TCRA', en: 'Establishment of TCRA' },
    description: {
      sw: 'Mamlaka ya Mawasiliano Tanzania ilianzishwa kwa Sheria Na. 12 ya Mwaka 2003 kwa kuunganisha Tume ya Mawasiliano (TCC) na Tume ya Utangazaji (TBC).',
      en: 'Established under the TCRA Act No. 12 of 2003 by merging the Tanzania Communications Commission and Broadcasting Commission.',
    },
  },
  {
    year: '2005',
    title: { sw: 'Mfumo wa Leseni Jumuishi (CLF)', en: 'Converged Licensing Framework' },
    description: {
      sw: 'Tanzania ilikuwa miongoni mwa nchi za kwanza barani Afrika kupitisha mfumo wa kisasa wa leseni jumuishi.',
      en: 'Tanzania became an African pioneer in introducing technology-neutral converged electronic communications licensing.',
    },
  },
  {
    year: '2015',
    title: { sw: 'Mageuzi ya Utangazaji wa Kidijitali', en: 'Digital Broadcasting Switchover' },
    description: {
      sw: 'Kukamilika kwa uhamaji kutoka matangazo ya analojia kwenda mfumo wa kidijitali nchini kote.',
      en: 'Successful nationwide transition from analogue to digital terrestrial television broadcasting.',
    },
  },
  {
    year: '2021',
    title: { sw: 'Cheti cha Ubora ISO 9001:2015', en: 'ISO 9001:2015 Certification' },
    description: {
      sw: 'TCRA ilipata uthibitisho wa kimataifa wa mfumo wa usimamizi wa ubora wa huduma kwa wadau na wananchi.',
      en: 'Awarded international quality management certification recognizing excellence in regulatory service delivery.',
    },
  },
  {
    year: '2025–2026',
    title: { sw: 'Enzi ya 5G na Uchumi wa Kidijitali', en: '5G Era & Digital Economy' },
    description: {
      sw: 'Mnada wa masafa ya 3600–3800 MHz, upanuzi wa Klabu za Kidijitali na kufikia laini milioni 123.2 za simu.',
      en: 'Landmark 3600–3800 MHz spectrum auction, Digital Clubs expansion, and surpassing 123.2 million active telecom subscriptions.',
    },
  },
];

export const LAWS_AND_GUIDELINES: LawDocument[] = [
  {
    id: 'law-1',
    category: 'acts',
    refNumber: 'Sheria Na. 12 / 2003',
    year: '2003',
    title: {
      sw: 'Sheria ya Mamlaka ya Mawasiliano Tanzania (TCRA Act)',
      en: 'Tanzania Communications Regulatory Authority Act',
    },
    summary: {
      sw: 'Sheria mama iliyoanzisha Mamlaka ya Mawasiliano Tanzania na kufafanua majukumu, mamlaka na muundo wake wa utendaji.',
      en: 'Foundational legislation establishing TCRA, its statutory mandate, board governance, and regulatory powers.',
    },
    fileSize: '1.8 MB PDF',
  },
  {
    id: 'law-2',
    category: 'acts',
    refNumber: 'Sheria Na. 3 / 2010',
    year: '2010',
    title: {
      sw: 'Sheria ya Mawasiliano ya Kielektroniki na Posta (EPOCA)',
      en: 'Electronic and Postal Communications Act (EPOCA)',
    },
    summary: {
      sw: 'Inaweka mfumo wa kisheria wa utoaji leseni, usajili wa laini za simu, masafa, posta na ushindani wa haki.',
      en: 'Comprehensive statutory framework governing licensing, SIM registration, spectrum, postal services, and fair competition.',
    },
    fileSize: '2.4 MB PDF',
  },
  {
    id: 'law-3',
    category: 'acts',
    refNumber: 'Sheria Na. 14 / 2015',
    year: '2015',
    title: {
      sw: 'Sheria ya Makosa ya Mtandao (Cybercrimes Act)',
      en: 'The Cybercrimes Act, 2015',
    },
    summary: {
      sw: 'Inafafanua makosa yanayotendeka mtandaoni, taratibu za uchunguzi na hatua za ulinzi dhidi ya ulaghai wa kidijitali.',
      en: 'Criminalizes cyber offenses and sets investigative procedures to protect citizens and digital infrastructure.',
    },
    fileSize: '1.1 MB PDF',
  },
  {
    id: 'law-4',
    category: 'regulations',
    refNumber: 'GN Na. 538 / 2020',
    year: '2020',
    title: {
      sw: 'Kanuni za Maudhui ya Mtandaoni (Online Content Regulations)',
      en: 'EPOCA (Online Content) Regulations',
    },
    summary: {
      sw: 'Zinasimamia usajili, wajibu na maadili kwa watoa huduma za maudhui mtandaoni, blogu na vituo vya televisheni mtandaoni.',
      en: 'Governs licensing, obligations, and content ethics for online media, blogs, and streaming broadcasters.',
    },
    fileSize: '860 KB PDF',
  },
  {
    id: 'law-5',
    category: 'regulations',
    refNumber: 'GN Na. 112 / 2020',
    year: '2020',
    title: {
      sw: 'Kanuni za Usajili wa Laini za Simu',
      en: 'EPOCA (SIM Card Registration) Regulations',
    },
    summary: {
      sw: 'Masharti ya usajili wa kibiometriki kwa laini zote za simu nchini ili kuimarisha usalama na kudhibiti utapeli.',
      en: 'Mandatory biometric SIM registration rules designed to safeguard consumers and curb telecommunications fraud.',
    },
    fileSize: '640 KB PDF',
  },
  {
    id: 'law-6',
    category: 'regulations',
    refNumber: 'GN Na. 412 / 2022',
    year: '2022',
    title: {
      sw: 'Kanuni za Huduma za Posta na Usafirishaji Vifurushi',
      en: 'Postal and Courier Services Regulations',
    },
    summary: {
      sw: 'Viwango vya uendeshaji, fidia kwa wateja na vigezo vya leseni kwa waendeshaji wa posta na courier nchini.',
      en: 'Operational standards, customer compensation policies, and licensing tiers for postal and courier firms.',
    },
    fileSize: '720 KB PDF',
  },
  {
    id: 'law-7',
    category: 'guidelines',
    refNumber: 'TCRA/GD/2025/04',
    year: '2025',
    title: {
      sw: 'Mwongozo wa Usimamizi wa Vikoa vya .tz na Itifaki ya DNSSEC',
      en: '.tz Domain Administration & DNSSEC Guidelines',
    },
    summary: {
      sw: 'Maelekezo kwa mawakala walioidhinishwa wa vikoa vya .tz juu ya usajili, utatuzi wa migogoro na usalama wa DNS.',
      en: 'Directions for accredited .tz registrars on registration policies, dispute handling, and DNSSEC deployment.',
    },
    fileSize: '510 KB PDF',
  },
  {
    id: 'law-8',
    category: 'technical',
    refNumber: 'TCRA/STD/2026/02',
    year: '2026',
    title: {
      sw: 'Viwango vya Kiufundi vya Uthibitishaji wa Vifaa vya 5G (Type Approval)',
      en: '5G Equipment Type Approval Technical Standards',
    },
    summary: {
      sw: 'Vigezo vya kiufundi vinavyopaswa kuzingatiwa na waagizaji na wazalishaji wa vifaa vya mawasiliano ya 5G nchini Tanzania.',
      en: 'Mandatory technical conformity requirements for importing and deploying 5G-capable devices in Tanzania.',
    },
    fileSize: '980 KB PDF',
  },
];

export const MARKET_SHARE_DATA: MarketShareRow[] = [
  { operator: 'Vodacom Tanzania PLC', subscriptions: '38.4M', sharePercent: 31.2, technology: '2G / 3G / 4G / 5G' },
  { operator: 'Airtel Tanzania PLC', subscriptions: '33.1M', sharePercent: 26.9, technology: '2G / 3G / 4G / 5G' },
  { operator: 'Yas Tanzania (Mixx)', subscriptions: '30.5M', sharePercent: 24.8, technology: '2G / 3G / 4G / 5G' },
  { operator: 'Halotel (Viettel Tanzania)', subscriptions: '17.2M', sharePercent: 14.0, technology: '2G / 3G / 4G' },
  { operator: 'TTCL Corporation', subscriptions: '4.0M', sharePercent: 3.1, technology: 'Fixed / 3G / 4G' },
];

export const QUARTERLY_REPORTS: QuarterlyReport[] = [
  {
    id: 'rep-q3-2026',
    quarter: 'Q3 2026',
    date: 'Oktoba 2026',
    title: {
      sw: 'Ripoti ya Takwimu za Mawasiliano — Robo ya Tatu 2026',
      en: 'Communications Statistics Report — Q3 2026',
    },
    highlights: {
      sw: 'Laini za simu milioni 123.2 · Watumiaji wa intaneti milioni 64.7 · Data 1,120 PB.',
      en: '123.2M telecom subscriptions · 64.7M internet users · 1,120 PB data traffic.',
    },
    fileSize: '3.4 MB PDF',
  },
  {
    id: 'rep-q2-2026',
    quarter: 'Q2 2026',
    date: 'Julai 2026',
    title: {
      sw: 'Ripoti ya Takwimu za Mawasiliano — Robo ya Pili 2026',
      en: 'Communications Statistics Report — Q2 2026',
    },
    highlights: {
      sw: 'Laini za simu milioni 117.0 · Uenezaji wa intaneti 89.7% · Miamala bilioni 1.5.',
      en: '117.0M telecom subscriptions · 89.7% internet penetration · 1.5B transactions.',
    },
    fileSize: '3.1 MB PDF',
  },
  {
    id: 'rep-q1-2026',
    quarter: 'Q1 2026',
    date: 'Aprili 2026',
    title: {
      sw: 'Ripoti ya Takwimu za Mawasiliano — Robo ya Kwanza 2026',
      en: 'Communications Statistics Report — Q1 2026',
    },
    highlights: {
      sw: 'Laini za simu milioni 111.9 · Kuongezeka kwa huduma za fiber na 5G mijini.',
      en: '111.9M telecom subscriptions · Expansion of urban fiber and 5G networks.',
    },
    fileSize: '2.9 MB PDF',
  },
  {
    id: 'rep-q4-2025',
    quarter: 'Q4 2025',
    date: 'Januari 2026',
    title: {
      sw: 'Ripoti ya Takwimu za Mawasiliano — Robo ya Nne 2025',
      en: 'Communications Statistics Report — Q4 2025',
    },
    highlights: {
      sw: 'Tathmini kamili ya mwaka 2025 kwa sekta za simu, utangazaji, posta na pesa mtandaoni.',
      en: 'Full-year 2025 review covering telecoms, broadcasting, postal, and mobile money.',
    },
    fileSize: '4.2 MB PDF',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      sw: 'Je, ninahakikije kama simu yangu ni halali (IMEI)?',
      en: 'How do I verify if my mobile phone IMEI is genuine?',
    },
    answer: {
      sw: 'Piga *#06# kwenye simu yako ili kuona namba yenye tarakimu 15, kisha piga *150*00# au tumia zana ya Hakiki IMEI kwenye ukurasa huu kuthibitisha muundo wake.',
      en: 'Dial *#06# to obtain your 15-digit IMEI number, then dial *150*00# or use the IMEI validation tool on this page.',
    },
  },
  {
    id: 'faq-2',
    question: {
      sw: 'Nifanye nini nikipokea ujumbe au simu ya utapeli?',
      en: 'What should I do if I receive a scam SMS or call?',
    },
    answer: {
      sw: 'Usitume fedha wala kutoa namba yako ya siri. Tuma ujumbe huo pamoja na namba iliyokutumia kwenda namba fupi 15040 bila malipo yoyote.',
      en: 'Do not send money or disclose PIN codes. Forward the fraudulent message and sender number to shortcode 15040 free of charge.',
    },
  },
  {
    id: 'faq-3',
    question: {
      sw: 'Ninawezaje kuomba leseni ya redio, intaneti au usafirishaji vifurushi?',
      en: 'How can I apply for a radio, ISP, or courier license?',
    },
    answer: {
      sw: 'Maombi yote ya leseni hufanyika mtandaoni kupitia Lango la Tanzanite. Chagua daraja lako chini ya Mfumo wa Leseni Jumuishi (CLF) na ambatisha nyaraka zinazohitajika.',
      en: 'All license applications are submitted online through the Tanzanite Portal. Select your class under CLF and upload the statutory documents.',
    },
  },
  {
    id: 'faq-4',
    question: {
      sw: 'Huduma ya kutatua malalamiko kwa wananchi inalipiwa?',
      en: 'Is there any fee for consumer complaint resolution?',
    },
    answer: {
      sw: 'Hapana. Huduma ya Dawati la Huduma kwa Mlaji kupitia simu ya bure 0800 008272 au ofisi za kanda za TCRA ni bure kabisa kwa wananchi wote.',
      en: 'No. TCRA’s Consumer Help Desk via toll-free 0800 008272 and across all zonal offices is completely free of charge.',
    },
  },
];

export const getNavLabel = (route: PageRoute, lang: Language): string => {
  const labels: Record<PageRoute, BilingualText> = {
    home: { sw: 'Mwanzo', en: 'Home' },
    about: { sw: 'Kuhusu EimaTech', en: 'About EimaTech' },
    licensing: { sw: 'Leseni na Huduma', en: 'Licensing' },
    laws: { sw: 'Sheria na Miongozo', en: 'Laws & Guidelines' },
    research: { sw: 'Machapisho', en: 'Publications' },
    news: { sw: 'Kituo cha Habari', en: 'News Centre' },
    contact: { sw: 'Wasiliana Nasi', en: 'Contact Us' },
    admin: { sw: 'Paneli ya Admin', en: 'Admin Panel' },
  };
  return labels[route][lang];
};

export type PublicationCategory =
  | 'plans'
  | 'stats'
  | 'reports'
  | 'guidelines'
  | 'magazine';

export interface PublicationDoc {
  id: string;
  category: PublicationCategory;
  subGroup?: 'spectrum' | 'numbering' | 'emergency' | 'general';
  refCode: string;
  year: string;
  date: string;
  title: BilingualText;
  summary: BilingualText;
  fileSize: string;
  format: string;
  officialUrl?: string;
  pdfMediaId?: string;
  pdfFileName?: string;
  published?: boolean;
}

export const PUBLICATION_DOCUMENTS: PublicationDoc[] = [
  // Mipango ya Sekta ya Mawasiliano (Communication Sector Plans)
  {
    id: 'plan-nfap',
    category: 'plans',
    subGroup: 'spectrum',
    refCode: 'TCRA/NFAP/2026',
    year: '2026',
    date: 'Oktoba 2026',
    title: {
      sw: 'Mpango wa Taifa wa Upangaji Masafa (National Frequency Allocation Plan)',
      en: 'National Frequency Allocation Plan (NFAP)',
    },
    summary: {
      sw: 'Mwongozo mkuu wa kitaifa unaoainisha mgawanyo wa bendi za masafa ya redio kwa huduma za simu, utangazaji, anga, baharini na satelaiti nchini Tanzania.',
      en: 'The master national framework allocating radio frequency bands across telecom, broadcasting, aeronautical, maritime, and satellite services in Tanzania.',
    },
    fileSize: '4.8 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-afap',
    category: 'plans',
    subGroup: 'spectrum',
    refCode: 'TCRA/AFAP/2025',
    year: '2025',
    date: 'Agosti 2025',
    title: {
      sw: 'Mpango wa Afrika wa Upangaji Masafa (African Spectrum Allocation Plan)',
      en: 'African Spectrum Allocation Plan (AFAP)',
    },
    summary: {
      sw: 'Uratibu wa kikanda wa matumizi ya masafa barani Afrika chini ya ATU na ITU ili kuzuia mwingiliano wa mawimbi mipakani.',
      en: 'Regional frequency harmonization framework aligned with ATU and ITU standards to eliminate cross-border signal interference.',
    },
    fileSize: '3.9 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-numbering',
    category: 'plans',
    subGroup: 'numbering',
    refCode: 'TCRA/NNP/2026',
    year: '2026',
    date: 'Septemba 2026',
    title: {
      sw: 'Mpango wa Nambari za Kitaifa na Nambari za Ishara (National Numbering & Signaling Point Codes Plan)',
      en: 'National Numbering and Signaling Point Codes Plan',
    },
    summary: {
      sw: 'Utaratibu rasmi wa ugawaji wa namba za simu za mkononi, za mezani, namba fupi za huduma (15040, 0800) na misimbo ya ishara za mtandao.',
      en: 'Official rules governing mobile/fixed prefixes, emergency and toll-free shortcodes (15040, 0800), and network signaling point codes.',
    },
    fileSize: '2.6 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-postcode',
    category: 'plans',
    subGroup: 'numbering',
    refCode: 'TCRA/NPAP/2025',
    year: '2025',
    date: 'Juni 2025',
    title: {
      sw: 'Mpango wa Ugawaji wa Anwani na Postikodi za Taifa (National Postcode Allocation Plan)',
      en: 'National Postcode Allocation Plan',
    },
    summary: {
      sw: 'Mpango wa Kitaifa wa tarakimu tano za postikodi kwa kila kata nchini Tanzania ili kurahisisha huduma za posta, dharura na biashara mtandaoni.',
      en: 'Five-digit national postcode assignment structure supporting postal routing, emergency response, and e-commerce logistics nationwide.',
    },
    fileSize: '3.2 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-wlan-lpwan',
    category: 'plans',
    subGroup: 'spectrum',
    refCode: 'TCRA/BP/WLAN/2025',
    year: '2025',
    date: 'Novemba 2025',
    title: {
      sw: 'Mpango wa Bendi za Masafa za Redio — WLAN na LPWAN',
      en: 'Radio Frequency Band Plan — WLAN & LPWAN',
    },
    summary: {
      sw: 'Viwango vya matumizi ya bendi za Wi-Fi, Bluetooth na teknolojia ya mtandao wa vifaa (IoT/LPWAN) zisizohitaji leseni ya mtu binafsi.',
      en: 'Technical spectrum parameters for license-exempt Wi-Fi, short-range devices, and low-power wide-area IoT deployments.',
    },
    fileSize: '1.7 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-fws',
    category: 'plans',
    subGroup: 'spectrum',
    refCode: 'TCRA/BP/FWS/2025',
    year: '2025',
    date: 'Julai 2025',
    title: {
      sw: 'Mpango wa Bendi za Masafa kwa Huduma za Njia Isiyohamishika (FWS)',
      en: 'Radio Frequency Band Plan — Fixed Wireless Services (FWS)',
    },
    summary: {
      sw: 'Mgawanyo wa njia za microwave na point-to-point zinazounganisha minara ya mawasiliano na mitandao ya data ya makampuni.',
      en: 'Channeling arrangements for microwave backhaul and point-to-point fixed wireless links connecting national telecom networks.',
    },
    fileSize: '2.1 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-aeronautical',
    category: 'plans',
    subGroup: 'spectrum',
    refCode: 'TCRA/BP/AERO/2024',
    year: '2024',
    date: 'Desemba 2024',
    title: {
      sw: 'Mpango wa Bendi za Masafa kwa Huduma za Anga (Aeronautical Services)',
      en: 'Radio Frequency Band Plan — Aeronautical Services',
    },
    summary: {
      sw: 'Mgawanyo wa masafa ya mawasiliano ya ndege, rada na uongozaji wa safari za anga kwa ushirikiano na TCAA na ICAO.',
      en: 'Dedicated spectrum assignments for aviation communications, navigation aids, and radar coordinated with TCAA and ICAO.',
    },
    fileSize: '1.5 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-satellite-met',
    category: 'plans',
    subGroup: 'spectrum',
    refCode: 'TCRA/BP/SAT/2025',
    year: '2025',
    date: 'Mei 2025',
    title: {
      sw: 'Mpango wa Bendi za Masafa kwa Huduma za Satelaiti na Hali ya Hewa',
      en: 'Radio Frequency Band Plan — Satellite & Meteorological Services',
    },
    summary: {
      sw: 'Masafa ya huduma za mawasiliano ya satelaiti (FSS/MSS) na mifumo ya ufuatiliaji wa hali ya hewa kwa ajili ya taifa.',
      en: 'Spectrum provisions supporting fixed/mobile satellite links and national meteorological observation networks.',
    },
    fileSize: '1.9 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-maritime',
    category: 'plans',
    subGroup: 'spectrum',
    refCode: 'TCRA/BP/MAR/2024',
    year: '2024',
    date: 'Novemba 2024',
    title: {
      sw: 'Mpango wa Bendi za Masafa kwa Huduma za Baharini (Maritime Services)',
      en: 'Radio Frequency Band Plan — Maritime Services',
    },
    summary: {
      sw: 'Mawasiliano ya usalama baharini, bandari na uokoaji wa vyombo vya majini katika Bahari ya Hindi na maziwa makuu.',
      en: 'Maritime distress, port operations, and vessel safety spectrum channels covering the Indian Ocean coast and great lakes.',
    },
    fileSize: '1.4 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },
  {
    id: 'plan-netp',
    category: 'plans',
    subGroup: 'emergency',
    refCode: 'TCRA/NETP/2026',
    year: '2026',
    date: 'Februari 2026',
    title: {
      sw: 'Mpango wa Taifa wa Mawasiliano ya Dharura (National Emergency Telecommunication Plan — NETP)',
      en: 'National Emergency Telecommunication Plan (NETP)',
    },
    summary: {
      sw: 'Mkakati wa taifa wa kuhakikisha uwepo wa mawasiliano thabiti wakati wa majanga, dharura na shughuli za uokoaji nchini.',
      en: 'National contingency framework guaranteeing resilient communications during disasters, emergencies, and relief operations.',
    },
    fileSize: '3.1 MB',
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/publications/communication-sector-plans',
  },

  // Ripoti za Mwaka na Maalum (Annual & Special Reports)
  {
    id: 'rep-annual-2025',
    category: 'reports',
    refCode: 'TCRA/AR/2025-26',
    year: '2026',
    date: 'Oktoba 2026',
    title: {
      sw: 'Ripoti ya Mwaka ya Utendaji ya TCRA 2025/2026',
      en: 'TCRA Annual Performance Report 2025/2026',
    },
    summary: {
      sw: 'Mapitio kamili ya mafanikio ya udhibiti, utoaji leseni, usalama mtandaoni na miradi ya kijamii kwa mwaka wa fedha 2025/26.',
      en: 'Comprehensive review of regulatory milestones, licensing, cybersecurity, and outreach initiatives for FY 2025/26.',
    },
    fileSize: '6.2 MB',
    format: 'PDF',
  },
  {
    id: 'rep-qos-2026',
    category: 'reports',
    refCode: 'TCRA/QOS/2026/03',
    year: '2026',
    date: 'Novemba 2026',
    title: {
      sw: 'Ripoti ya Ukaguzi wa Ubora wa Huduma za Mawasiliano (QoS)',
      en: 'Quality of Service (QoS) Compliance Audit Report',
    },
    summary: {
      sw: 'Matokeo ya vipimo vya kiufundi vya kasi ya intaneti, sauti na upatikanaji wa mitandao ya simu katika mikoa 18.',
      en: 'Technical drive-test results evaluating mobile voice clarity, call drops, and broadband speeds across 18 regions.',
    },
    fileSize: '2.8 MB',
    format: 'PDF',
  },
  {
    id: 'rep-tz-domain',
    category: 'reports',
    refCode: 'TCRA/TZ/2026',
    year: '2026',
    date: 'Septemba 2026',
    title: {
      sw: 'Ripoti ya Ukuaji na Usalama wa Kikoa cha Kitaifa (.tz)',
      en: '.tz Country-Code Domain Growth & DNSSEC Report',
    },
    summary: {
      sw: 'Takwimu za usajili wa tovuti za .tz, mawakala walioidhinishwa na utekelezaji wa viwango vya usalama wa DNSSEC.',
      en: 'Statistics covering active .tz domain registrations, accredited registrars, and DNSSEC adoption progress.',
    },
    fileSize: '1.6 MB',
    format: 'PDF',
  },

  // Miongozo na Mikakati (Guidelines & Strategies)
  {
    id: 'guide-spectrum-strategy',
    category: 'guidelines',
    refCode: 'TCRA/STR/2025-30',
    year: '2025',
    date: 'Januari 2025',
    title: {
      sw: 'Mkakati wa Taifa wa Usimamizi wa Masafa 2025–2030',
      en: 'National Spectrum Management Strategy 2025–2030',
    },
    summary: {
      sw: 'Dira ya miaka mitano ya ugawaji wa masafa ya 5G, huduma za satelaiti na mawasiliano vijijini.',
      en: 'Five-year strategic roadmap guiding 5G auctions, satellite broadband access, and rural connectivity.',
    },
    fileSize: '3.5 MB',
    format: 'PDF',
  },
  {
    id: 'guide-sitapeliki',
    category: 'guidelines',
    refCode: 'TCRA/GD/CYB/2026',
    year: '2026',
    date: 'Machi 2026',
    title: {
      sw: 'Mwongozo wa Mtumiaji: Kujilinda Dhidi ya Ulaghai wa Mtandaoni (Sitapeliki)',
      en: 'Consumer Guide: Defending Against Digital Fraud (Sitapeliki)',
    },
    summary: {
      sw: 'Maelekezo ya vitendo kwa wananchi jinsi ya kutambua ujumbe wa kitapeli na kuripoti kupitia namba fupi 15040.',
      en: 'Practical handbook helping citizens identify SMS scams and report fraudulent numbers free via 15040.',
    },
    fileSize: '1.2 MB',
    format: 'PDF',
  },

  // Jarida la The Regulator (Magazine)
  {
    id: 'mag-regulator-2026-q3',
    category: 'magazine',
    refCode: 'VOL. 18 · ISSUE 3',
    year: '2026',
    date: 'Desemba 2026',
    title: {
      sw: 'Jarida la The Regulator — Toleo la 18, Na. 3 (Uchumi wa Kidijitali)',
      en: 'The Regulator Magazine — Vol. 18, Issue 3 (Digital Economy Edition)',
    },
    summary: {
      sw: 'Makala maalum kuhusu mageuzi ya 5G, Klabu za Kidijitali, usalama mtandaoni na mahojiano na viongozi wa sekta.',
      en: 'Feature stories exploring 5G readiness, Digital Clubs, cybersecurity resilience, and industry leadership interviews.',
    },
    fileSize: '5.4 MB',
    format: 'PDF',
  },
  {
    id: 'mag-regulator-2026-q2',
    category: 'magazine',
    refCode: 'VOL. 18 · ISSUE 2',
    year: '2026',
    date: 'Julai 2026',
    title: {
      sw: 'Jarida la The Regulator — Toleo la 18, Na. 2 (Ulinzi wa Mlaji)',
      en: 'The Regulator Magazine — Vol. 18, Issue 2 (Consumer Protection)',
    },
    summary: {
      sw: 'Elimu ya haki za mtumiaji wa huduma za mawasiliano, posta, utangazaji na anwani za makazi (NAPA).',
      en: 'Insights on consumer rights across telecoms, postal logistics, broadcasting, and physical addressing.',
    },
    fileSize: '4.9 MB',
    format: 'PDF',
  },
];
