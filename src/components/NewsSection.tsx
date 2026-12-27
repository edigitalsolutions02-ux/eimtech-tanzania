import { useState } from 'react';
import { ArrowRight, FileText, Calendar, Download } from 'lucide-react';
import {
  Language,
  NEWS_ITEMS,
  NewsItem,
  NoticeItem,
  PUBLIC_NOTICES,
  UI_COPY,
} from '../data/tcraData';

interface NewsSectionProps {
  lang: Language;
  onSelectNews: (article: NewsItem) => void;
  onSelectNotice: (notice: NoticeItem) => void;
}

export function NewsSection({ lang, onSelectNews, onSelectNotice }: NewsSectionProps) {
  const [noticeTab, setNoticeTab] = useState<'notices' | 'licenses' | 'tenders'>('notices');

  const leadStory = NEWS_ITEMS[0];
  const secondaryStories = NEWS_ITEMS.slice(1);
  const filteredNotices = PUBLIC_NOTICES.filter((n) => n.type === noticeTab);

  return (
    <section id="habari" className="bg-[#F4F7FC] py-16 lg:py-24 border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#1256B5] mb-1.5">
            {UI_COPY.newsEyebrow[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B4DA2] tracking-tight text-balance">
            {UI_COPY.newsTitle[lang]}
          </h2>
        </div>

        {/* Asymmetric 2-Column Editorial Grid: News Left / Tabbed Public Notices Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: News Centre */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold text-[#0B4DA2] pb-3 border-b border-slate-200">
              {UI_COPY.latestNews[lang]}
            </h3>

            {/* Lead Featured Story */}
            <article className="bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <button
                type="button"
                onClick={() => onSelectNews(leadStory)}
                className="w-full text-left cursor-pointer group block"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={leadStory.image}
                    alt={leadStory.imageAlt[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#1256B5]">{leadStory.category[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{leadStory.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.readTime[lang]}</span>
                  </div>
                  <h4 className="text-xl lg:text-2xl font-bold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug text-balance">
                    {leadStory.title[lang]}
                  </h4>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {leadStory.excerpt[lang]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1256B5]">
                    <span>{UI_COPY.learnMore[lang]}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            </article>

            {/* Secondary Compact News Rows */}
            <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-lg">
              {secondaryStories.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => onSelectNews(story)}
                  className="w-full text-left p-4 sm:p-5 flex flex-col sm:flex-row gap-4 hover:bg-[#EAF2FC]/60 transition-colors cursor-pointer group"
                >
                  <div className="w-full sm:w-36 h-24 rounded-md overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={story.image}
                      alt={story.imageAlt[lang]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <span className="font-semibold text-[#1256B5]">{story.category[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{story.date}</span>
                    </div>
                    <h4 className="text-base font-bold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug line-clamp-2">
                      {story.title[lang]}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {story.excerpt[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Tabbed Public Notices Board */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="p-4 sm:p-5 bg-[#0B4DA2] text-white">
                <h3 className="text-lg font-bold">
                  {lang === 'sw' ? 'Ubao wa Matangazo' : 'Official Notice Board'}
                </h3>
                <p className="text-xs text-white/75 mt-1">
                  {lang === 'sw'
                    ? 'Taarifa kwa umma, maombi ya leseni na zabuni rasmi za Mamlaka.'
                    : 'Statutory public notices, pending CLF licenses, and procurement tenders.'}
                </p>

                {/* Tab Segmented Control */}
                <div className="mt-4 grid grid-cols-3 gap-1 bg-white/10 p-1 rounded-md" role="tablist">
                  {(
                    [
                      { key: 'notices', label: UI_COPY.publicNoticesTab[lang] },
                      { key: 'licenses', label: UI_COPY.licensesTab[lang] },
                      { key: 'tenders', label: UI_COPY.tendersTab[lang] },
                    ] as const
                  ).map((tab) => {
                    const active = noticeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setNoticeTab(tab.key)}
                        className={`px-2 py-2 text-xs font-semibold rounded transition-colors cursor-pointer truncate ${
                          active
                            ? 'bg-white text-[#0B4DA2]'
                            : 'text-white/85 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notice Items List */}
              <div className="divide-y divide-slate-200">
                {filteredNotices.map((notice) => (
                  <button
                    key={notice.id}
                    type="button"
                    onClick={() => onSelectNotice(notice)}
                    className="w-full text-left p-5 hover:bg-[#EAF2FC]/60 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                      <span className="font-mono text-[#1256B5] font-medium truncate">
                        {notice.refNumber}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">{notice.fileSize}</span>
                    </div>

                    <h4 className="text-sm font-bold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug">
                      {notice.title[lang]}
                    </h4>

                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {notice.summary[lang]}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                        <Calendar className="w-3.5 h-3.5" />
                        {notice.date}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1256B5]">
                        <Download className="w-3.5 h-3.5" />
                        {lang === 'sw' ? 'Fungua Taarifa' : 'Open Notice'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
                <FileText className="w-4 h-4 text-[#1256B5] shrink-0" />
                <span>
                  {lang === 'sw'
                    ? 'Nyaraka zote zinapatikana pia kwenye ofisi za kanda za TCRA.'
                    : 'Printed copies are also available across all TCRA zonal offices.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
