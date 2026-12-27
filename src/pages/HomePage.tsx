import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Newspaper,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  Language,
  NewsItem,
  ServiceCardItem,
  UI_COPY,
} from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { HeroSlider } from '../components/HeroSlider';
import { FeaturedServicesMarquee } from '../components/FeaturedServicesMarquee';
import { IsoBadge } from '../components/Emblem';
import { MediaImage } from '../components/MediaImage';
import { useCms } from '../context/CmsContext';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (service: ServiceCardItem) => void;
  onSelectNews: (article: NewsItem) => void;
  onOpenTool: (tool: 'imei' | 'license' | 'report') => void;
}

export function HomePage({
  lang,
  onNavigate,
  onSelectService,
  onSelectNews,
  onOpenTool,
}: HomePageProps) {
  const { content } = useCms();
  const { site } = content;
  const publishedServices = content.services.filter((s) => s.published !== false);
  const latestNews = content.news.filter((n) => n.published !== false).slice(0, 3);
  const statCards = site.homeStatCards.slice(0, 3);

  const handleHeroAction = (
    action: 'scroll' | 'tool' | 'service' | 'contact',
    target: string
  ) => {
    if (action === 'tool') onOpenTool(target as 'imei' | 'license' | 'report');
    else if (action === 'service') {
      const found = publishedServices.find((s) => s.id === target);
      if (found) onSelectService(found);
      else onNavigate('licensing');
    } else if (action === 'contact') onNavigate('contact');
    else if (target === 'takwimu') onNavigate('research');
    else if (target === 'huduma') onNavigate('licensing');
    else if (target === 'habari') onNavigate('news');
    else onNavigate('about');
  };

  return (
    <div>
      {/* Hero Carousel + 4 Quick Access Cards */}
      <HeroSlider lang={lang} onAction={handleHeroAction} />

      {/* Section 1: Achievements in Statistics — matching reference screenshot */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F1F6FE] via-white to-[#FFFBEF] dark:from-[#0b192c] dark:via-[#0e2038] dark:to-[#0b192c] py-16 lg:py-20 border-b border-slate-200/80 dark:border-slate-700/60">
        {/* Subtle architectural grid texture matching screenshot backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-10 bg-[linear-gradient(to_right,rgba(11,77,162,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,77,162,0.06)_1px,transparent_1px)] bg-[size:42px_42px]"
        />
        <div className="relative max-w-[1360px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Badge, Two-tone Heading, Subtitle, Button */}
          <div className="lg:col-span-4 space-y-5">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#EAF2FC] dark:bg-[#1256B5]/25 border border-[#C6DCF7] dark:border-[#1B6FE0]/40 text-[#0B4DA2] dark:text-[#8cc2ff] text-xs font-extrabold uppercase tracking-wider">
              {site.statsBadge[lang]}
            </span>

            <h2 className="text-[2.35rem] sm:text-[2.6rem] font-extrabold leading-[1.1] tracking-tight">
              <span className="block text-[#0B4DA2] dark:text-white">
                {site.statsHeadingTop[lang]}
              </span>
              <span className="block text-[#FFD11A]">
                {site.statsHeadingAccent[lang]}
              </span>
            </h2>

            <p className="text-[1.02rem] text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
              {site.statsSubtitle[lang]}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-[15px] font-bold shadow-[0_12px_26px_-8px_rgba(11,77,162,0.55)] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>{site.statsCtaLabel[lang]}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: 3 Elevated Stat Cards matching screenshot proportions */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.42fr_1fr_1fr] gap-5 items-stretch">
            {statCards.map((card, idx) => {
              const isPrimary = idx === 0;
              const styleMap = {
                blue: {
                  hoverShadow: 'hover:shadow-[0_22px_50px_-20px_rgba(11,77,162,0.28)]',
                  blobBg: 'bg-[#0B4DA2]/[0.05] dark:bg-white/[0.04]',
                  iconWrap:
                    'bg-gradient-to-br from-[#2377F7] to-[#0B4DA2] shadow-[0_10px_22px_-8px_rgba(11,77,162,0.65)]',
                  Icon: Users,
                },
                gold: {
                  hoverShadow: 'hover:shadow-[0_22px_50px_-20px_rgba(244,180,0,0.3)]',
                  blobBg: 'bg-[#FFD11A]/[0.1] dark:bg-[#FFD11A]/[0.06]',
                  iconWrap:
                    'bg-gradient-to-br from-[#FFD11A] to-[#F59E0B] shadow-[0_10px_22px_-8px_rgba(245,158,11,0.65)]',
                  Icon: ShieldCheck,
                },
                green: {
                  hoverShadow: 'hover:shadow-[0_22px_50px_-20px_rgba(0,163,90,0.3)]',
                  blobBg: 'bg-[#00A35A]/[0.07] dark:bg-[#00A35A]/[0.08]',
                  iconWrap:
                    'bg-gradient-to-br from-[#00A859] to-[#008546] shadow-[0_10px_22px_-8px_rgba(0,163,90,0.6)]',
                  Icon: GraduationCap,
                },
              }[card.color];
              const Icon = styleMap.Icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigate('research')}
                  className={`group relative overflow-hidden text-left bg-white rounded-2xl border border-slate-100 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.22)] ${styleMap.hoverShadow} hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between min-h-[215px] ${
                    isPrimary ? 'p-7 lg:p-8 sm:col-span-2 md:col-span-1' : 'p-7'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-10 -bottom-12 rounded-full ${
                      isPrimary ? 'w-36 h-36' : 'w-32 h-32'
                    } ${styleMap.blobBg}`}
                  />
                  <div
                    className={`relative w-14 h-14 rounded-2xl text-white flex items-center justify-center mb-7 ${styleMap.iconWrap}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="relative">
                    <div className="flex items-baseline gap-1.5 leading-none">
                      <span
                        className={`font-extrabold text-[#0B4DA2] tabular-nums tracking-tight ${
                          isPrimary
                            ? 'text-[3.35rem] lg:text-[3.65rem]'
                            : 'text-[2.3rem] lg:text-[2.5rem]'
                        }`}
                      >
                        {card.value}
                      </span>
                      {card.suffix && (
                        <span className="text-3xl font-extrabold text-[#F4B400] -translate-y-1">
                          {card.suffix}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm font-extrabold uppercase tracking-wider text-slate-500">
                      {card.label[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Animated Featured Services Marquee matching uploaded video */}
      <FeaturedServicesMarquee
        lang={lang}
        onSelectService={onSelectService}
        onNavigate={onNavigate}
      />

      {/* Section 3: About / Leadership Teaser -> links to About Page */}
      <section className="bg-[#0B4DA2] text-white py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-white/20 aspect-[4/3]">
              <MediaImage
                src={site.leadershipImage}
                alt={site.companyName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <IsoBadge label={UI_COPY.isoLabel[lang]} dark />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              {lang === 'sw'
                ? 'Uongozi Mahiri na Ubora wa Huduma kwa Wananchi'
                : 'Trusted Oversight and Public Service Excellence'}
            </h2>
            <p className="text-lg text-white/90 leading-relaxed italic">
              “{site.leadershipQuote[lang]}”
            </p>
            <p className="text-base font-semibold text-[#FFD11A]">
              {site.leadershipName} · {site.leadershipTitle[lang]}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFD11A] hover:bg-amber-300 text-[#0B3E87] text-[15px] font-bold rounded-md transition-colors cursor-pointer"
              >
                <span>{lang === 'sw' ? 'Soma Zaidi Kuhusu EimaTech' : 'More About EimaTech'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('laws')}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/40 hover:bg-white/10 text-white text-[15px] font-semibold rounded-md transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{lang === 'sw' ? 'Sheria na Miongozo' : 'Laws & Guidelines'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Latest 3 News Teaser -> links to full News Centre Page */}
      <section className="bg-[#F4F7FC] py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold text-[#1256B5] mb-2">{UI_COPY.newsEyebrow[lang]}</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B4DA2] tracking-tight">
                {UI_COPY.latestNews[lang]}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-[15px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <Newspaper className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Habari na Matangazo Yote' : 'All News & Notices'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNews.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => onSelectNews(story)}
                className="group text-left bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-md hover:border-[#1256B5]/50 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <MediaImage
                    src={story.image}
                    alt={story.imageAlt[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    <span className="text-[#1256B5] font-bold">{story.category[lang]}</span> ·{' '}
                    <span className="font-mono">{story.date}</span>
                  </p>
                  <h3 className="text-lg font-bold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug">
                    {story.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed flex-1">
                    {story.excerpt[lang]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1256B5]">
                    <span>{UI_COPY.learnMore[lang]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Citizen Quick Verification Strip */}
          <div className="mt-12 p-6 lg:p-8 bg-white border border-slate-200 rounded-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-7 h-7 text-[#00A35A] shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-[#0B4DA2]">
                  {lang === 'sw'
                    ? 'Je, unahitaji msaada wa haraka au kuhakiki kifaa?'
                    : 'Need quick assistance or device verification?'}
                </h3>
                <p className="text-[15px] text-slate-600 mt-1">
                  {lang === 'sw'
                    ? `Piga simu ya bure ${site.hotline} au tumia ukurasa wa Wasiliana Nasi na Zana za Mlaji.`
                    : `Call toll-free ${site.hotline} or visit our Contact & Consumer Verification Tools page.`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 bg-[#00A35A] hover:bg-[#00874A] text-white text-[15px] font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              {lang === 'sw' ? 'Fungua Wasiliana Nasi' : 'Go to Contact & Tools'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
