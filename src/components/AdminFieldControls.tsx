import { ChangeEvent, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Eye,
  FileText,
  Image as ImageIcon,
  Share2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Language } from '../data/tcraData';
import { useCms } from '../context/CmsContext';
import {
  MediaAssetMeta,
  extractMediaId,
  formatBytes,
  isMediaUri,
  saveMediaFile,
  toMediaUri,
} from '../utils/mediaDb';
import { MediaImage } from './MediaImage';
import { MediaLibraryModal } from './MediaLibraryModal';

export function TextField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B4DA2] focus:ring-2 focus:ring-[#0B4DA2]/15"
      />
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B4DA2] focus:ring-2 focus:ring-[#0B4DA2]/15 leading-relaxed"
      />
    </label>
  );
}

/**
 * WordPress-style Featured Image picker preserving 100% original resolution & aspect ratio.
 */
export function ImagePickerField({
  lang,
  label,
  value,
  onChange,
  onNotify,
}: {
  lang: Language;
  label: string;
  value: string;
  onChange: (newSrc: string, asset?: MediaAssetMeta) => void;
  onNotify: (msg: string) => void;
}) {
  const { mediaLibrary } = useCms();
  const [modalOpen, setModalOpen] = useState(false);

  const linkedMeta = isMediaUri(value)
    ? mediaLibrary.find((m) => m.id === extractMediaId(value))
    : undefined;

  return (
    <div className="space-y-2">
      <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">
        {label}
      </span>

      <div className="border border-slate-300 rounded-xl bg-[#F8FAFC] p-4 flex flex-col sm:flex-row gap-4 items-start">
        <div className="w-full sm:w-48 h-32 rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0 p-1">
          {value ? (
            <MediaImage
              src={value}
              alt={label}
              className="max-w-full max-h-full object-contain"
            />
          ) : (
            <ImageIcon className="w-8 h-8 text-slate-300" />
          )}
        </div>

        <div className="flex-1 space-y-2.5 min-w-0">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-xs font-extrabold cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>
                {lang === 'sw' ? 'Chagua / Pakia Picha (WordPress)' : 'Set / Upload Image'}
              </span>
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{lang === 'sw' ? 'Ondoa' : 'Remove'}</span>
              </button>
            )}
          </div>

          {linkedMeta ? (
            <p className="text-xs text-[#008546] font-semibold">
              {linkedMeta.name} · {formatBytes(linkedMeta.size)}
              {linkedMeta.width && linkedMeta.height
                ? ` · ${linkedMeta.width}×${linkedMeta.height}px (Original)`
                : ''}
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              {lang === 'sw'
                ? 'Inakubali picha yenye ubora wa hali yoyote (HD/4K/8K). Muonekano na ubora wa asili vinahifadhiwa 100%.'
                : 'Accepts any image quality (HD/4K/8K). Original quality & aspect ratio preserved untouched.'}
            </p>
          )}
        </div>
      </div>

      {modalOpen && (
        <MediaLibraryModal
          lang={lang}
          mode="image"
          onClose={() => setModalOpen(false)}
          onNotify={onNotify}
          onSelect={(asset) => onChange(toMediaUri(asset.id), asset)}
        />
      )}
    </div>
  );
}

/**
 * Strict PDF-only document uploader storing real binary PDF bytes in IndexedDB.
 */
export function PdfPickerField({
  lang,
  label,
  pdfMediaId,
  pdfFileName,
  fileSize,
  onSelectPdf,
  onClearPdf,
  onPreviewPdf,
  onNotify,
}: {
  lang: Language;
  label: string;
  pdfMediaId?: string;
  pdfFileName?: string;
  fileSize?: string;
  onSelectPdf: (asset: MediaAssetMeta) => void;
  onClearPdf: () => void;
  onPreviewPdf?: () => void;
  onNotify: (msg: string) => void;
}) {
  const { refreshMedia } = useCms();
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleDirectUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError(null);
    try {
      const saved = await saveMediaFile(file, 'pdf');
      await refreshMedia();
      onSelectPdf(saved);
      onNotify(
        lang === 'sw'
          ? `PDF "${saved.name}" imepakiwa kikamilifu.`
          : `PDF "${saved.name}" uploaded successfully.`
      );
    } catch {
      setError(
        lang === 'sw'
          ? `"${file.name}" imekataliwa: Nyaraka zinazoruhusiwa ni PDF (.pdf) pekee.`
          : `"${file.name}" rejected: Only PDF (.pdf) documents are allowed.`
      );
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>
        <span className="text-[11px] font-extrabold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full">
          PDF (.pdf) {lang === 'sw' ? 'PEKEE' : 'ONLY'}
        </span>
      </div>

      <div className="border border-slate-300 rounded-xl bg-[#F8FAFC] p-4 space-y-3">
        {pdfMediaId ? (
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-white border border-emerald-200">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">
                  {pdfFileName || 'document.pdf'}
                </p>
                <p className="text-xs text-[#008546] font-mono">
                  {lang === 'sw' ? 'PDF halisi imepakiwa' : 'Real PDF attached'}
                  {fileSize ? ` · ${fileSize}` : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {onPreviewPdf && (
                <button
                  type="button"
                  onClick={onPreviewPdf}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer hover:bg-[#EAF2FC]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{lang === 'sw' ? 'Hakiki' : 'Preview'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClearPdf}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-red-200 text-red-600 text-xs font-bold cursor-pointer hover:bg-red-50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === 'sw' ? 'Ondoa' : 'Remove'}</span>
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            {lang === 'sw'
              ? 'Hakuna PDF iliyopakiwa bado. Nyaraka nyingine (.doc, .xls, .txt, picha) haziruhusiwi.'
              : 'No PDF uploaded yet. Other formats (.doc, .xls, .txt, images) are strictly blocked.'}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            onChange={(e) => void handleDirectUpload(e)}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-xs font-extrabold cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{lang === 'sw' ? 'Pakia PDF Mpya' : 'Upload PDF'}</span>
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#0B4DA2] text-slate-700 text-xs font-bold cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{lang === 'sw' ? 'Chagua kutoka Maktaba' : 'Pick from Library'}</span>
          </button>
        </div>

        {error && (
          <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {modalOpen && (
        <MediaLibraryModal
          lang={lang}
          mode="pdf"
          onClose={() => setModalOpen(false)}
          onNotify={onNotify}
          onSelect={(asset) => onSelectPdf(asset)}
        />
      )}
    </div>
  );
}

/**
 * Inline delete button with two-step confirmation (no window.confirm).
 */
export function ConfirmDeleteButton({
  lang,
  onConfirm,
}: {
  lang: Language;
  onConfirm: () => void;
}) {
  const [armed, setArmed] = useState(false);

  if (armed) {
    return (
      <div className="inline-flex items-center gap-1">
        <button
          type="button"
          onClick={() => {
            setArmed(false);
            onConfirm();
          }}
          className="px-2.5 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
        >
          {lang === 'sw' ? 'Thibitisha' : 'Confirm'}
        </button>
        <button
          type="button"
          onClick={() => setArmed(false)}
          className="px-2 py-1.5 rounded-md border border-slate-300 bg-white text-slate-600 text-xs font-bold cursor-pointer"
        >
          {lang === 'sw' ? 'Hapana' : 'No'}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setArmed(true)}
      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold cursor-pointer"
      title={lang === 'sw' ? 'Futa' : 'Delete'}
    >
      <Trash2 className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">{lang === 'sw' ? 'Futa' : 'Delete'}</span>
    </button>
  );
}

/**
 * Quick share / distribute menu ("Sambaza taarifa") for published items.
 */
export function ShareMenuButton({
  lang,
  title,
  hashPath,
  onNotify,
}: {
  lang: Language;
  title: string;
  hashPath: string;
  onNotify: (msg: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const fullUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${hashPath}`
      : hashPath;

  const copyLink = () => {
    navigator.clipboard?.writeText(fullUrl).catch(() => undefined);
    setOpen(false);
    onNotify(lang === 'sw' ? 'Kiungo cha kusambaza kimenakiliwa!' : 'Share link copied!');
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#1256B5]/35 text-[#0B4DA2] hover:bg-[#EAF2FC] text-xs font-bold cursor-pointer"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{lang === 'sw' ? 'Sambaza' : 'Share'}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-1.5 w-48 rounded-lg bg-white border border-slate-200 shadow-xl z-40 py-1.5 text-xs font-bold">
          <button
            type="button"
            onClick={copyLink}
            className="w-full px-3.5 py-2 text-left text-slate-700 hover:bg-[#EAF2FC] flex items-center gap-2 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-[#0B4DA2]" />
            <span>{lang === 'sw' ? 'Nakili Kiungo' : 'Copy Link'}</span>
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${title}\n${fullUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="w-full px-3.5 py-2 text-left text-slate-700 hover:bg-[#EAF2FC] flex items-center gap-2"
          >
            <Check className="w-3.5 h-3.5 text-[#00A35A]" />
            <span>WhatsApp</span>
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(fullUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="w-full px-3.5 py-2 text-left text-slate-700 hover:bg-[#EAF2FC] flex items-center gap-2"
          >
            <Share2 className="w-3.5 h-3.5 text-sky-600" />
            <span>X (Twitter)</span>
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="w-full px-3.5 py-2 text-left text-slate-700 hover:bg-[#EAF2FC] flex items-center gap-2"
          >
            <Share2 className="w-3.5 h-3.5 text-blue-700" />
            <span>Facebook</span>
          </a>
        </div>
      )}
    </div>
  );
}
