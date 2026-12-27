import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  PanelLeft,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Language } from '../data/tcraData';
import { PublicationDoc } from '../data/pagesData';
import { buildTcraSamplePdf } from '../utils/generateSamplePdf';
import { getMediaPdfData } from '../utils/mediaDb';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface DocumentViewerModalProps {
  doc: PublicationDoc;
  lang: Language;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

interface RenderedPage {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
}

export function DocumentViewerModal({
  doc,
  lang,
  onClose,
  onNotify,
}: DocumentViewerModalProps) {
  const [pdfMeta, setPdfMeta] = useState<{ blobUrl: string; filename: string } | null>(null);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const pageRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const deskRef = useRef<HTMLDivElement | null>(null);

  // Lock background scroll while full-page PDF reader is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Escape key closes viewer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  // Render real uploaded PDF bytes (if attached via CMS) or generated sample PDF binary via PDF.js
  useEffect(() => {
    let cancelled = false;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    let revokeGenerated: (() => void) | null = null;

    setLoading(true);
    setErrorMsg(null);
    setPages([]);
    setCurrentPage(1);

    const renderPdf = async () => {
      try {
        let bytes: Uint8Array;
        let blobUrl: string;
        let filename: string;

        if (doc.pdfMediaId) {
          const uploaded = await getMediaPdfData(doc.pdfMediaId);
          if (cancelled) return;
          if (uploaded) {
            bytes = uploaded.bytes;
            blobUrl = uploaded.blobUrl;
            filename = doc.pdfFileName || uploaded.filename;
          } else {
            const fallback = buildTcraSamplePdf(doc, lang);
            bytes = fallback.bytes;
            blobUrl = fallback.blobUrl;
            filename = fallback.filename;
            revokeGenerated = fallback.revoke;
          }
        } else {
          const generated = buildTcraSamplePdf(doc, lang);
          bytes = generated.bytes;
          blobUrl = generated.blobUrl;
          filename = generated.filename;
          revokeGenerated = generated.revoke;
        }

        if (cancelled) {
          revokeGenerated?.();
          return;
        }

        setPdfMeta({ blobUrl, filename });

        loadingTask = pdfjsLib.getDocument({ data: bytes.slice() });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        const total = pdfDoc.numPages;
        const rendered: RenderedPage[] = [];
        const renderScale = Math.min(2.2, Math.max(1.75, window.devicePixelRatio || 1.75));

        for (let pageNum = 1; pageNum <= total; pageNum += 1) {
          if (cancelled) return;
          const pdfPage = await pdfDoc.getPage(pageNum);
          const baseViewport = pdfPage.getViewport({ scale: 1 });
          const viewport = pdfPage.getViewport({ scale: renderScale });

          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          if (!context) continue;

          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);

          await pdfPage.render({
            canvas,
            canvasContext: context,
            viewport,
          }).promise;

          rendered.push({
            pageNumber: pageNum,
            dataUrl: canvas.toDataURL('image/png'),
            width: baseViewport.width,
            height: baseViewport.height,
          });
        }

        if (!cancelled) {
          setPages(rendered);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          console.error('PDF render error:', err);
          setErrorMsg(
            lang === 'sw'
              ? 'Imeshindwa kuonesha hakiki ya PDF hapa. Unaweza kuipakua au kuifungua kwenye kichupo kipya.'
              : 'Unable to display inline PDF preview here. You can download or open it in a new tab.'
          );
          setLoading(false);
        }
      }
    };

    void renderPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        void loadingTask.destroy();
      }
      revokeGenerated?.();
    };
  }, [doc, lang]);

  const jumpToPage = (target: number) => {
    const total = pages.length || 1;
    const clamped = Math.max(1, Math.min(total, target));
    setCurrentPage(clamped);
    pageRefs.current[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDownloadNotify = () => {
    onNotify(
      lang === 'sw'
        ? `PDF "${doc.refCode}" imepakuliwa.`
        : `PDF "${doc.refCode}" downloaded.`
    );
  };

  const handleDeskScroll = () => {
    const desk = deskRef.current;
    if (!desk || pages.length === 0) return;
    const deskTop = desk.getBoundingClientRect().top;
    let closestPage = currentPage;
    let closestDistance = Number.POSITIVE_INFINITY;

    for (const p of pages) {
      const el = pageRefs.current[p.pageNumber];
      if (!el) continue;
      const dist = Math.abs(el.getBoundingClientRect().top - deskTop - 24);
      if (dist < closestDistance) {
        closestDistance = dist;
        closestPage = p.pageNumber;
      }
    }

    if (closestPage !== currentPage) {
      setCurrentPage(closestPage);
    }
  };

  const totalPages = pages.length;

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] w-screen h-screen flex flex-col bg-[#323639]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-viewer-title"
    >
      {/* Top Full-Width PDF Viewer Toolbar */}
      <div className="min-h-14 px-3 sm:px-5 py-2 bg-[#0B3E87] text-white border-b-2 border-[#FFD11A] flex flex-wrap items-center justify-between gap-2.5 shrink-0 shadow-md">
        {/* Left: Back, Sidebar Toggle, File Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 max-w-xl">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{lang === 'sw' ? 'Rudi' : 'Back'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label={lang === 'sw' ? 'Onyesha/ficha kurasa' : 'Toggle page thumbnails'}
            className={`hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-lg shrink-0 cursor-pointer transition-colors ${
              sidebarOpen
                ? 'bg-[#FFD11A] text-[#0B3E87]'
                : 'bg-white/12 hover:bg-white/22 text-white'
            }`}
          >
            <PanelLeft className="w-4 h-4" />
          </button>

          <FileText className="w-4 h-4 text-[#FFD11A] hidden sm:block shrink-0" />
          <div className="min-w-0">
            <h2
              id="pdf-viewer-title"
              className="text-sm sm:text-[15px] font-extrabold truncate leading-tight"
            >
              {doc.title[lang]}
            </h2>
            <p className="font-mono text-[11px] text-[#FFD11A] truncate">
              {doc.refCode} · PDF ({doc.fileSize})
            </p>
          </div>
        </div>

        {/* Center: Page Controls & Zoom */}
        {totalPages > 0 && (
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-0.5 bg-white/12 rounded-lg p-1">
              <button
                type="button"
                onClick={() => jumpToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label={lang === 'sw' ? 'Ukurasa uliopita' : 'Previous page'}
                className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs font-bold px-2 tabular-nums">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => jumpToPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                aria-label={lang === 'sw' ? 'Ukurasa unaofuata' : 'Next page'}
                className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden sm:inline-flex items-center gap-0.5 bg-white/12 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(60, z - 15))}
                aria-label={lang === 'sw' ? 'Punguza ukubwa' : 'Zoom out'}
                className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/15 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(100)}
                title={lang === 'sw' ? 'Rudisha ukubwa wa awali (100%)' : 'Reset zoom (100%)'}
                className="font-mono text-xs font-bold px-2 tabular-nums w-12 text-center hover:bg-white/15 rounded h-7 cursor-pointer"
              >
                {zoom}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(180, z + 15))}
                aria-label={lang === 'sw' ? 'Ongeza ukubwa' : 'Zoom in'}
                className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/15 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Right: Open in New Tab, Download PDF, Close */}
        <div className="flex items-center gap-2 shrink-0">
          {pdfMeta && (
            <>
              <a
                href={pdfMeta.blobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/12 hover:bg-white/22 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <span>{lang === 'sw' ? 'Kichupo Kipya' : 'New Tab'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={pdfMeta.blobUrl}
                download={pdfMeta.filename}
                onClick={handleDownloadNotify}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FFD11A] hover:bg-amber-300 text-[#0B3E87] text-xs sm:text-sm font-extrabold transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'sw' ? 'Pakua PDF' : 'Download PDF'}</span>
              </a>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'sw' ? 'Funga PDF' : 'Close PDF'}
            className="w-9 h-9 rounded-lg bg-white/12 hover:bg-red-500/85 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Full-Page PDF Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Thumbnail Rail */}
        {sidebarOpen && totalPages > 0 && (
          <aside className="hidden lg:flex flex-col w-48 bg-[#2B2E31] border-r border-white/10 p-3.5 gap-3.5 overflow-y-auto shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300 text-center">
              {lang === 'sw' ? `Kurasa (${totalPages})` : `Pages (${totalPages})`}
            </p>
            {pages.map((p) => (
              <button
                key={p.pageNumber}
                type="button"
                onClick={() => jumpToPage(p.pageNumber)}
                className="group flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <div
                  className={`w-full rounded-xs overflow-hidden bg-white shadow-md transition-all border-2 ${
                    currentPage === p.pageNumber
                      ? 'border-[#FFD11A] ring-2 ring-[#FFD11A]/40'
                      : 'border-transparent group-hover:border-white/60'
                  }`}
                >
                  <img
                    src={p.dataUrl}
                    alt={`${lang === 'sw' ? 'Ukurasa' : 'Page'} ${p.pageNumber}`}
                    className="w-full h-auto block"
                  />
                </div>
                <span
                  className={`font-mono text-[11px] font-bold ${
                    currentPage === p.pageNumber ? 'text-[#FFD11A]' : 'text-slate-300'
                  }`}
                >
                  {p.pageNumber}
                </span>
              </button>
            ))}
          </aside>
        )}

        {/* Full-Page Scrollable PDF Canvas Desk */}
        <div
          ref={deskRef}
          onScroll={handleDeskScroll}
          className="flex-1 overflow-auto bg-[#525659] px-3 sm:px-8 py-6"
        >
          {loading && (
            <div className="h-full min-h-[420px] flex flex-col items-center justify-center gap-3 text-white">
              <Loader2 className="w-9 h-9 text-[#FFD11A] animate-spin" />
              <p className="text-sm font-semibold">
                {lang === 'sw'
                  ? 'Inaandaa na kufungua nyaraka ya PDF...'
                  : 'Rendering PDF document...'}
              </p>
            </div>
          )}

          {!loading && errorMsg && (
            <div className="max-w-lg mx-auto my-20 p-8 rounded-xl bg-white text-center space-y-4 shadow-xl">
              <FileText className="w-12 h-12 text-[#0B4DA2] mx-auto" />
              <h3 className="text-xl font-extrabold text-[#0B4DA2]">{doc.title[lang]}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{errorMsg}</p>
              {pdfMeta && (
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={pdfMeta.blobUrl}
                    download={pdfMeta.filename}
                    onClick={handleDownloadNotify}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-sm font-bold"
                  >
                    <Download className="w-4 h-4" />
                    <span>{lang === 'sw' ? 'Pakua PDF' : 'Download PDF'}</span>
                  </a>
                  <a
                    href={pdfMeta.blobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-[#0B4DA2] text-sm font-bold"
                  >
                    <span>{lang === 'sw' ? 'Fungua Kichupo Kipya' : 'Open New Tab'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          )}

          {!loading && !errorMsg && (
            <div className="flex flex-col items-center gap-6 pb-8">
              {pages.map((p) => (
                <div
                  key={p.pageNumber}
                  ref={(el) => {
                    pageRefs.current[p.pageNumber] = el;
                  }}
                  onMouseEnter={() => setCurrentPage(p.pageNumber)}
                  style={{
                    width: `${Math.round(860 * (zoom / 100))}px`,
                    maxWidth: zoom <= 100 ? '100%' : 'none',
                  }}
                  className="bg-white shadow-2xl rounded-[2px] overflow-hidden shrink-0"
                >
                  <img
                    src={p.dataUrl}
                    alt={`${doc.title[lang]} — ${lang === 'sw' ? 'Ukurasa' : 'Page'} ${p.pageNumber}`}
                    className="w-full h-auto block select-none"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
