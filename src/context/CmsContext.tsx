import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import {
  BilingualText,
  HERO_SLIDES,
  HeroSlide,
  IMAGES,
  LEADERSHIP_INFO,
  NEWS_ITEMS,
  NewsItem,
  PUBLIC_NOTICES,
  NoticeItem,
  SECTOR_STATS,
  StatMetric,
  SERVICES_LIST,
  ServiceCardItem,
  UI_COPY,
  ZONAL_OFFICES,
} from '../data/tcraData';
import {
  FAQ_ITEMS,
  FaqItem,
  LAWS_AND_GUIDELINES,
  LawDocument,
  MARKET_SHARE_DATA,
  MarketShareRow,
  PUBLICATION_DOCUMENTS,
  PublicationDoc,
  QUARTERLY_REPORTS,
  QuarterlyReport,
} from '../data/pagesData';
import {
  MediaAssetMeta,
  clearCmsStateInDb,
  deleteMediaAsset,
  listMediaAssets,
  loadCmsStateFromDb,
  saveCmsStateToDb,
  updateMediaAssetMeta,
} from '../utils/mediaDb';

export interface HomeStatCard {
  id: string;
  value: string;
  suffix: string;
  label: BilingualText;
  color: 'blue' | 'gold' | 'green';
}

export interface SiteSettings {
  companyName: string;
  hotline: string;
  email: string;
  address: string;
  copyright: BilingualText;
  portalBtn: BilingualText;
  statsBadge: BilingualText;
  statsHeadingTop: BilingualText;
  statsHeadingAccent: BilingualText;
  statsSubtitle: BilingualText;
  statsCtaLabel: BilingualText;
  homeStatCards: HomeStatCard[];
  leadershipQuote: BilingualText;
  leadershipName: string;
  leadershipTitle: BilingualText;
  leadershipImage: string;
  servicesEyebrow: BilingualText;
  servicesTitle: BilingualText;
}

export interface CoreValueEntry {
  id: string;
  iconKey: 'shield' | 'lightbulb' | 'award' | 'heart' | 'handshake' | 'userCheck';
  title: BilingualText;
  description: BilingualText;
}

export interface TeamUnitEntry {
  id: string;
  iconKey: 'users' | 'code' | 'server' | 'shield' | 'palette' | 'headphones';
  role: BilingualText;
  unit: BilingualText;
  summary: BilingualText;
  duties: { sw: string[]; en: string[] };
}

export interface AboutContent {
  image: string;
  locationLabel: string;
  introHeading: BilingualText;
  introBody1: BilingualText;
  introBody2: BilingualText;
  vision: BilingualText;
  mission: BilingualText;
  coreValues: CoreValueEntry[];
  teamUnits: TeamUnitEntry[];
}

export interface ZonalOfficeEntry {
  id: string;
  name: BilingualText;
  address: string;
  phone: string;
  email: string;
}

export interface CmsContentState {
  site: SiteSettings;
  slides: HeroSlide[];
  about: AboutContent;
  services: ServiceCardItem[];
  news: NewsItem[];
  notices: NoticeItem[];
  publications: PublicationDoc[];
  laws: LawDocument[];
  sectorStats: StatMetric[];
  marketShare: MarketShareRow[];
  quarterlyReports: QuarterlyReport[];
  zonalOffices: ZonalOfficeEntry[];
  faqs: FaqItem[];
  updatedAt: string;
}

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  image: IMAGES.headquarters,
  locationLabel: 'Dar es Salaam, Tanzania',
  introHeading: {
    sw: 'Sisi ni Nani na Tunafanya Nini',
    en: 'Who We Are & What We Do',
  },
  introBody1: {
    sw: 'EimaTech Tanzania Limited ni kampuni ya teknolojia na suluhisho za kidijitali inayotoa huduma za kisasa za TEHAMA kwa biashara, taasisi na mashirika nchini Tanzania. Tunajikita katika kujenga mifumo ya kidijitali inayorahisisha utendaji kazi, kuongeza ufanisi na kukuza ushindani katika uchumi wa kidijitali.',
    en: 'EimaTech Tanzania Limited is a technology and digital solutions company providing modern IT services to businesses, institutions, and organizations across Tanzania. We specialize in building reliable digital platforms that simplify operations, boost productivity, and accelerate growth in the digital economy.',
  },
  introBody2: {
    sw: 'Huduma zetu zinajumuisha utengenezaji wa tovuti na programu za simu, mifumo ya usimamizi wa biashara, miundombinu ya mitandao na seva za wingu (cloud), ulinzi wa mtandao, ushauri wa kiufundi, pamoja na mafunzo na msaada endelevu kwa wateja wetu.',
    en: 'Our services span web and mobile software engineering, enterprise management systems, networking and cloud infrastructure, cybersecurity, technical advisory, as well as hands-on user training and ongoing support.',
  },
  vision: {
    sw: 'Kuwa kampuni kinara na inayoaminika zaidi Tanzania na Afrika Mashariki katika kutoa suluhisho bunifu, salama na endelevu za kidijitali zinazochochea maendeleo ya biashara, taasisi na jamii.',
    en: 'To be a leading and most trusted technology company in Tanzania and East Africa, delivering innovative, secure, and sustainable digital solutions that power businesses, institutions, and communities.',
  },
  mission: {
    sw: 'Kubuni na kutoa teknolojia ya kiwango cha juu inayolingana na mahitaji halisi ya wateja wetu kupitia timu ya wataalamu mahiri, viwango imara vya usalama, na ushirikiano wa karibu katika kila hatua ya utekelezaji.',
    en: 'To design and deliver high-impact technology aligned with real client needs through skilled engineering, strong security standards, and close partnership at every stage of delivery.',
  },
  coreValues: [
    {
      id: 'integrity',
      iconKey: 'shield',
      title: { sw: 'Uaminifu', en: 'Integrity' },
      description: {
        sw: 'Tunafanya kazi kwa uwazi, uadilifu na kuheshimu ahadi tunazotoa kwa wateja, washirika na jamii.',
        en: 'We operate with transparency, honesty, and respect for every commitment made to clients, partners, and communities.',
      },
    },
    {
      id: 'innovation',
      iconKey: 'lightbulb',
      title: { sw: 'Ubunifu', en: 'Innovation' },
      description: {
        sw: 'Tunabuni suluhisho za kisasa za kiteknolojia zinazotatua changamoto halisi za biashara na taasisi.',
        en: 'We create modern digital solutions tailored to solve real operational challenges across businesses and institutions.',
      },
    },
    {
      id: 'quality',
      iconKey: 'award',
      title: { sw: 'Ubora', en: 'Quality & Excellence' },
      description: {
        sw: 'Kila mfumo, programu na huduma tunayotoa inapitia viwango vya juu vya uhakiki na utendaji.',
        en: 'Every platform, software product, and service we deliver meets rigorous engineering and usability standards.',
      },
    },
    {
      id: 'customer',
      iconKey: 'heart',
      title: { sw: 'Mteja Kwanza', en: 'Customer Focus' },
      description: {
        sw: 'Tunasikiliza mahitaji ya wateja wetu na kujenga huduma zinazoongeza ufanisi na thamani ya muda mrefu.',
        en: 'We listen closely to client priorities to deliver practical solutions that generate lasting value.',
      },
    },
    {
      id: 'collaboration',
      iconKey: 'handshake',
      title: { sw: 'Ushirikiano', en: 'Collaboration' },
      description: {
        sw: 'Tunaamini mafanikio makubwa yanatokana na kazi ya pamoja ndani ya timu na ushirikiano na wateja.',
        en: 'We achieve stronger outcomes through open teamwork internally and close partnership with our clients.',
      },
    },
    {
      id: 'accountability',
      iconKey: 'userCheck',
      title: { sw: 'Uwajibikaji', en: 'Accountability' },
      description: {
        sw: 'Tunachukua dhamana kamili ya kazi zetu, muda wa utekelezaji na usalama wa taarifa za wateja.',
        en: 'We take full ownership of deliverables, timelines, service reliability, and client data security.',
      },
    },
  ],
  teamUnits: [
    {
      id: 'leadership',
      iconKey: 'users',
      role: { sw: 'Uongozi na Menejimenti', en: 'Executive Leadership' },
      unit: { sw: 'Mkurugenzi & Mipango', en: 'Direction & Strategy' },
      summary: {
        sw: 'Inaongoza dira ya EimaTech Tanzania Limited, ushirikiano wa kimkakati na usimamizi wa ubora wa kampuni.',
        en: 'Guides company strategy, client partnerships, governance, and overall quality across every engagement.',
      },
      duties: {
        sw: [
          'Kuweka malengo ya kimkakati na mipango ya ukuaji.',
          'Kusimamia viwango vya utoaji huduma na mahusiano ya wadau.',
          'Kuhakikisha uzingatiaji wa sheria na maadili ya biashara.',
        ],
        en: [
          'Setting strategic direction and sustainable growth plans.',
          'Overseeing service delivery standards and stakeholder relations.',
          'Ensuring regulatory compliance and ethical governance.',
        ],
      },
    },
    {
      id: 'engineering',
      iconKey: 'code',
      role: { sw: 'Uhandisi wa Programu', en: 'Software Engineering' },
      unit: { sw: 'Tovuti & Mifumo', en: 'Web, Mobile & APIs' },
      summary: {
        sw: 'Inabuni, kuandika na kuboresha tovuti, programu za simu na mifumo ya kidijitali yenye kasi na usalama.',
        en: 'Designs, builds, and maintains fast, scalable web platforms, mobile apps, and enterprise systems.',
      },
      duties: {
        sw: [
          'Kutengeneza mifumo ya wavuti, simu na hifadhidata.',
          'Kuunganisha mifumo ya malipo na API za taasisi mbalimbali.',
          'Kufanya majaribio ya ubora na marekebisho ya mara kwa mara.',
        ],
        en: [
          'Building web, mobile, and database-driven platforms.',
          'Integrating payment gateways and institutional APIs.',
          'Running quality assurance testing and continuous upgrades.',
        ],
      },
    },
    {
      id: 'infrastructure',
      iconKey: 'server',
      role: { sw: 'Miundombinu na Mitandao', en: 'Systems & Infrastructure' },
      unit: { sw: 'Cloud & Seva', en: 'Cloud & Networking' },
      summary: {
        sw: 'Inahakikisha mifumo na seva zinapatikana saa 24/7 kwa utulivu, hifadhi salama na kasi stahiki.',
        en: 'Ensures dependable 24/7 system availability, secure cloud hosting, backups, and network reliability.',
      },
      duties: {
        sw: [
          'Usimamizi wa seva, wingu (cloud) na hifadhi nakala (backups).',
          'Ufuatiliaji wa utendaji wa mifumo na utatuzi wa hitilafu.',
          'Usanidi wa mitandao salama kwa ofisi na taasisi.',
        ],
        en: [
          'Managing servers, cloud environments, and automated backups.',
          'Monitoring system uptime and resolving technical incidents.',
          'Deploying reliable and secure office/enterprise networks.',
        ],
      },
    },
    {
      id: 'security',
      iconKey: 'shield',
      role: { sw: 'Usalama wa Mtandao', en: 'Cybersecurity Team' },
      unit: { sw: 'Ulinzi wa Taarifa', en: 'Data Protection' },
      summary: {
        sw: 'Inalinda mifumo, data za wateja na miundombinu dhidi ya vitisho vya mtandaoni na mianya ya kiusalama.',
        en: 'Safeguards platforms, client data, and digital assets against cyber threats and vulnerabilities.',
      },
      duties: {
        sw: [
          'Ukaguzi wa usalama wa mifumo na tathmini ya vihatarishi.',
          'Uwekaji wa mifumo ya uthibitishaji na usimbaji fiche.',
          'Kuelimisha timu za wateja juu ya matumizi salama ya TEHAMA.',
        ],
        en: [
          'Conducting security audits and risk assessments.',
          'Implementing strong access controls and encryption.',
          'Training client teams on everyday cyber hygiene.',
        ],
      },
    },
    {
      id: 'design',
      iconKey: 'palette',
      role: { sw: 'Ubunifu wa Bidhaa & UX/UI', en: 'Product & UX/UI Design' },
      unit: { sw: 'Muonekano & Urahisi', en: 'Design & Usability' },
      summary: {
        sw: 'Inahakikisha kila bidhaa ya kidijitali ina muonekano wa kuvutia na ni rahisi kutumiwa na kila mtu.',
        en: 'Crafts clean, accessible interfaces so every digital product feels intuitive on desktop and mobile.',
      },
      duties: {
        sw: [
          'Ubunifu wa kurasa, miongozo ya chapa na mifano (prototypes).',
          'Utafiti wa uzoefu wa mtumiaji kwa kuboresha urahisi.',
          'Kuhakikisha ufanisi wa muonekano kwenye simu na kompyuta.',
        ],
        en: [
          'Designing layouts, brand systems, and interactive prototypes.',
          'Researching user journeys to remove friction.',
          'Ensuring responsive polish across phones and desktops.',
        ],
      },
    },
    {
      id: 'support',
      iconKey: 'headphones',
      role: { sw: 'Huduma kwa Wateja & Mafunzo', en: 'Client Support & Training' },
      unit: { sw: 'Msaada & Ufuatiliaji', en: 'Onboarding & Care' },
      summary: {
        sw: 'Inatoa msaada wa haraka wa kiufundi, mafunzo ya watumiaji na ufuatiliaji endelevu baada ya kukabidhi kazi.',
        en: 'Provides responsive technical help, user onboarding, and ongoing care after every project launch.',
      },
      duties: {
        sw: [
          'Kuwafundisha wateja namna bora ya kutumia mifumo yao.',
          'Kujibu maswali na kutatua changamoto kwa haraka.',
          'Kukusanya maoni kwa ajili ya maboresho endelevu.',
        ],
        en: [
          'Onboarding and training client staff on new systems.',
          'Answering requests and resolving support tickets promptly.',
          'Gathering feedback to guide continuous improvements.',
        ],
      },
    },
  ],
};

export function createDefaultCmsState(): CmsContentState {
  return {
    site: {
      companyName: UI_COPY.authorityName.sw,
      hotline: UI_COPY.hotline,
      email: UI_COPY.email,
      address: 'Mawasiliano Towers, 20 Barabara ya Sam Nujoma, 14414 Dar es Salaam',
      copyright: { ...UI_COPY.copyright },
      portalBtn: { ...UI_COPY.portalBtn },
      statsBadge: { sw: 'TAKWIMU ZETU', en: 'OUR STATISTICS' },
      statsHeadingTop: { sw: 'Mafanikio katika', en: 'Achievements in' },
      statsHeadingAccent: { sw: 'Takwimu', en: 'Statistics' },
      statsSubtitle: {
        sw: 'Tunajivunia uwazi na ukuaji. Hapa kuna picha ya ufikiaji wetu wa sasa wa udhibiti.',
        en: 'We take pride in transparency and growth. Here is a snapshot of our current regulatory reach.',
      },
      statsCtaLabel: { sw: 'Angalia Ripoti ya Kina', en: 'View Detailed Report' },
      homeStatCards: [
        {
          id: 'clients',
          value: '1,975',
          suffix: '+',
          label: { sw: 'WATEJA WALIO HAI', en: 'ACTIVE CLIENTS' },
          color: 'blue',
        },
        {
          id: 'licenses',
          value: '3,353',
          suffix: '',
          label: { sw: 'LESENI ZILIZO HAI', en: 'ACTIVE LICENSES' },
          color: 'gold',
        },
        {
          id: 'certificates',
          value: '4,003',
          suffix: '',
          label: { sw: 'VYETI', en: 'CERTIFICATES' },
          color: 'green',
        },
      ],
      leadershipQuote: { ...LEADERSHIP_INFO.quote },
      leadershipName: LEADERSHIP_INFO.dgName,
      leadershipTitle: { ...LEADERSHIP_INFO.dgTitle },
      leadershipImage: IMAGES.headquarters,
      servicesEyebrow: { sw: 'TUNACHOKIFANYA', en: 'WHAT WE DO' },
      servicesTitle: { sw: 'Huduma Zetu', en: 'Featured Services' },
    },
    slides: HERO_SLIDES.map((s) => ({ ...s, published: true })),
    about: DEFAULT_ABOUT_CONTENT,
    services: SERVICES_LIST.map((s) => ({ ...s, published: true })),
    news: NEWS_ITEMS.map((n) => ({ ...n, published: true })),
    notices: PUBLIC_NOTICES.map((n) => ({ ...n, published: true })),
    publications: PUBLICATION_DOCUMENTS.map((d) => ({ ...d, published: true })),
    laws: LAWS_AND_GUIDELINES.map((l) => ({ ...l, published: true })),
    sectorStats: SECTOR_STATS.map((s) => ({ ...s })),
    marketShare: MARKET_SHARE_DATA.map((m) => ({ ...m })),
    quarterlyReports: QUARTERLY_REPORTS.map((r) => ({ ...r, published: true })),
    zonalOffices: ZONAL_OFFICES.map((o, idx) => ({ ...o, id: `office-${idx + 1}` })),
    faqs: FAQ_ITEMS.map((f) => ({ ...f })),
    updatedAt: new Date().toISOString(),
  };
}

interface CmsContextValue {
  content: CmsContentState;
  mediaLibrary: MediaAssetMeta[];
  hydrated: boolean;
  updateContent: (updater: (prev: CmsContentState) => CmsContentState) => void;
  refreshMedia: () => Promise<void>;
  updateMediaMeta: (
    id: string,
    patch: Partial<Pick<MediaAssetMeta, 'title' | 'alt' | 'caption'>>
  ) => Promise<void>;
  removeMedia: (id: string) => Promise<void>;
  resetAllContent: () => Promise<void>;
  exportBackupJson: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<CmsContentState>(() => createDefaultCmsState());
  const [mediaLibrary, setMediaLibrary] = useState<MediaAssetMeta[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const refreshMedia = useCallback(async () => {
    try {
      const items = await listMediaAssets();
      setMediaLibrary(items);
    } catch (err) {
      console.error('Failed to list media assets:', err);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const [saved, assets] = await Promise.all([
          loadCmsStateFromDb<Partial<CmsContentState>>(),
          listMediaAssets(),
        ]);
        if (!active) return;
        if (saved && typeof saved === 'object') {
          const defaults = createDefaultCmsState();
          setContent({
            ...defaults,
            ...saved,
            site: { ...defaults.site, ...(saved.site ?? {}) },
            about: { ...defaults.about, ...(saved.about ?? {}) },
          });
        }
        setMediaLibrary(assets);
      } catch (err) {
        console.error('CMS hydration failed, using defaults:', err);
      } finally {
        if (active) setHydrated(true);
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, []);

  const updateContent = useCallback((updater: (prev: CmsContentState) => CmsContentState) => {
    setContent((prev) => {
      const next: CmsContentState = {
        ...updater(prev),
        updatedAt: new Date().toISOString(),
      };
      void saveCmsStateToDb(next).catch((err) => {
        console.error('Failed to persist CMS state:', err);
      });
      return next;
    });
  }, []);

  const updateMediaMeta = useCallback(
    async (
      id: string,
      patch: Partial<Pick<MediaAssetMeta, 'title' | 'alt' | 'caption'>>
    ) => {
      const updated = await updateMediaAssetMeta(id, patch);
      if (updated) {
        setMediaLibrary((prev) => prev.map((m) => (m.id === id ? updated : m)));
      }
    },
    []
  );

  const removeMedia = useCallback(async (id: string) => {
    await deleteMediaAsset(id);
    setMediaLibrary((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const resetAllContent = useCallback(async () => {
    await clearCmsStateInDb();
    setContent(createDefaultCmsState());
  }, []);

  const exportBackupJson = useCallback(() => {
    const json = JSON.stringify(content, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `eimatech-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }, [content]);

  const value = useMemo<CmsContextValue>(
    () => ({
      content,
      mediaLibrary,
      hydrated,
      updateContent,
      refreshMedia,
      updateMediaMeta,
      removeMedia,
      resetAllContent,
      exportBackupJson,
    }),
    [
      content,
      mediaLibrary,
      hydrated,
      updateContent,
      refreshMedia,
      updateMediaMeta,
      removeMedia,
      resetAllContent,
      exportBackupJson,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used within CmsProvider');
  return ctx;
}
