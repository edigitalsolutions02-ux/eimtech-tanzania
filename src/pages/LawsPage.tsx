import { useState } from 'react';
import { FileText, Search, Download, Eye } from 'lucide-react';
import { Language } from '../data/tcraData';
import { PageRoute, PublicationDoc } from '../data/pagesData';
import { PageBanner } from '../components/PageBanner';
import { DocumentViewerModal } from '../components/DocumentViewerModal';
import { downloadDocumentPdf } from '../utils/downloadDocument';
import { useCms } from '../context/CmsContext';

interface LawsPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onNotify: (msg: string) => void;
}

export function LawsPage({ lang, onNavigate, onNotify }: LawsPageProps) {
  const { content } = useCms();
  const [filter, setFilter] = useState<'all' | 'acts' | 'regulations' | 'guidelines' | 'technical'>('all');
  const [query, setQuery] = useState('');
  const [previewDoc, setPreviewDoc] = useState<PublicationDoc | null>(null);

  const publishedLaws = content.laws.filter((doc) => doc.published !== false);

  const filteredLaws = publishedLaws.filter((doc) => {
    const matchCategory = filter === 'all' || doc.category === filter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      doc.title[lang].toLowerCase().includes(q) ||
      doc.refNumber.toLowerCase().includes(q) ||
      doc.summary[lang].toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const tabs = [
    { key: 'all' as const, label: { sw: 'Zote', en: 'All' } },
    { key: 'acts' as const, label: { sw: 'Sheria Kuu', en: 'Acts' } },
    { key: 'regulations' as const, label: { sw: 'Kanuni', en: 'Regulations' } },
    { key: 'guidelines' as const, label: { sw: 'Miongozo', en: 'Guidelines' } },
    { key: 'technical' as const, label: { sw: 'Viwango vya Kiufundi', en: 'Technical Standards' } },
  ];

  return (
    <div className="bg-white">
      <PageBanner
        lang={lang}
        eyebrow={lang === 'sw' ? 'Mfumo wa Kisheria na Udhibiti' : 'Legal & Regulatory Framework'}
        title={lang === 'sw' ? 'Sheria, Kanuni na Miongozo' : 'Laws, Regulations & Guidelines'}
        subtitle={
          lang === 'sw'
            ? 'Rejea sheria mama, kanuni za mawasiliano ya kielektroniki na posta, pamoja na miongozo ya kiufundi inayosimamia sekta.'
            : 'Access core parliamentary acts, electronic communications regulations, content standards, and technical guidelines.'
        }
        breadcrumbLabel={lang === 'sw' ? 'Sheria na Miongozo' : 'Laws & Guidelines'}
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    filter === tab.key
                      ? 'bg-[#0B4DA2] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'sw' ? 'Tafuta sheria au kanuni...' : 'Search law or regulation...'}
                className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-md text-[15px] focus:outline-none focus:border-[#1256B5]"
              />
            </div>
          </div>

          {/* Documents List */}
          <div className="space-y-4">
            {filteredLaws.map((doc) => (
              <div
                key={doc.id}
                className="p-6 lg:p-7 bg-white border border-slate-200 rounded-lg hover:border-[#1256B5]/60 hover:shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-[#EAF2FC] text-[#1256B5] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-1">
                      <span className="font-mono font-semibold text-[#1256B5]">{doc.refNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{doc.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{doc.fileSize}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0B4DA2] leading-snug">
                      {doc.title[lang]}
                    </h3>
                    <p className="mt-2 text-[15px] text-slate-600 leading-relaxed max-w-3xl">
                      {doc.summary[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({
                        id: doc.id,
                        category: 'guidelines',
                        refCode: doc.refNumber,
                        year: doc.year,
                        date: doc.year,
                        title: doc.title,
                        summary: doc.summary,
                        fileSize: doc.fileSize.replace(/\s*PDF/i, ''),
                        format: 'PDF',
                        officialUrl: 'https://www.tcra.go.tz/sw/publications',
                        pdfMediaId: doc.pdfMediaId,
                        pdfFileName: doc.pdfFileName,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 hover:border-[#0B4DA2] text-[#0B4DA2] text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{lang === 'sw' ? 'Tazama' : 'View'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void downloadDocumentPdf(
                        {
                          id: doc.id,
                          category: 'guidelines',
                          refCode: doc.refNumber,
                          year: doc.year,
                          date: doc.year,
                          title: doc.title,
                          summary: doc.summary,
                          fileSize: doc.fileSize.replace(/\s*PDF/i, ''),
                          format: 'PDF',
                          officialUrl: 'https://www.tcra.go.tz/sw/publications',
                          pdfMediaId: doc.pdfMediaId,
                          pdfFileName: doc.pdfFileName,
                        },
                        lang
                      ).then((filename) => {
                        onNotify(
                          lang === 'sw'
                            ? `PDF "${filename}" imepakuliwa kikamilifu.`
                            : `PDF "${filename}" downloaded successfully.`
                        );
                      });
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'sw' ? 'Pakua PDF' : 'Download PDF'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
