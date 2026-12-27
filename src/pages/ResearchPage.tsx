import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  Newspaper,
  RotateCcw,
  Search,
  TrendingUp,
} from 'lucide-react';
import { Language } from '../data/tcraData';
import {
  PageRoute,
  PublicationCategory,
  PublicationDoc,
} from '../data/pagesData';
import { PageBanner } from '../components/PageBanner';
import { DocumentViewerModal } from '../components/DocumentViewerModal';
import { downloadDocumentPdf } from '../utils/downloadDocument';
import { useCms } from '../context/CmsContext';

interface ResearchPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onNotify: (msg: string) => void;
}

type PlanSubFilter = 'all' | 'spectrum' | 'numbering' | 'emergency';

export function ResearchPage({ lang, onNavigate, onNotify }: ResearchPageProps) {
  const { content } = useCms();
  const PUBLICATION_DOCUMENTS = useMemo(
    () => content.publications.filter((d) => d.published !== false),
    [content.publications]
  );
  const QUARTERLY_REPORTS = useMemo(
    () => content.quarterlyReports.filter((r) => r.published !== false),
    [content.quarterlyReports]
  );
  const SECTOR_STATS = content.sectorStats;
  const MARKET_SHARE_DATA = content.marketShare;

  const [activeCategory, setActiveCategory] = useState<PublicationCategory>('plans');
  const [planSubFilter, setPlanSubFilter] = useState<PlanSubFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewDoc, setPreviewDoc] = useState<PublicationDoc | null>(null);
  const [selectedMetricId, setSelectedMetricId] = useState(SECTOR_STATS[0]?.id ?? '');

  const activeMetric =
    SECTOR_STATS.find((item) => item.id === selectedMetricId) ?? SECTOR_STATS[0];
  const maxValue = activeMetric
    ? Math.max(1, ...activeMetric.quarterlyData.map((d) => d.value))
    : 1;

  const categoryNav: {
    key: PublicationCategory;
    label: { sw: string; en: string };
    desc: { sw: string; en: string };
    icon: typeof Compass;
    count: number;
  }[] = useMemo(
    () => [
      {
        key: 'plans',
        label: {
          sw: 'Mipango ya Sekta ya Mawasiliano',
          en: 'Communication Sector Plans',
        },
        desc: {
          sw: 'Mipango rasmi ya kitaifa na kikanda ya masafa, namba za simu, postikodi na mawasiliano ya dharura.',
          en: 'Official national and regional plans for spectrum allocation, numbering, postcodes, and emergency communications.',
        },
        icon: Compass,
        count: PUBLICATION_DOCUMENTS.filter((d) => d.category === 'plans').length,
      },
      {
        key: 'stats',
        label: {
          sw: 'Takwimu za Mawasiliano',
          en: 'Communications Statistics',
        },
        desc: {
          sw: 'Takwimu rasmi za robo mwaka za laini za simu, intaneti, hisa za soko na ripoti za uchambuzi.',
          en: 'Official quarterly telecom subscriptions, broadband usage, operator market share, and downloadable reports.',
        },
        icon: BarChart3,
        count: QUARTERLY_REPORTS.length,
      },
      {
        key: 'reports',
        label: {
          sw: 'Ripoti za Mwaka na Maalum',
          en: 'Annual & Special Reports',
        },
        desc: {
          sw: 'Ripoti za utendaji za mwaka, ukaguzi wa ubora wa huduma (QoS) na mwenendo wa kikoa cha .tz.',
          en: 'Annual institutional performance reports, QoS compliance audits, and .tz domain growth assessments.',
        },
        icon: FileText,
        count: PUBLICATION_DOCUMENTS.filter((d) => d.category === 'reports').length,
      },
      {
        key: 'guidelines',
        label: {
          sw: 'Miongozo na Mikakati',
          en: 'Guidelines & Strategies',
        },
        desc: {
          sw: 'Mikakati ya muda mrefu ya udhibiti na miongozo ya elimu kwa mlaji wa huduma za mawasiliano.',
          en: 'Strategic regulatory roadmaps and practical consumer protection handbooks.',
        },
        icon: Layers,
        count: PUBLICATION_DOCUMENTS.filter((d) => d.category === 'guidelines').length,
      },
      {
        key: 'magazine',
        label: {
          sw: 'Jarida la The Regulator',
          en: 'The Regulator Magazine',
        },
        desc: {
          sw: 'Matoleo ya jarida rasmi la TCRA yakichambua mageuzi ya teknolojia na uchumi wa kidijitali.',
          en: 'Editions of TCRA’s flagship magazine highlighting regulatory milestones and digital transformation.',
        },
        icon: Newspaper,
        count: PUBLICATION_DOCUMENTS.filter((d) => d.category === 'magazine').length,
      },
    ],
    [PUBLICATION_DOCUMENTS, QUARTERLY_REPORTS]
  );

  const currentMeta =
    categoryNav.find((c) => c.key === activeCategory) ?? categoryNav[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDocs = useMemo(() => {
    if (activeCategory === 'stats') return [];
    return PUBLICATION_DOCUMENTS.filter((doc) => {
      if (doc.category !== activeCategory) return false;
      if (
        activeCategory === 'plans' &&
        planSubFilter !== 'all' &&
        doc.subGroup !== planSubFilter
      ) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        doc.title[lang].toLowerCase().includes(normalizedQuery) ||
        doc.summary[lang].toLowerCase().includes(normalizedQuery) ||
        doc.refCode.toLowerCase().includes(normalizedQuery) ||
        doc.year.includes(normalizedQuery)
      );
    });
  }, [PUBLICATION_DOCUMENTS, activeCategory, lang, normalizedQuery, planSubFilter]);

  const handleDownload = (doc: PublicationDoc) => {
    void downloadDocumentPdf(doc, lang).then((filename) => {
      onNotify(
        lang === 'sw'
          ? `PDF "${filename}" imepakuliwa kikamilifu.`
          : `PDF "${filename}" downloaded successfully.`
      );
    });
  };

  return (
    <div className="bg-[#F4F7FC] min-h-screen">
      {/* Authoritative Royal-Blue Banner matching tcra.go.tz/sw/publications/communication-sector-plans */}
      <PageBanner
        lang={lang}
        eyebrow={lang === 'sw' ? 'MACHAPISHO RASMI' : 'OFFICIAL PUBLICATIONS'}
        title={
          activeCategory === 'plans'
            ? lang === 'sw'
              ? 'Mipango ya Sekta ya Mawasiliano'
              : 'Communication Sector Plans'
            : currentMeta.label[lang]
        }
        subtitle={currentMeta.desc[lang]}
        breadcrumbLabel={
          activeCategory === 'plans'
            ? lang === 'sw'
              ? 'Machapisho / Mipango ya Sekta'
              : 'Publications / Sector Plans'
            : `${lang === 'sw' ? 'Machapisho' : 'Publications'} / ${currentMeta.label[lang]}`
        }
        onNavigate={onNavigate}
      />

      {/* Two-Column TCRA Publications Layout */}
      <section className="py-10 lg:py-14">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Sidebar */}
          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-40">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <div className="px-5 py-4 bg-[#0B4DA2] text-white flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#FFD11A] shrink-0" />
                <h2 className="text-base font-extrabold tracking-wide">
                  {lang === 'sw' ? 'Kategoria za Machapisho' : 'Publication Categories'}
                </h2>
              </div>
              <nav
                className="divide-y divide-slate-100"
                aria-label={lang === 'sw' ? 'Aina za machapisho' : 'Publication categories'}
              >
                {categoryNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeCategory === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setActiveCategory(item.key);
                        setPlanSubFilter('all');
                        setSearchQuery('');
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EAF2FC] text-[#0B4DA2] border-l-4 border-[#0B4DA2]'
                          : 'text-slate-700 hover:bg-[#F4F7FC] hover:text-[#0B4DA2] border-l-4 border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-[#1256B5]' : 'text-slate-400'
                          }`}
                        />
                        <span className="text-[14px] font-bold leading-snug">
                          {item.label[lang]}
                        </span>
                      </span>
                      <span
                        className={`font-mono text-xs px-2 py-0.5 rounded-full shrink-0 ${
                          isActive
                            ? 'bg-[#FFD11A] text-[#0B3E87] font-extrabold'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Official Source Link Card */}
            <div className="bg-gradient-to-br from-[#0B4DA2] to-[#083370] text-white rounded-xl p-5 shadow-sm border border-[#1256B5]/40">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFD11A] mb-1.5">
                {lang === 'sw' ? 'Tovuti Rasmi' : 'Official Portal'}
              </p>
              <h3 className="text-lg font-extrabold leading-snug">
                {lang === 'sw'
                  ? 'Mipango ya Sekta — TCRA'
                  : 'TCRA Sector Plans'}
              </h3>
              <p className="mt-2 text-sm text-white/85 leading-relaxed">
                {lang === 'sw'
                  ? 'Fungua ukurasa rasmi wa machapisho ya Mipango ya Sekta ya Mawasiliano kwenye tovuti ya TCRA.'
                  : 'Open the live Communication Sector Plans archive on the official TCRA portal.'}
              </p>
              <a
                href="https://www.tcra.go.tz/sw/publications/communication-sector-plans"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFD11A] hover:bg-amber-300 text-[#0B3E87] text-sm font-extrabold rounded-lg transition-colors"
              >
                <span>{lang === 'sw' ? 'Fungua Tovuti Rasmi' : 'Open Official Page'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </aside>

          {/* Right Main Content Column */}
          <div className="lg:col-span-9 space-y-6">
            {activeCategory !== 'stats' ? (
              <>
                {/* Search & Sub-Filter Toolbar */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-lg">
                      <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={
                          lang === 'sw'
                            ? 'Tafuta mpango, mwongozo au namba ya kumbukumbu...'
                            : 'Search plan, report, or reference code...'
                        }
                        className="w-full pl-11 pr-4 py-2.5 bg-[#F4F7FC] dark:bg-[#0b192c] border border-slate-300 dark:border-slate-600 rounded-lg text-[15px] text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#1256B5] focus:ring-2 focus:ring-[#1256B5]/20"
                      />
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="font-mono font-bold text-[#0B4DA2] tabular-nums">
                        {filteredDocs.length}{' '}
                        {lang === 'sw' ? 'nyaraka' : 'documents'}
                      </span>
                      {(normalizedQuery || planSubFilter !== 'all') && (
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setPlanSubFilter('all');
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF2FC] text-[#0B4DA2] font-bold hover:bg-blue-100 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{lang === 'sw' ? 'Futa' : 'Reset'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sub-filters specifically for Communication Sector Plans */}
                  {activeCategory === 'plans' && (
                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                      {(
                        [
                          { key: 'all', label: { sw: 'Mipango Yote', en: 'All Plans' } },
                          { key: 'spectrum', label: { sw: 'Masafa ya Redio', en: 'Spectrum & Bands' } },
                          { key: 'numbering', label: { sw: 'Namba & Postikodi', en: 'Numbering & Postcodes' } },
                          { key: 'emergency', label: { sw: 'Mawasiliano ya Dharura', en: 'Emergency (NETP)' } },
                        ] as const
                      ).map((sub) => (
                        <button
                          key={sub.key}
                          type="button"
                          onClick={() => setPlanSubFilter(sub.key)}
                          className={`px-3.5 py-1.5 rounded-lg text-sm font-bold transition-colors cursor-pointer border ${
                            planSubFilter === sub.key
                              ? 'bg-[#0B4DA2] text-white border-[#0B4DA2]'
                              : 'bg-[#F4F7FC] text-slate-700 border-slate-200 hover:border-[#1256B5] hover:text-[#0B4DA2]'
                          }`}
                        >
                          {sub.label[lang]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Documents List / Cards */}
                {filteredDocs.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
                    <FileText className="w-11 h-11 text-slate-300 mx-auto" />
                    <h3 className="text-xl font-bold text-[#0B4DA2]">
                      {lang === 'sw'
                        ? 'Hakuna nyaraka zilizopatikana'
                        : 'No matching documents found'}
                    </h3>
                    <p className="text-slate-600 text-[15px]">
                      {lang === 'sw'
                        ? 'Badili neno la utafutaji au chagua kichujio kingine.'
                        : 'Try adjusting your search keywords or selected filter.'}
                    </p>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                    {/* Table Header on Desktop */}
                    <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3.5 bg-[#0B4DA2] text-white text-sm font-bold">
                      <div className="col-span-7">
                        {lang === 'sw' ? 'Jina la Waraka / Mpango' : 'Document / Plan Title'}
                      </div>
                      <div className="col-span-2 text-center">
                        {lang === 'sw' ? 'Tarehe / Ukubwa' : 'Date / Size'}
                      </div>
                      <div className="col-span-3 text-right">
                        {lang === 'sw' ? 'Vitendo' : 'Actions'}
                      </div>
                    </div>

                    <div className="divide-y divide-slate-200">
                      {filteredDocs.map((doc) => (
                        <div
                          key={doc.id}
                          className="p-5 sm:p-6 hover:bg-[#EAF2FC]/45 transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                        >
                          <div className="md:col-span-7 flex items-start gap-4">
                            <div className="w-11 h-11 rounded-lg bg-[#EAF2FC] text-[#0B4DA2] flex items-center justify-center shrink-0 mt-0.5">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="font-mono text-xs font-bold text-[#1256B5]">
                                  {doc.refCode}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-[#FFD11A]/25 text-[#8A6304] font-mono text-[11px] font-extrabold">
                                  {doc.format}
                                </span>
                              </div>
                              <h3 className="text-[1.08rem] font-extrabold text-[#0B4DA2] leading-snug">
                                {doc.title[lang]}
                              </h3>
                              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                                {doc.summary[lang]}
                              </p>
                            </div>
                          </div>

                          <div className="md:col-span-2 flex md:flex-col items-center md:text-center gap-3 md:gap-1 text-sm text-slate-600 pl-15 md:pl-0">
                            <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-700">
                              <Calendar className="w-3.5 h-3.5 text-[#1256B5]" />
                              {doc.date}
                            </span>
                            <span className="font-mono text-xs text-slate-500">
                              {doc.fileSize}
                            </span>
                          </div>

                          <div className="md:col-span-3 flex flex-wrap md:justify-end gap-2 pl-15 md:pl-0">
                            <button
                              type="button"
                              onClick={() => setPreviewDoc(doc)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 hover:border-[#0B4DA2] text-[#0B4DA2] text-sm font-bold transition-colors cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                              <span>{lang === 'sw' ? 'Tazama' : 'View'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownload(doc)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-sm font-bold transition-colors cursor-pointer"
                            >
                              <Download className="w-4 h-4" />
                              <span>{lang === 'sw' ? 'Pakua' : 'Download'}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Statistics View (Preserves Interactive Q3 2026 KPIs, Market Share & Quarterly Reports) */
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SECTOR_STATS.map((stat) => {
                    const isSelected = stat.id === activeMetric.id;
                    return (
                      <button
                        key={stat.id}
                        type="button"
                        onClick={() => setSelectedMetricId(stat.id)}
                        className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#0B4DA2] border-[#0B4DA2] text-white shadow-md'
                            : 'bg-white border-slate-200 text-slate-900 hover:border-[#1256B5]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span
                              className={`text-sm font-semibold ${
                                isSelected ? 'text-[#FFD11A]' : 'text-slate-600'
                              }`}
                            >
                              {stat.label[lang]}
                            </span>
                            <TrendingUp
                              className={`w-5 h-5 shrink-0 ${
                                isSelected ? 'text-[#FFD11A]' : 'text-[#00A35A]'
                              }`}
                            />
                          </div>
                          <div className="font-mono tabular-nums text-3xl font-extrabold tracking-tight">
                            {stat.value}
                          </div>
                        </div>
                        <div
                          className={`mt-3 pt-2.5 border-t text-xs flex flex-wrap justify-between gap-2 ${
                            isSelected ? 'border-white/20 text-white/90' : 'border-slate-100 text-slate-600'
                          }`}
                        >
                          <span className="font-mono font-bold">{stat.change[lang]}</span>
                          <span>{stat.context[lang]}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Bar Chart */}
                {activeMetric && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-100">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0B4DA2]">
                        {activeMetric.label[lang]}
                      </h3>
                      <p className="text-sm text-slate-600 mt-0.5">
                        {lang === 'sw'
                          ? 'Mwenendo wa robo nne zilizopita (Q4 2025 – Q3 2026)'
                          : 'Last four quarters trend (Q4 2025 – Q3 2026)'}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-bold font-mono text-[#00A35A]">
                      <ArrowUpRight className="w-4 h-4" />
                      {activeMetric.change[lang]}
                    </span>
                  </div>

                  <div className="pt-8 pb-2 grid grid-cols-4 gap-4 sm:gap-8 items-end h-52">
                    {activeMetric.quarterlyData.map((point, idx) => {
                      const heightPercent = Math.max(
                        30,
                        Math.round((point.value / maxValue) * 100)
                      );
                      const isLatest = idx === activeMetric.quarterlyData.length - 1;
                      return (
                        <div
                          key={point.quarter}
                          className="flex flex-col items-center h-full justify-end"
                        >
                          <span
                            className={`font-mono tabular-nums text-xs sm:text-sm font-bold mb-2 ${
                              isLatest ? 'text-[#0B4DA2]' : 'text-slate-600'
                            }`}
                          >
                            {point.display}
                          </span>
                          <div className="w-full max-w-[110px] h-full flex items-end bg-slate-100 rounded-t-md overflow-hidden">
                            <div
                              className={`w-full rounded-t-md transition-all duration-500 ${
                                isLatest
                                  ? 'bg-gradient-to-t from-[#0B4DA2] to-[#1256B5]'
                                  : 'bg-[#1256B5]/40'
                              }`}
                              style={{ height: `${heightPercent}%` }}
                            />
                          </div>
                          <span
                            className={`mt-2.5 text-xs sm:text-sm font-mono ${
                              isLatest ? 'font-bold text-[#0B4DA2]' : 'text-slate-600'
                            }`}
                          >
                            {point.quarter}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                )}

                {/* Market Share Table */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-xs">
                  <div className="px-6 py-4 border-b border-slate-200">
                    <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                      {lang === 'sw'
                        ? 'Hisa za Soko za Kampuni za Simu (Q3 2026)'
                        : 'Mobile Operator Market Share (Q3 2026)'}
                    </h3>
                  </div>
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#0B4DA2] text-white text-sm">
                      <tr>
                        <th className="py-3.5 px-5 font-semibold">
                          {lang === 'sw' ? 'Mtoa Huduma' : 'Operator'}
                        </th>
                        <th className="py-3.5 px-5 font-semibold">
                          {lang === 'sw' ? 'Teknolojia' : 'Technology'}
                        </th>
                        <th className="py-3.5 px-5 font-semibold text-right">
                          {lang === 'sw' ? 'Laini' : 'Subscriptions'}
                        </th>
                        <th className="py-3.5 px-5 font-semibold w-52">
                          {lang === 'sw' ? 'Hisa' : 'Share'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-[15px]">
                      {MARKET_SHARE_DATA.map((row) => (
                        <tr key={row.operator} className="hover:bg-[#EAF2FC]/50">
                          <td className="py-3.5 px-5 font-bold text-[#0B4DA2]">
                            {row.operator}
                          </td>
                          <td className="py-3.5 px-5 font-mono text-xs text-slate-600">
                            {row.technology}
                          </td>
                          <td className="py-3.5 px-5 font-mono text-right font-semibold">
                            {row.subscriptions}
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-2.5">
                              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#1256B5] rounded-full"
                                  style={{ width: `${row.sharePercent * 2.5}%` }}
                                />
                              </div>
                              <span className="font-mono text-xs font-bold text-[#0B4DA2] w-11 text-right">
                                {row.sharePercent}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Quarterly Reports Archive */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {QUARTERLY_REPORTS.map((rep) => (
                    <div
                      key={rep.id}
                      className="p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between gap-4 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-mono font-bold text-[#1256B5]">
                            {rep.quarter}
                          </span>
                          <span className="font-mono text-slate-500">
                            {rep.fileSize}
                          </span>
                        </div>
                        <h4 className="text-lg font-extrabold text-[#0B4DA2]">
                          {rep.title[lang]}
                        </h4>
                        <p className="mt-1.5 text-sm text-slate-600">
                          {rep.highlights[lang]}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                        <span className="text-xs text-slate-500">{rep.date}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewDoc({
                                id: rep.id,
                                category: 'stats',
                                refCode: `TCRA/STAT/${rep.quarter.replace(/\s+/g, '-')}`,
                                year: rep.quarter.match(/20\d{2}/)?.[0] ?? '2026',
                                date: rep.date,
                                title: rep.title,
                                summary: rep.highlights,
                                fileSize: rep.fileSize.replace(/\s*PDF/i, ''),
                                format: 'PDF',
                                officialUrl: 'https://www.tcra.go.tz/sw/publications',
                                pdfMediaId: rep.pdfMediaId,
                                pdfFileName: rep.pdfFileName,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-300 hover:border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold rounded-lg cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{lang === 'sw' ? 'Tazama' : 'View'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDownload({
                                id: rep.id,
                                category: 'stats',
                                refCode: `TCRA/STAT/${rep.quarter.replace(/\s+/g, '-')}`,
                                year: rep.quarter.match(/20\d{2}/)?.[0] ?? '2026',
                                date: rep.date,
                                title: rep.title,
                                summary: rep.highlights,
                                fileSize: rep.fileSize.replace(/\s*PDF/i, ''),
                                format: 'PDF',
                                officialUrl: 'https://www.tcra.go.tz/sw/publications',
                                pdfMediaId: rep.pdfMediaId,
                                pdfFileName: rep.pdfFileName,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-xs font-bold rounded-lg cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{lang === 'sw' ? 'Pakua' : 'Download'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full PDF-Reader Document Viewer */}
      {previewDoc && (
        <DocumentViewerModal
          doc={previewDoc}
          lang={lang}
          onClose={() => setPreviewDoc(null)}
          onNotify={onNotify}
        />
      )}
    </div>
  );
}
