import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Megaphone,
  Newspaper,
  Phone,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  Language,
  NewsItem,
  NoticeItem,
  UI_COPY,
} from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { PageBanner } from '../components/PageBanner';
import { MediaImage } from '../components/MediaImage';
import { useCms } from '../context/CmsContext';

interface NewsPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onSelectNews: (article: NewsItem) => void;
  onSelectNotice: (notice: NoticeItem) => void;
}

type NewsTabKey =
  | 'all'
  | 'news'
  | 'press'
  | 'events'
  | 'notices'
  | 'licenses'
  | 'tenders';

function extractYear(dateStr: string, explicitYear?: string): string {
  if (explicitYear) return explicitYear;
  const match = dateStr.match(/\b(20\d{2})\b/);
  return match ? match[1] : '2026';
}

function getKind(item: NewsItem): 'news' | 'press' | 'event' {
  return item.kind ?? 'news';
}

function getNoticeTypeLabel(type: NoticeItem['type'], lang: Language): string {
  if (type === 'licenses') return lang === 'sw' ? 'Maombi ya Leseni' : 'License Notice';
  if (type === 'tenders') return lang === 'sw' ? 'Zabuni' : 'Tender';
  return lang === 'sw' ? 'Taarifa kwa Umma' : 'Public Notice';
}

export function NewsPage({
  lang,
  onNavigate,
  onSelectNews,
  onSelectNotice,
}: NewsPageProps) {
  const { content } = useCms();
  const { site } = content;
  const NEWS_ITEMS = useMemo(
    () => content.news.filter((n) => n.published !== false),
    [content.news]
  );
  const PUBLIC_NOTICES = useMemo(
    () => content.notices.filter((n) => n.published !== false),
    [content.notices]
  );

  const [activeTab, setActiveTab] = useState<NewsTabKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [showAllStories, setShowAllStories] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const availableYears = useMemo(() => {
    const years = new Set<string>();
    NEWS_ITEMS.forEach((n) => years.add(extractYear(n.date, n.year)));
    PUBLIC_NOTICES.forEach((p) => years.add(extractYear(p.date)));
    return Array.from(years).sort((a, b) => Number(b) - Number(a));
  }, [NEWS_ITEMS, PUBLIC_NOTICES]);

  const counts = useMemo(() => {
    const newsCount = NEWS_ITEMS.filter((i) => getKind(i) === 'news').length;
    const pressCount = NEWS_ITEMS.filter((i) => getKind(i) === 'press').length;
    const eventCount = NEWS_ITEMS.filter((i) => getKind(i) === 'event').length;
    const noticesCount = PUBLIC_NOTICES.filter((n) => n.type === 'notices').length;
    const licensesCount = PUBLIC_NOTICES.filter((n) => n.type === 'licenses').length;
    const tendersCount = PUBLIC_NOTICES.filter((n) => n.type === 'tenders').length;
    return {
      all: NEWS_ITEMS.length + PUBLIC_NOTICES.length,
      news: newsCount,
      press: pressCount,
      events: eventCount,
      notices: noticesCount,
      licenses: licensesCount,
      tenders: tendersCount,
    };
  }, [NEWS_ITEMS, PUBLIC_NOTICES]);

  const tabItems: { key: NewsTabKey; label: { sw: string; en: string }; count: number }[] = [
    { key: 'all', label: { sw: 'Zote', en: 'All' }, count: counts.all },
    { key: 'news', label: { sw: 'Habari', en: 'News' }, count: counts.news },
    {
      key: 'press',
      label: { sw: 'Taarifa kwa Vyombo vya Habari', en: 'Press Releases' },
      count: counts.press,
    },
    { key: 'events', label: { sw: 'Matukio', en: 'Events' }, count: counts.events },
    { key: 'notices', label: UI_COPY.publicNoticesTab, count: counts.notices },
    { key: 'licenses', label: UI_COPY.licensesTab, count: counts.licenses },
    { key: 'tenders', label: UI_COPY.tendersTab, count: counts.tenders },
  ];

  const isArticleTab =
    activeTab === 'all' ||
    activeTab === 'news' ||
    activeTab === 'press' ||
    activeTab === 'events';
  const isNoticeTab =
    activeTab === 'all' ||
    activeTab === 'notices' ||
    activeTab === 'licenses' ||
    activeTab === 'tenders';

  const filteredArticles = useMemo(() => {
    if (!isArticleTab) return [];
    return NEWS_ITEMS.filter((item) => {
      const itemKind = getKind(item);
      if (activeTab === 'news' && itemKind !== 'news') return false;
      if (activeTab === 'press' && itemKind !== 'press') return false;
      if (activeTab === 'events' && itemKind !== 'event') return false;

      if (selectedYear !== 'all' && extractYear(item.date, item.year) !== selectedYear) {
        return false;
      }

      if (!normalizedQuery) return true;
      return (
        item.title[lang].toLowerCase().includes(normalizedQuery) ||
        item.excerpt[lang].toLowerCase().includes(normalizedQuery) ||
        item.category[lang].toLowerCase().includes(normalizedQuery) ||
        item.author[lang].toLowerCase().includes(normalizedQuery)
      );
    });
  }, [NEWS_ITEMS, activeTab, isArticleTab, lang, normalizedQuery, selectedYear]);

  const filteredNotices = useMemo(() => {
    if (!isNoticeTab) return [];
    return PUBLIC_NOTICES.filter((n) => {
      if (activeTab !== 'all' && n.type !== activeTab) return false;
      if (selectedYear !== 'all' && extractYear(n.date) !== selectedYear) return false;
      if (!normalizedQuery) return true;
      return (
        n.title[lang].toLowerCase().includes(normalizedQuery) ||
        n.summary[lang].toLowerCase().includes(normalizedQuery) ||
        n.refNumber.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [PUBLIC_NOTICES, activeTab, isNoticeTab, lang, normalizedQuery, selectedYear]);

  const hasActiveFilters =
    normalizedQuery.length > 0 || selectedYear !== 'all' || activeTab !== 'all';

  const featuredArticle =
    !normalizedQuery &&
    selectedYear === 'all' &&
    (activeTab === 'all' || activeTab === 'news') &&
    filteredArticles.length > 0
      ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0]
      : null;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

  const visibleGridArticles =
    showAllStories || normalizedQuery || activeTab !== 'all'
      ? gridArticles
      : gridArticles.slice(0, 4);

  const totalMatches = filteredArticles.length + filteredNotices.length;

  const resetFilters = () => {
    setActiveTab('all');
    setSearchQuery('');
    setSelectedYear('all');
    setShowAllStories(false);
  };

  return (
    <div className="bg-[#F4F7FC] min-h-screen">
      {/* Official TCRA Page Banner */}
      <PageBanner
        lang={lang}
        eyebrow={UI_COPY.newsEyebrow[lang]}
        title={lang === 'sw' ? 'Kituo cha Habari' : 'News Centre'}
        subtitle={
          lang === 'sw'
            ? 'Pata habari za hivi karibuni, taarifa kwa vyombo vya habari, matukio ya Mamlaka, taarifa kwa umma, maombi ya leseni chini ya CLF na zabuni rasmi za TCRA.'
            : 'Access the latest TCRA news, press releases, official events, public notices, CLF license consultations, and procurement tenders.'
        }
        breadcrumbLabel={lang === 'sw' ? 'Kituo cha Habari' : 'News Centre'}
        onNavigate={onNavigate}
      />

      {/* Category Navigation & Search Filter Bar (tcra.go.tz/sw/news layout) */}
      <section className="bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-8 py-5 space-y-5">
          {/* Category Tabs Row */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label={lang === 'sw' ? 'Kategoria za habari' : 'News categories'}
          >
            {tabItems.map((tab) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setShowAllStories(false);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-[15px] font-bold rounded-lg whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0B4DA2] text-white border-[#0B4DA2] shadow-xs'
                      : 'bg-[#F4F7FC] text-slate-700 border-slate-200 hover:border-[#1256B5] hover:text-[#0B4DA2]'
                  }`}
                >
                  <span>{tab.label[lang]}</span>
                  <span
                    className={`font-mono text-xs px-2 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-[#FFD11A] text-[#0B3E87] font-extrabold'
                        : 'bg-white text-slate-600 border border-slate-200'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input + Year Filter + Active Count */}
          <div className="flex flex-col md:flex-row md:items-center gap-3.5 justify-between pt-1">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'sw'
                    ? 'Tafuta habari, tukio, taarifa au namba ya kumbukumbu...'
                    : 'Search news, events, press releases, or reference...'
                }
                className="w-full pl-12 pr-4 py-3 bg-[#F4F7FC] dark:bg-[#0b192c] border border-slate-300 dark:border-slate-600 rounded-lg text-[15px] text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#1256B5] focus:ring-2 focus:ring-[#1256B5]/20 transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2">
                <label
                  htmlFor="news-year-filter"
                  className="text-sm font-semibold text-slate-600 whitespace-nowrap"
                >
                  {lang === 'sw' ? 'Mwaka:' : 'Year:'}
                </label>
                <select
                  id="news-year-filter"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="px-3.5 py-2.5 bg-[#F4F7FC] dark:bg-[#0b192c] border border-slate-300 dark:border-slate-600 rounded-lg text-[15px] font-semibold text-[#0B4DA2] dark:text-slate-100 focus:outline-none focus:border-[#1256B5] cursor-pointer"
                >
                  <option value="all">{lang === 'sw' ? 'Miaka Yote' : 'All Years'}</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>

              <span className="text-sm text-slate-600 font-medium tabular-nums">
                {lang === 'sw'
                  ? `Matokeo: ${totalMatches}`
                  : `Results: ${totalMatches}`}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-bold text-[#0B4DA2] hover:text-[#1256B5] bg-[#EAF2FC] hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{lang === 'sw' ? 'Futa Vichujio' : 'Clear'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="py-10 lg:py-14">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-8 space-y-12">
          {/* Featured Lead Story Hero Card */}
          {featuredArticle && (
            <button
              type="button"
              onClick={() => onSelectNews(featuredArticle)}
              className="group w-full text-left bg-white border border-slate-200 hover:border-[#1256B5] rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 cursor-pointer"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-slate-900">
                <MediaImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#083370]/85 via-[#083370]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-3 text-white">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FFD11A] text-[#0B3E87] text-xs font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    {lang === 'sw' ? 'Habari Kuu' : 'Featured Story'}
                  </span>
                  <span className="text-sm font-mono font-semibold text-white/95">
                    {featuredArticle.date}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 p-7 lg:p-10 flex flex-col justify-center relative">
                <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-[#0B4DA2] via-[#FFD11A] to-[#00A35A] mb-5" />
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-3">
                  <span className="font-bold text-[#1256B5]">
                    {featuredArticle.category[lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featuredArticle.readTime[lang]}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug text-balance">
                  {featuredArticle.title[lang]}
                </h2>
                <p className="mt-4 text-[16px] text-slate-600 leading-relaxed">
                  {featuredArticle.excerpt[lang]}
                </p>
                <p className="mt-5 text-sm font-medium text-slate-500">
                  {featuredArticle.author[lang]}
                </p>
                <div className="mt-7">
                  <span className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#0B4DA2] group-hover:bg-[#1256B5] text-white text-[15px] font-bold transition-colors">
                    <span>{lang === 'sw' ? 'Soma Habari Kamili' : 'Read Full Story'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </button>
          )}

          {/* Two-Column Split: Main News & Notices Feed (8) + Institutional Sidebar (4) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Primary Feed */}
            <div className="lg:col-span-8 space-y-12">
              {totalMatches === 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
                  <Newspaper className="w-12 h-12 text-slate-300 mx-auto" />
                  <h3 className="text-xl font-bold text-[#0B4DA2]">
                    {lang === 'sw'
                      ? 'Hakuna matokeo yaliyopatikana'
                      : 'No matching items found'}
                  </h3>
                  <p className="text-slate-600 max-w-md mx-auto">
                    {lang === 'sw'
                      ? 'Badili neno la utafutaji, mwaka au chagua kategoria nyingine ili kuona habari na matangazo yote ya TCRA.'
                      : 'Try adjusting your search keywords, year filter, or category tab to view TCRA updates.'}
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-[15px] font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{lang === 'sw' ? 'Onyesha Yote' : 'Show All Updates'}</span>
                  </button>
                </div>
              )}

              {/* News / Press Releases / Events Grid */}
              {isArticleTab && visibleGridArticles.length > 0 && (
                <div>
                  <div className="flex items-end justify-between gap-4 mb-6 pb-3 border-b-2 border-[#0B4DA2]/15">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#1256B5] mb-1">
                        {activeTab === 'press'
                          ? lang === 'sw'
                            ? 'Matamko Rasmi'
                            : 'Official Statements'
                          : activeTab === 'events'
                          ? lang === 'sw'
                            ? 'Kalenda ya Mamlaka'
                            : 'Authority Calendar'
                          : lang === 'sw'
                          ? 'Maktaba ya Habari'
                          : 'News Archive'}
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B4DA2]">
                        {activeTab === 'press'
                          ? lang === 'sw'
                            ? 'Taarifa kwa Vyombo vya Habari'
                            : 'Press Releases'
                          : activeTab === 'events'
                          ? lang === 'sw'
                            ? 'Matukio na Makongamano'
                            : 'Events & Conferences'
                          : lang === 'sw'
                          ? 'Habari za Hivi Karibuni'
                          : 'Latest News & Stories'}
                      </h2>
                    </div>
                    <span className="hidden sm:inline-block text-sm font-mono font-semibold text-slate-500 tabular-nums">
                      {gridArticles.length} {lang === 'sw' ? 'makala' : 'articles'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {visibleGridArticles.map((article) => {
                      const kind = getKind(article);
                      return (
                        <button
                          key={article.id}
                          type="button"
                          onClick={() => onSelectNews(article)}
                          className="group text-left bg-white border border-slate-200 hover:border-[#1256B5] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                            <MediaImage
                              src={article.image}
                              alt={article.imageAlt[lang]}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                            />
                            <span
                              className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-extrabold uppercase tracking-wide ${
                                kind === 'press'
                                  ? 'bg-[#FFD11A] text-[#0B3E87]'
                                  : kind === 'event'
                                  ? 'bg-[#00A35A] text-white'
                                  : 'bg-[#0B4DA2] text-white'
                              }`}
                            >
                              {article.category[lang]}
                            </span>
                          </div>

                          <div className="p-6 flex flex-col flex-1">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 mb-2.5">
                              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                <Calendar className="w-3.5 h-3.5 text-[#1256B5]" />
                                {article.date}
                              </span>
                              <span>·</span>
                              <span>{article.readTime[lang]}</span>
                            </div>

                            <h3 className="text-[1.2rem] font-extrabold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug">
                              {article.title[lang]}
                            </h3>

                            <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed flex-1">
                              {article.excerpt[lang]}
                            </p>

                            {article.location && (
                              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A35A]">
                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                <span>{article.location[lang]}</span>
                              </p>
                            )}

                            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                              <span className="text-xs text-slate-500 truncate">
                                {article.author[lang]}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1256B5] shrink-0">
                                <span>{UI_COPY.learnMore[lang]}</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {!showAllStories &&
                    !normalizedQuery &&
                    activeTab === 'all' &&
                    gridArticles.length > 4 && (
                      <div className="mt-7 text-center">
                        <button
                          type="button"
                          onClick={() => setShowAllStories(true)}
                          className="inline-flex items-center gap-2 px-7 py-3 bg-white border-2 border-[#0B4DA2] text-[#0B4DA2] hover:bg-[#0B4DA2] hover:text-white text-[15px] font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          <span>
                            {lang === 'sw'
                              ? `Pakia Habari Zaidi (${gridArticles.length - 4})`
                              : `Load More Stories (${gridArticles.length - 4})`}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                </div>
              )}

              {/* Official Public Notices, License Applications & Tenders Board */}
              {isNoticeTab && filteredNotices.length > 0 && (
                <div>
                  <div className="flex items-end justify-between gap-4 mb-6 pb-3 border-b-2 border-[#0B4DA2]/15">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#1256B5] mb-1">
                        {lang === 'sw' ? 'Matangazo Rasmi' : 'Regulatory Filings'}
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B4DA2]">
                        {activeTab === 'notices'
                          ? UI_COPY.publicNoticesTab[lang]
                          : activeTab === 'licenses'
                          ? UI_COPY.licensesTab[lang]
                          : activeTab === 'tenders'
                          ? UI_COPY.tendersTab[lang]
                          : lang === 'sw'
                          ? 'Taarifa kwa Umma, Leseni na Zabuni'
                          : 'Public Notices, Licenses & Tenders'}
                      </h2>
                    </div>
                    <span className="hidden sm:inline-block text-sm font-mono font-semibold text-slate-500 tabular-nums">
                      {filteredNotices.length} {lang === 'sw' ? 'nyaraka' : 'documents'}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {filteredNotices.map((notice) => (
                      <button
                        key={notice.id}
                        type="button"
                        onClick={() => onSelectNotice(notice)}
                        className="group w-full text-left p-6 bg-white border border-slate-200 hover:border-[#1256B5] rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col gap-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded font-extrabold uppercase tracking-wide ${
                                notice.type === 'tenders'
                                  ? 'bg-[#FFD11A]/25 text-[#8A6304]'
                                  : notice.type === 'licenses'
                                  ? 'bg-[#00A35A]/15 text-[#00874A]'
                                  : 'bg-[#EAF2FC] text-[#0B4DA2]'
                              }`}
                            >
                              {getNoticeTypeLabel(notice.type, lang)}
                            </span>
                            <span className="font-mono font-bold text-[#1256B5]">
                              {notice.refNumber}
                            </span>
                          </div>
                          <span className="font-mono text-slate-500">{notice.fileSize}</span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug">
                          {notice.title[lang]}
                        </h3>

                        <p className="text-[15px] text-slate-600 leading-relaxed">
                          {notice.summary[lang]}
                        </p>

                        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-sm">
                          <div className="flex flex-wrap items-center gap-4 text-slate-600">
                            <span className="inline-flex items-center gap-1.5 font-mono">
                              <Calendar className="w-4 h-4 text-[#1256B5]" />
                              {notice.date}
                            </span>
                            {notice.deadline && (
                              <span className="inline-flex items-center gap-1.5 font-semibold text-[#8A6304]">
                                <Clock className="w-4 h-4 text-[#F4B400]" />
                                {lang === 'sw' ? 'Mwisho:' : 'Deadline:'}{' '}
                                <span className="font-mono">{notice.deadline}</span>
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#1256B5]">
                            <Download className="w-4 h-4" />
                            <span>{lang === 'sw' ? 'Fungua Taarifa' : 'Open Notice'}</span>
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Institutional Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-40">
              {/* Quick Highlights / Latest Notices */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-200">
                  <Megaphone className="w-5 h-5 text-[#F4B400]" />
                  <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                    {lang === 'sw' ? 'Matangazo Muhimu' : 'Key Announcements'}
                  </h3>
                </div>
                <ul className="space-y-4">
                  {PUBLIC_NOTICES.slice(0, 3).map((notice) => (
                    <li key={notice.id}>
                      <button
                        type="button"
                        onClick={() => onSelectNotice(notice)}
                        className="group w-full text-left cursor-pointer"
                      >
                        <p className="text-xs font-mono text-slate-500 mb-1">
                          {notice.date} · <span className="text-[#1256B5] font-semibold">{notice.refNumber}</span>
                        </p>
                        <p className="text-[15px] font-bold text-[#0B4DA2] group-hover:text-[#1256B5] leading-snug transition-colors">
                          {notice.title[lang]}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('notices');
                    window.scrollTo({ top: 240, behavior: 'smooth' });
                  }}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EAF2FC] hover:bg-[#0B4DA2] text-[#0B4DA2] hover:text-white text-sm font-bold rounded-lg transition-colors cursor-pointer"
                >
                  <span>{lang === 'sw' ? 'Taarifa Zote kwa Umma' : 'All Public Notices'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Publications & Resources Quick Links */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-200">
                  <FileText className="w-5 h-5 text-[#1256B5]" />
                  <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                    {lang === 'sw' ? 'Maktaba na Nyaraka' : 'Library & Publications'}
                  </h3>
                </div>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('laws')}
                    className="w-full flex items-center justify-between gap-3 p-3.5 rounded-lg bg-[#F4F7FC] hover:bg-[#EAF2FC] border border-slate-200 hover:border-[#1256B5] text-left transition-all cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-[#0B4DA2] shrink-0" />
                      <span className="text-[15px] font-bold text-[#0B4DA2]">
                        {lang === 'sw' ? 'Sheria na Miongozo' : 'Laws & Guidelines'}
                      </span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#1256B5] shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('research')}
                    className="w-full flex items-center justify-between gap-3 p-3.5 rounded-lg bg-[#F4F7FC] hover:bg-[#EAF2FC] border border-slate-200 hover:border-[#1256B5] text-left transition-all cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-3">
                      <BarChart3 className="w-5 h-5 text-[#00A35A] shrink-0" />
                      <span className="text-[15px] font-bold text-[#0B4DA2]">
                        {lang === 'sw' ? 'Machapisho na Mipango' : 'Publications & Plans'}
                      </span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#1256B5] shrink-0" />
                  </button>
                </div>
              </div>

              {/* Media Relations & Official Portal Card */}
              <div className="bg-gradient-to-br from-[#0B4DA2] to-[#083370] text-white rounded-xl p-6 shadow-sm border border-[#1256B5]/40">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFD11A] mb-2">
                  {lang === 'sw' ? 'Kitengo cha Mawasiliano' : 'Media & Public Relations'}
                </p>
                <h3 className="text-xl font-extrabold leading-snug">
                  {lang === 'sw'
                    ? 'Dawati la Vyombo vya Habari'
                    : 'Press & Communications Desk'}
                </h3>
                <p className="mt-2.5 text-[15px] text-white/85 leading-relaxed">
                  {lang === 'sw'
                    ? 'Kwa maswali ya waandishi wa habari, mahojiano au taarifa rasmi za Mamlaka, wasiliana nasi moja kwa moja.'
                    : 'For press inquiries, interview requests, or official statements, contact TCRA Corporate Communications.'}
                </p>
                <div className="mt-5 space-y-2.5 text-sm">
                  <a
                    href={`tel:${site.hotline.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 font-mono font-semibold hover:text-[#FFD11A] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FFD11A] shrink-0" />
                    <span>{site.hotline}</span>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2.5 font-medium hover:text-[#FFD11A] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#FFD11A] shrink-0" />
                    <span>{site.email}</span>
                  </a>
                </div>
                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFD11A] hover:bg-amber-300 text-[#0B3E87] text-[15px] font-extrabold rounded-lg transition-colors cursor-pointer"
                  >
                    <span>{lang === 'sw' ? 'Wasiliana Nasi' : 'Contact Us'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="https://www.tcra.go.tz/sw/news"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-bold rounded-lg transition-colors border border-white/20"
                  >
                    <span>{lang === 'sw' ? 'Tembelea tcra.go.tz/sw/news' : 'Visit tcra.go.tz/sw/news'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
