import { useState, FormEvent } from 'react';
import {
  X,
  CheckCircle2,
  Search,
  ShieldAlert,
  Smartphone,
  Phone,
  Mail,
  MapPin,
  Copy,
  FileText,
  ExternalLink,
  Eye,
  Download,
} from 'lucide-react';
import {
  Language,
  NewsItem,
  NoticeItem,
  SAMPLE_OPERATORS,
  ServiceCardItem,
  ZONAL_OFFICES,
} from '../data/tcraData';
import { PublicationDoc } from '../data/pagesData';
import { MediaImage } from './MediaImage';
import { DocumentViewerModal } from './DocumentViewerModal';
import { downloadDocumentPdf } from '../utils/downloadDocument';

export function ServiceModal({
  service,
  lang,
  onClose,
  onNotify,
}: {
  service: ServiceCardItem;
  lang: Language;
  onClose: () => void;
  onNotify: (msg: string) => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#083370]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-[#0B4DA2] text-white flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#FFD11A] mb-1">{service.category[lang]}</p>
            <h3 id="service-modal-title" className="text-xl sm:text-2xl font-bold leading-snug">
              {service.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'sw' ? 'Funga' : 'Close'}
            className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-slate-700 leading-relaxed">{service.fullDesc[lang]}</p>

          <div>
            <h4 className="text-sm font-bold text-[#0B4DA2] mb-3">
              {lang === 'sw' ? 'Mambo Muhimu' : 'Key Highlights'}
            </h4>
            <ul className="space-y-2.5">
              {service.highlights[lang].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#00A35A] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
            <div className="p-4 bg-[#F4F7FC] rounded-md border border-slate-200">
              <span className="block text-xs text-slate-500 mb-1">
                {lang === 'sw' ? 'Mawasiliano / Namba Fupi' : 'Contact / Shortcode'}
              </span>
              <span className="font-mono text-sm font-semibold text-[#0B4DA2] break-all">
                {service.shortcodeOrContact}
              </span>
            </div>
            <div className="p-4 bg-[#F4F7FC] rounded-md border border-slate-200">
              <span className="block text-xs text-slate-500 mb-1">
                {lang === 'sw' ? 'Gharama / Utaratibu' : 'Fees & Procedure'}
              </span>
              <span className="text-xs text-slate-700 leading-relaxed block">
                {service.feeNote[lang]}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(service.shortcodeOrContact).catch(() => {});
                onNotify(
                  lang === 'sw'
                    ? 'Mawasiliano ya huduma yamenakiliwa.'
                    : 'Service contact details copied.'
                );
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold rounded-md cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Nakili Mawasiliano' : 'Copy Contact'}</span>
            </button>
            <a
              href={service.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-sm font-semibold rounded-md transition-colors"
            >
              <span>{service.portalLabel[lang]}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ArticleModal({
  article,
  lang,
  onClose,
}: {
  article: NewsItem;
  lang: Language;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#083370]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-slate-900">
          <MediaImage
            src={article.image}
            alt={article.imageAlt[lang]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'sw' ? 'Funga' : 'Close'}
            className="absolute top-3 right-3 w-9 h-9 rounded-md bg-[#083370]/80 hover:bg-[#083370] text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 lg:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
            <span className="font-semibold text-[#1256B5]">{article.category[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime[lang]}</span>
          </div>

          <h3 className="text-2xl font-bold text-[#0B4DA2] leading-snug text-balance">
            {article.title[lang]}
          </h3>
          <p className="mt-2 text-xs text-slate-500">{article.author[lang]}</p>

          <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
            {article.body[lang].map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-sm font-semibold rounded-md cursor-pointer"
            >
              {lang === 'sw' ? 'Funga Habari' : 'Close Article'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NoticeModal({
  notice,
  lang,
  onClose,
  onNotify,
}: {
  notice: NoticeItem;
  lang: Language;
  onClose: () => void;
  onNotify: (msg: string) => void;
}) {
  const [showPdfViewer, setShowPdfViewer] = useState(false);

  const asDoc: PublicationDoc = {
    id: notice.id,
    category: 'plans',
    refCode: notice.refNumber,
    year: notice.date.match(/20\d{2}/)?.[0] ?? '2026',
    date: notice.date,
    title: notice.title,
    summary: notice.summary,
    fileSize: notice.fileSize.replace(/\s*PDF/i, ''),
    format: 'PDF',
    officialUrl: 'https://www.tcra.go.tz/sw/news',
    pdfMediaId: notice.pdfMediaId,
    pdfFileName: notice.pdfFileName,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#083370]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-[#0B4DA2] text-white flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <FileText className="w-6 h-6 text-[#FFD11A] shrink-0 mt-0.5" />
            <div>
              <p className="font-mono text-xs text-[#FFD11A]">{notice.refNumber}</p>
              <h3 className="text-lg font-bold leading-snug mt-1">{notice.title[lang]}</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'sw' ? 'Funga' : 'Close'}
            className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-slate-700 leading-relaxed">{notice.summary[lang]}</p>

          <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs">
            <div>
              <dt className="text-slate-500">{lang === 'sw' ? 'Tarehe ya Kutolewa' : 'Issued Date'}</dt>
              <dd className="font-mono font-semibold text-[#0B4DA2] mt-0.5">{notice.date}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{lang === 'sw' ? 'Ukubwa wa Faili' : 'Document Format'}</dt>
              <dd className="font-mono font-semibold text-[#0B4DA2] mt-0.5">{notice.fileSize}</dd>
            </div>
            {notice.deadline && (
              <div className="col-span-2">
                <dt className="text-slate-500">{lang === 'sw' ? 'Mwisho wa Mawasilisho' : 'Submission Deadline'}</dt>
                <dd className="font-mono font-semibold text-[#00A35A] mt-0.5">{notice.deadline}</dd>
              </div>
            )}
          </dl>

          <div className="flex flex-wrap justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(notice.refNumber).catch(() => {});
                onNotify(
                  lang === 'sw'
                    ? `Kumbukumbu ${notice.refNumber} imenakiliwa.`
                    : `Reference ${notice.refNumber} copied.`
                );
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold rounded-md cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Nakili Kumb.' : 'Copy Ref'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPdfViewer(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#0B4DA2] text-[#0B4DA2] hover:bg-[#EAF2FC] text-sm font-bold rounded-md cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Tazama PDF' : 'View PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                void downloadDocumentPdf(asDoc, lang).then((filename) => {
                  onNotify(
                    lang === 'sw'
                      ? `PDF "${filename}" imepakuliwa kikamilifu.`
                      : `PDF "${filename}" downloaded successfully.`
                  );
                });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-sm font-semibold rounded-md cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Pakua PDF' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      {showPdfViewer && (
        <DocumentViewerModal
          doc={asDoc}
          lang={lang}
          onClose={() => setShowPdfViewer(false)}
          onNotify={onNotify}
        />
      )}
    </div>
  );
}

export function ConsumerToolsModal({
  initialTab,
  lang,
  onClose,
  onNotify,
}: {
  initialTab: 'imei' | 'license' | 'report';
  lang: Language;
  onClose: () => void;
  onNotify: (msg: string) => void;
}) {
  const [tab, setTab] = useState<'imei' | 'license' | 'report'>(initialTab);
  const [imeiInput, setImeiInput] = useState('');
  const [imeiResult, setImeiResult] = useState<'idle' | 'valid' | 'invalid'>('idle');

  const [operatorQuery, setOperatorQuery] = useState('');

  const [reportPhone, setReportPhone] = useState('');
  const [reportCategory, setReportCategory] = useState('sms_scam');
  const [reportDesc, setReportDesc] = useState('');
  const [reportRef, setReportRef] = useState<string | null>(null);

  const filteredOperators = SAMPLE_OPERATORS.filter((op) => {
    const q = operatorQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      op.name.toLowerCase().includes(q) ||
      op.licenseNumber.toLowerCase().includes(q) ||
      op.category[lang].toLowerCase().includes(q)
    );
  });

  const handleImeiCheck = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = imeiInput.replace(/\D/g, '');
    if (cleaned.length === 15) {
      setImeiResult('valid');
    } else {
      setImeiResult('invalid');
    }
  };

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reportPhone.trim() || !reportDesc.trim()) return;
    const generated = `TZCERT-${Math.floor(100000 + Math.random() * 900000)}`;
    setReportRef(generated);
    onNotify(
      lang === 'sw'
        ? `Ripoti imepokelewa (Kumb: ${generated}).`
        : `Incident report submitted (Ref: ${generated}).`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#083370]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-[#0B4DA2] text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">
                {lang === 'sw' ? 'Zana za Huduma za TCRA' : 'TCRA Digital Verification Tools'}
              </h3>
              <p className="text-xs text-white/75 mt-1">
                {lang === 'sw'
                  ? 'Hakiki IMEI, tafuta watoa huduma wenye leseni, au ripoti ulaghai mtandaoni.'
                  : 'Verify device IMEI numbers, search licensed operators, or report scams.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'sw' ? 'Funga' : 'Close'}
              className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-1 bg-white/10 p-1 rounded-md" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'imei'}
              onClick={() => setTab('imei')}
              className={`px-2 py-2 text-xs font-semibold rounded cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                tab === 'imei' ? 'bg-white text-[#0B4DA2]' : 'text-white/85 hover:bg-white/10'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{lang === 'sw' ? 'Hakiki IMEI' : 'IMEI Check'}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'license'}
              onClick={() => setTab('license')}
              className={`px-2 py-2 text-xs font-semibold rounded cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                tab === 'license' ? 'bg-white text-[#0B4DA2]' : 'text-white/85 hover:bg-white/10'
              }`}
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{lang === 'sw' ? 'Tafuta Leseni' : 'License Lookup'}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'report'}
              onClick={() => setTab('report')}
              className={`px-2 py-2 text-xs font-semibold rounded cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                tab === 'report' ? 'bg-white text-[#0B4DA2]' : 'text-white/85 hover:bg-white/10'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{lang === 'sw' ? 'Ripoti 15040' : 'Report Fraud'}</span>
            </button>
          </div>
        </div>

        <div className="p-6">
          {tab === 'imei' && (
            <form onSubmit={handleImeiCheck} className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'sw'
                  ? 'Piga *#06# kwenye simu yako kupata namba ya IMEI yenye tarakimu 15 kisha iingize hapa kuhakiki muundo wake.'
                  : 'Dial *#06# on your handset to view the 15-digit IMEI number, then enter it below to validate its format.'}
              </p>
              <div>
                <label className="block text-xs font-semibold text-[#0B4DA2] mb-1.5">
                  {lang === 'sw' ? 'Namba ya IMEI (Tarakimu 15)' : 'IMEI Number (15 Digits)'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={imeiInput}
                    onChange={(e) => {
                      setImeiInput(e.target.value);
                      setImeiResult('idle');
                    }}
                    placeholder="358912045678901"
                    maxLength={17}
                    className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-md font-mono text-sm focus:outline-none focus:border-[#1256B5]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-sm font-semibold rounded-md cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'sw' ? 'Hakiki' : 'Verify'}
                  </button>
                </div>
              </div>

              {imeiResult === 'valid' && (
                <div className="p-4 bg-[#00A35A]/10 border border-[#00A35A]/30 rounded-md text-sm text-[#00874A] space-y-1">
                  <p className="font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    {lang === 'sw'
                      ? 'Muundo wa IMEI ni sahihi (Tarakimu 15)'
                      : 'IMEI format is valid (15 digits)'}
                  </p>
                  <p className="text-xs leading-relaxed">
                    {lang === 'sw'
                      ? 'Kwa uthibitisho wa mwisho kwenye kanzidata ya kitaifa (CEIR), piga *150*00# kwenye simu yako.'
                      : 'For live national CEIR registry confirmation, dial *150*00# directly from your handset.'}
                  </p>
                </div>
              )}

              {imeiResult === 'invalid' && (
                <div className="p-4 bg-amber-50 border border-amber-300 rounded-md text-xs text-amber-900">
                  {lang === 'sw'
                    ? 'Tafadhali weka tarakimu 15 sahihi za IMEI (mfano: 358912045678901).'
                    : 'Please enter a valid 15-digit IMEI number (e.g., 358912045678901).'}
                </div>
              )}
            </form>
          )}

          {tab === 'license' && (
            <div className="space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={operatorQuery}
                  onChange={(e) => setOperatorQuery(e.target.value)}
                  placeholder={
                    lang === 'sw'
                      ? 'Tafuta kwa jina la kampuni au namba ya leseni...'
                      : 'Search by operator name or license number...'
                  }
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#1256B5]"
                />
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md max-h-72 overflow-y-auto">
                {filteredOperators.length === 0 ? (
                  <p className="p-6 text-center text-sm text-slate-500">
                    {lang === 'sw'
                      ? 'Hakuna mtoa huduma aliyepatikana.'
                      : 'No matching licensed operators found.'}
                  </p>
                ) : (
                  filteredOperators.map((op) => (
                    <div key={op.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#0B4DA2]">{op.name}</p>
                        <p className="text-xs text-slate-600">{op.category[lang]}</p>
                        <p className="font-mono text-[11px] text-[#1256B5] mt-0.5">{op.licenseNumber}</p>
                      </div>
                      <div className="text-left sm:text-right shrink-0">
                        <span
                          className={`inline-block text-xs font-semibold ${
                            op.status === 'Active' ? 'text-[#00A35A]' : 'text-[#8A6304]'
                          }`}
                        >
                          {op.status === 'Active'
                            ? lang === 'sw'
                              ? 'Hai (Active)'
                              : 'Active'
                            : lang === 'sw'
                            ? 'Katika Usasishaji'
                            : 'In Renewal'}
                        </span>
                        <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                          {lang === 'sw' ? 'Mwisho:' : 'Expiry:'} {op.expiryYear}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {tab === 'report' && (
            <div>
              {reportRef ? (
                <div className="p-6 bg-[#EAF2FC] border border-[#1256B5]/25 rounded-lg text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#00A35A] mx-auto" />
                  <h4 className="text-lg font-bold text-[#0B4DA2]">
                    {lang === 'sw' ? 'Ripoti Imepokelewa' : 'Report Logged Successfully'}
                  </h4>
                  <p className="text-sm text-slate-600">
                    {lang === 'sw'
                      ? 'Namba yako ya ufuatiliaji ni:'
                      : 'Your reference tracking number is:'}
                  </p>
                  <p className="font-mono text-lg font-bold text-[#1256B5]">{reportRef}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setReportRef(null);
                      setReportPhone('');
                      setReportDesc('');
                    }}
                    className="mt-2 px-4 py-2 bg-[#0B4DA2] text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    {lang === 'sw' ? 'Tuma Ripoti Nyingine' : 'Submit Another Report'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReportSubmit} className="space-y-4">
                  <p className="text-xs text-slate-600 bg-[#EAF2FC] p-3 rounded-md border border-[#1256B5]/20">
                    {lang === 'sw'
                      ? 'Kwa SMS za kitapeli, tuma ujumbe huo kwenda namba 15040 bure. Unaweza pia kuwasilisha maelezo hapa chini.'
                      : 'For scam SMS messages, forward directly to shortcode 15040 free of charge, or submit details below.'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B4DA2] mb-1">
                        {lang === 'sw' ? 'Namba ya Mtuhumiwa / Chanzo' : 'Suspicious Number / Source'}
                      </label>
                      <input
                        type="text"
                        required
                        value={reportPhone}
                        onChange={(e) => setReportPhone(e.target.value)}
                        placeholder="+255 7XX XXX XXX"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md font-mono text-sm focus:outline-none focus:border-[#1256B5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B4DA2] mb-1">
                        {lang === 'sw' ? 'Aina ya Tukio' : 'Incident Category'}
                      </label>
                      <select
                        value={reportCategory}
                        onChange={(e) => setReportCategory(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:border-[#1256B5]"
                      >
                        <option value="sms_scam">{lang === 'sw' ? 'Ujumbe wa Utapeli (SMS)' : 'SMS / Mobile Money Scam'}</option>
                        <option value="phishing">{lang === 'sw' ? 'Tovuti Bandia (Phishing)' : 'Phishing Website / Link'}</option>
                        <option value="service_quality">{lang === 'sw' ? 'Malalamiko ya Huduma' : 'Service Quality Complaint'}</option>
                        <option value="unlicensed">{lang === 'sw' ? 'Huduma Bila Leseni' : 'Unlicensed Operation'}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B4DA2] mb-1">
                      {lang === 'sw' ? 'Maelezo ya Tukio' : 'Incident Details'}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={reportDesc}
                      onChange={(e) => setReportDesc(e.target.value)}
                      placeholder={
                        lang === 'sw'
                          ? 'Elezea kwa ufupi kilichotokea...'
                          : 'Briefly describe the incident or message received...'
                      }
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#1256B5]"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#00A35A] hover:bg-[#00874A] text-white text-sm font-semibold rounded-md cursor-pointer"
                    >
                      {lang === 'sw' ? 'Wasilisha Ripoti' : 'Submit Report'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ContactModal({
  lang,
  onClose,
}: {
  lang: Language;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#083370]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg border border-slate-200 shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-[#0B4DA2] text-white flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">
              {lang === 'sw' ? 'Ofisi Kuu na Ofisi za Kanda za TCRA' : 'TCRA Headquarters & Zonal Offices'}
            </h3>
            <p className="text-xs text-white/75 mt-1">
              {lang === 'sw'
                ? 'Simu ya Bure: 0800 008272 · dawatilahuduma@tcra.go.tz'
                : 'Toll-Free: 0800 008272 · dawatilahuduma@tcra.go.tz'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'sw' ? 'Funga' : 'Close'}
            className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ZONAL_OFFICES.map((office) => (
            <div key={office.email} className="p-4 bg-[#F4F7FC] border border-slate-200 rounded-md space-y-2">
              <h4 className="text-sm font-bold text-[#0B4DA2]">{office.name[lang]}</h4>
              <p className="text-xs text-slate-600 flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#1256B5] shrink-0 mt-0.5" />
                <span>{office.address}</span>
              </p>
              <p className="text-xs font-mono text-slate-700 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#1256B5] shrink-0" />
                <span>{office.phone}</span>
              </p>
              <p className="text-xs text-slate-700 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#1256B5] shrink-0" />
                <span>{office.email}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
