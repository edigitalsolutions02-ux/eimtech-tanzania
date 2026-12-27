import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Home,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Printer,
  Share2,
  Tag,
} from 'lucide-react';
import {
  Language,
  NewsItem,
  NoticeItem,
  UI_COPY,
} from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { MediaImage } from '../components/MediaImage';
import { useCms } from '../context/CmsContext';

interface NewsDetailPageProps {
  article: NewsItem;
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onSelectNews: (article: NewsItem) => void;
  onSelectNotice: (notice: NoticeItem) => void;
  onNotify: (msg: string) => void;
}

export function NewsDetailPage({
  article,
  lang,
  onNavigate,
  onSelectNews,
  onSelectNotice,
  onNotify,
}: NewsDetailPageProps) {
  const { content } = useCms();
  const { site } = content;
  const NEWS_ITEMS = content.news.filter((n) => n.published !== false);
  const PUBLIC_NOTICES = content.notices.filter((n) => n.published !== false);

  const currentIndex = NEWS_ITEMS.findIndex((i) => i.id === article.id);
  const prevArticle = currentIndex > 0 ? NEWS_ITEMS[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < NEWS_ITEMS.length - 1
      ? NEWS_ITEMS[currentIndex + 1]
      : null;

  const otherArticles = NEWS_ITEMS.filter((i) => i.id !== article.id);
  const sidebarStories = otherArticles.slice(0, 4);
  const relatedStories = otherArticles.slice(0, 3);

  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : article.officialUrl ?? 'https://www.tcra.go.tz/sw/news';
  const shareText = article.title[lang];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    onNotify(
      lang === 'sw'
        ? 'Kiungo cha habari kimenakiliwa.'
        : 'Article link copied to clipboard.'
    );
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      onNotify(
        lang === 'sw'
          ? 'Chapisha kutoka menyu ya kivinjari chako.'
          : 'Use your browser print menu to print this article.'
      );
    }
  };

  const accentBorderMap = {
    blue: 'border-t-[#0B4DA2]',
    green: 'border-t-[#00A35A]',
    gold: 'border-t-[#F4B400]',
  };

  const accentValueMap = {
    blue: 'text-[#0B4DA2]',
    green: 'text-[#00874A]',
    gold: 'text-[#8A6304]',
  };

  return (
    <div className="bg-[#F4F7FC] min-h-screen">
      {/* Authoritative TCRA Article Header Band */}
      <section className="bg-[#0B4DA2] text-white relative overflow-hidden border-b-4 border-[#FFD11A]">
        <div
          className="absolute inset-0 opacity-12 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 20%, #00A3DD 0%, transparent 45%), radial-gradient(circle at 12% 88%, #1EB53A 0%, transparent 40%)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1360px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-white/80 mb-6"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 hover:text-[#FFD11A] transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Mwanzo' : 'Home'}</span>
            </button>
            <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="hover:text-[#FFD11A] transition-colors cursor-pointer"
            >
              {lang === 'sw' ? 'Kituo cha Habari' : 'News Centre'}
            </button>
            <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
            <span className="text-[#FFD11A] font-medium truncate max-w-[260px] sm:max-w-md">
              {article.category[lang]}
            </span>
          </nav>

          {/* Back Link + Category Badge */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/12 hover:bg-white/22 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Rudi Kituo cha Habari' : 'Back to News Centre'}</span>
            </button>
            <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#FFD11A] text-[#0B3E87] text-xs font-extrabold uppercase tracking-wider">
              {article.category[lang]}
            </span>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white tracking-tight max-w-4xl leading-[1.2] text-balance">
            {article.title[lang]}
          </h1>

          {/* Subtitle / Excerpt Lead */}
          <p className="mt-4 text-base sm:text-lg text-white/88 max-w-3xl leading-relaxed">
            {article.excerpt[lang]}
          </p>

          {/* Publication Meta Row */}
          <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-white/90">
            <span className="inline-flex items-center gap-2 font-mono tabular-nums">
              <Calendar className="w-4 h-4 text-[#FFD11A]" />
              <span>
                {lang === 'sw' ? 'Imechapishwa:' : 'Published:'} {article.date}
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#FFD11A]" />
              <span>{article.author[lang]}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FFD11A]" />
              <span>{article.readTime[lang]}</span>
            </span>
            {article.location && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FFD11A]" />
                <span>{article.location[lang]}</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Main Two-Column Reading Area */}
      <section className="py-10 lg:py-14">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Article Content Column */}
          <article className="lg:col-span-8 space-y-8">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              {/* Hero Lead Photograph */}
              <figure>
                <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                  <MediaImage
                    src={article.image}
                    alt={article.imageAlt[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-6 py-3 bg-[#F4F7FC] border-b border-slate-200 text-xs sm:text-sm text-slate-600 italic">
                  {article.imageAlt[lang]}
                </figcaption>
              </figure>

              {/* Share & Utility Bar */}
              <div className="px-6 sm:px-8 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4DA2] mr-1">
                    <Share2 className="w-4 h-4 text-[#1256B5]" />
                    <span>{lang === 'sw' ? 'Shiriki:' : 'Share:'}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF2FC] hover:bg-[#0B4DA2] text-[#0B4DA2] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{lang === 'sw' ? 'Nakili Kiungo' : 'Copy Link'}</span>
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${shareText} — ${shareUrl}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#00A35A]/12 hover:bg-[#00A35A] text-[#00874A] hover:text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#F4F7FC] hover:bg-[#0B4DA2] text-slate-700 hover:text-white border border-slate-200 text-xs sm:text-sm font-bold transition-colors"
                  >
                    X / Twitter
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#F4F7FC] hover:bg-[#1256B5] text-slate-700 hover:text-white border border-slate-200 text-xs sm:text-sm font-bold transition-colors"
                  >
                    Facebook
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:border-[#0B4DA2] text-slate-700 hover:text-[#0B4DA2] text-xs sm:text-sm font-bold transition-colors cursor-pointer print:hidden"
                >
                  <Printer className="w-4 h-4" />
                  <span>{lang === 'sw' ? 'Chapisha' : 'Print'}</span>
                </button>
              </div>

              {/* Article Prose & Highlights */}
              <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                {/* Key Statistical Highlights Strip (e.g. Fixed Broadband article) */}
                {article.highlights && article.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {article.highlights.map((metric, idx) => {
                      const accent = metric.accent ?? 'blue';
                      return (
                        <div
                          key={idx}
                          className={`p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 border-t-4 ${accentBorderMap[accent]}`}
                        >
                          <p
                            className={`font-mono tabular-nums text-2xl font-extrabold leading-tight ${accentValueMap[accent]}`}
                          >
                            {metric.value}
                          </p>
                          <p className="mt-1.5 text-xs font-semibold text-slate-600 leading-snug">
                            {metric.label[lang]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Main Article Body Paragraphs */}
                <div className="space-y-5 text-[18px] leading-[1.85] text-slate-800">
                  {article.body[lang].map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'text-[19px] sm:text-[20px] font-medium text-[#0B4DA2]/95 leading-[1.75]'
                          : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Official Pull Quote */}
                {article.quote && (
                  <blockquote className="p-6 rounded-xl bg-[#EAF2FC]/80 border-l-4 border-[#0B4DA2]">
                    <p className="text-[18px] italic text-[#0B4DA2] leading-relaxed font-medium">
                      “{article.quote[lang]}”
                    </p>
                    <footer className="mt-3 text-sm font-bold text-[#1256B5]">
                      — {article.author[lang]}
                    </footer>
                  </blockquote>
                )}

                {/* Tags / Topics */}
                {article.tags && article.tags[lang].length > 0 && (
                  <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 mr-1">
                      <Tag className="w-4 h-4 text-[#1256B5]" />
                      {lang === 'sw' ? 'Mada:' : 'Topics:'}
                    </span>
                    {article.tags[lang].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => onNavigate('news')}
                        className="px-3 py-1 rounded-md bg-[#F4F7FC] hover:bg-[#EAF2FC] border border-slate-200 hover:border-[#1256B5] text-sm font-semibold text-[#0B4DA2] transition-colors cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                )}

                {/* Source & Official Link Footer */}
                <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-sm text-slate-600 space-y-1">
                    <p>
                      <strong className="text-[#0B4DA2]">
                        {lang === 'sw' ? 'Chanzo:' : 'Source:'}
                      </strong>{' '}
                      {UI_COPY.authorityName[lang]} ({article.author[lang]})
                    </p>
                    <p className="font-mono text-xs text-slate-500">
                      {lang === 'sw' ? 'Tarehe ya Kuchapishwa:' : 'Date Published:'}{' '}
                      {article.date}
                    </p>
                  </div>

                  {article.officialUrl && (
                    <a
                      href={article.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EAF2FC] hover:bg-[#0B4DA2] text-[#0B4DA2] hover:text-white text-sm font-bold transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <span>{lang === 'sw' ? 'Soma Kwenye Tovuti Rasmi' : 'View Official Page'}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Previous / Next Article Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 print:hidden">
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => onSelectNews(prevArticle)}
                  className="group text-left p-5 bg-white border border-slate-200 hover:border-[#1256B5] rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1256B5] mb-2">
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                    {lang === 'sw' ? 'Habari Iliyotangulia' : 'Previous Story'}
                  </span>
                  <p className="text-[15px] font-bold text-[#0B4DA2] group-hover:text-[#1256B5] leading-snug line-clamp-2">
                    {prevArticle.title[lang]}
                  </p>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextArticle && (
                <button
                  type="button"
                  onClick={() => onSelectNews(nextArticle)}
                  className="group text-right p-5 bg-white border border-slate-200 hover:border-[#1256B5] rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer sm:ml-auto w-full"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1256B5] mb-2">
                    {lang === 'sw' ? 'Habari Inayofuata' : 'Next Story'}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <p className="text-[15px] font-bold text-[#0B4DA2] group-hover:text-[#1256B5] leading-snug line-clamp-2">
                    {nextArticle.title[lang]}
                  </p>
                </button>
              )}
            </div>
          </article>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-40 print:hidden">
            {/* Latest Stories Feed */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-200">
                <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Habari za Hivi Karibuni' : 'Latest News'}
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('news')}
                  className="text-xs font-bold text-[#1256B5] hover:underline cursor-pointer"
                >
                  {lang === 'sw' ? 'Zote' : 'View All'}
                </button>
              </div>
              <ul className="space-y-4">
                {sidebarStories.map((story) => (
                  <li key={story.id}>
                    <button
                      type="button"
                      onClick={() => onSelectNews(story)}
                      className="group w-full flex items-start gap-3.5 text-left cursor-pointer"
                    >
                      <div className="w-20 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                        <MediaImage
                          src={story.image}
                          alt={story.imageAlt[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-[#1256B5] mb-1">
                          {story.category[lang]} ·{' '}
                          <span className="font-mono font-medium text-slate-500">
                            {story.date}
                          </span>
                        </p>
                        <p className="text-sm font-bold text-[#0B4DA2] group-hover:text-[#1256B5] leading-snug line-clamp-2 transition-colors">
                          {story.title[lang]}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Public Notices */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-slate-200">
                <Megaphone className="w-5 h-5 text-[#F4B400]" />
                <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Matangazo Muhimu' : 'Key Notices'}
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
                        {notice.date} ·{' '}
                        <span className="text-[#1256B5] font-semibold">
                          {notice.refNumber}
                        </span>
                      </p>
                      <p className="text-[15px] font-bold text-[#0B4DA2] group-hover:text-[#1256B5] leading-snug transition-colors">
                        {notice.title[lang]}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Press Desk Card */}
            <div className="bg-gradient-to-br from-[#0B4DA2] to-[#083370] text-white rounded-xl p-6 shadow-sm border border-[#1256B5]/40">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFD11A] mb-2">
                {lang === 'sw' ? 'Kitengo cha Mawasiliano' : 'Corporate Communications'}
              </p>
              <h3 className="text-xl font-extrabold leading-snug">
                {lang === 'sw' ? 'Dawati la Vyombo vya Habari' : 'Press & Media Desk'}
              </h3>
              <p className="mt-2.5 text-sm text-white/85 leading-relaxed">
                {lang === 'sw'
                  ? 'Kwa maswali kuhusu taarifa hii au mahojiano rasmi na Mamlaka, wasiliana nasi.'
                  : 'For inquiries regarding this release or official interviews, reach our desk.'}
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <a
                  href={`tel:${site.hotline.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 font-mono font-semibold hover:text-[#FFD11A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FFD11A]" />
                  <span>{site.hotline}</span>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 font-medium hover:text-[#FFD11A] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#FFD11A]" />
                  <span>{site.email}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFD11A] hover:bg-amber-300 text-[#0B3E87] text-sm font-extrabold rounded-lg transition-colors cursor-pointer"
              >
                <span>{lang === 'sw' ? 'Wasiliana Nasi' : 'Contact Us'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Related News Band */}
      <section className="bg-white border-t border-slate-200 py-14 print:hidden">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#1256B5] mb-1">
                {lang === 'sw' ? 'Endelea Kusoma' : 'Keep Reading'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B4DA2]">
                {lang === 'sw' ? 'Habari Zinazohusiana' : 'Related Stories'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-sm font-bold rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>{lang === 'sw' ? 'Habari Zote' : 'All News'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedStories.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => onSelectNews(story)}
                className="group text-left bg-[#F4F7FC] hover:bg-white border border-slate-200 hover:border-[#1256B5] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                  <MediaImage
                    src={story.image}
                    alt={story.imageAlt[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    <span className="font-bold text-[#1256B5]">{story.category[lang]}</span> ·{' '}
                    <span className="font-mono">{story.date}</span>
                  </p>
                  <h3 className="text-lg font-extrabold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug">
                    {story.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
                    {story.excerpt[lang]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1256B5]">
                    <span>{UI_COPY.learnMore[lang]}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
