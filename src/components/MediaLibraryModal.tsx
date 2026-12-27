import { ChangeEvent, DragEvent, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  Check,
  Copy,
  FileText,
  Image as ImageIcon,
  Loader2,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Language } from '../data/tcraData';
import { useCms } from '../context/CmsContext';
import {
  MediaAssetMeta,
  MediaKind,
  formatBytes,
  saveMediaFile,
  toMediaUri,
} from '../utils/mediaDb';
import { MediaImage } from './MediaImage';

interface MediaLibraryModalProps {
  lang: Language;
  /** Restrict picker/uploader strictly to 'image' (any high-res image) or 'pdf' (PDF ONLY). */
  mode?: MediaKind | 'all';
  onClose: () => void;
  onSelect?: (asset: MediaAssetMeta) => void;
  onNotify: (msg: string) => void;
}

export function MediaLibraryModal({
  lang,
  mode = 'all',
  onClose,
  onSelect,
  onNotify,
}: MediaLibraryModalProps) {
  const { mediaLibrary, refreshMedia, updateMediaMeta, removeMedia } = useCms();

  const [tab, setTab] = useState<'library' | 'upload'>(
    mediaLibrary.length > 0 ? 'library' : 'upload'
  );
  const [filterKind, setFilterKind] = useState<'all' | MediaKind>(
    mode === 'all' ? 'all' : mode
  );
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [editTitle, setEditTitle] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [editCaption, setEditCaption] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mediaLibrary.filter((item) => {
      if (mode !== 'all' && item.kind !== mode) return false;
      if (filterKind !== 'all' && item.kind !== filterKind) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.alt.toLowerCase().includes(q)
      );
    });
  }, [mediaLibrary, mode, filterKind, search]);

  const selectedAsset = useMemo(
    () => filteredItems.find((i) => i.id === selectedId) ?? null,
    [filteredItems, selectedId]
  );

  useEffect(() => {
    if (selectedAsset) {
      setEditTitle(selectedAsset.title);
      setEditAlt(selectedAsset.alt);
      setEditCaption(selectedAsset.caption);
      setConfirmDelete(false);
    }
  }, [selectedAsset]);

  const acceptAttr =
    mode === 'pdf'
      ? 'application/pdf,.pdf'
      : mode === 'image'
      ? 'image/*'
      : 'image/*,application/pdf,.pdf';

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    setUploading(true);
    setUploadError(null);
    let lastSaved: MediaAssetMeta | null = null;
    const errors: string[] = [];

    for (const file of files) {
      try {
        const saved = await saveMediaFile(file, mode === 'all' ? undefined : mode);
        lastSaved = saved;
      } catch (err) {
        const code = err instanceof Error ? err.message : '';
        if (code === 'PDF_ONLY') {
          errors.push(
            lang === 'sw'
              ? `"${file.name}" imekataliwa: Nyaraka zinazoruhusiwa ni PDF (.pdf) pekee.`
              : `"${file.name}" rejected: Only PDF (.pdf) documents are allowed.`
          );
        } else if (code === 'IMAGE_ONLY') {
          errors.push(
            lang === 'sw'
              ? `"${file.name}" imekataliwa: Tafadhali pakia picha halali pekee.`
              : `"${file.name}" rejected: Please upload a valid image file.`
          );
        } else {
          errors.push(
            lang === 'sw'
              ? `"${file.name}" imekataliwa: Aina ya faili hairuhusiwi. Tumia picha au PDF.`
              : `"${file.name}" rejected: Unsupported file format. Use images or PDF.`
          );
        }
      }
    }

    await refreshMedia();
    setUploading(false);

    if (errors.length > 0) {
      setUploadError(errors.join(' '));
    }

    if (lastSaved) {
      setSelectedId(lastSaved.id);
      setTab('library');
      onNotify(
        lastSaved.kind === 'pdf'
          ? lang === 'sw'
            ? `PDF "${lastSaved.name}" imepakiwa kikamilifu.`
            : `PDF "${lastSaved.name}" uploaded successfully.`
          : lang === 'sw'
          ? `Picha "${lastSaved.name}" imepakiwa kwa ubora wake wa asili (${lastSaved.width ?? '?'}×${lastSaved.height ?? '?'}).`
          : `Image "${lastSaved.name}" uploaded at original full quality.`
      );
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      void processFiles(e.target.files);
      e.target.value = '';
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      void processFiles(e.dataTransfer.files);
    }
  };

  const handleSaveMeta = async () => {
    if (!selectedAsset) return;
    await updateMediaMeta(selectedAsset.id, {
      title: editTitle.trim() || selectedAsset.name,
      alt: editAlt.trim(),
      caption: editCaption.trim(),
    });
    onNotify(lang === 'sw' ? 'Maelezo ya faili yamehifadhiwa.' : 'Attachment details saved.');
  };

  const handleCopyUri = () => {
    if (!selectedAsset) return;
    navigator.clipboard?.writeText(toMediaUri(selectedAsset.id)).catch(() => undefined);
    onNotify(lang === 'sw' ? 'Kiungo cha faili kimenakiliwa.' : 'Media reference copied.');
  };

  const handleDelete = async () => {
    if (!selectedAsset) return;
    await removeMedia(selectedAsset.id);
    setSelectedId(null);
    setConfirmDelete(false);
    onNotify(
      lang === 'sw'
        ? `Faili "${selectedAsset.name}" limefutwa kabisa.`
        : `File "${selectedAsset.name}" permanently deleted.`
    );
  };

  const headerTitle =
    mode === 'pdf'
      ? lang === 'sw'
        ? 'Pakia / Chagua Nyaraka (PDF Pekee)'
        : 'Upload / Select Document (PDF Only)'
      : mode === 'image'
      ? lang === 'sw'
        ? 'Maktaba ya Picha — Ubora wa Asili'
        : 'Add Media — Full Original Quality'
      : lang === 'sw'
      ? 'Maktaba ya Midia (WordPress Style)'
      : 'Media Library';

  const modal = (
    <div
      className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-[2px] flex items-center justify-center p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
    >
      <div className="w-full max-w-[1280px] h-[90vh] bg-white rounded-xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden text-slate-900">
        {/* Classic WordPress-style Top Bar */}
        <div className="px-5 py-3.5 border-b border-slate-200 bg-white flex items-center justify-between gap-4 shrink-0">
          <h2 className="text-xl font-extrabold text-[#0B4DA2] truncate">{headerTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'sw' ? 'Funga' : 'Close'}
            className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Classic WordPress Dual Tabs */}
        <div className="px-5 border-b border-slate-200 bg-[#F6F7F7] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-1 pt-2">
            <button
              type="button"
              onClick={() => setTab('upload')}
              className={`px-4 py-2.5 text-sm font-bold rounded-t-md border border-b-0 transition-colors cursor-pointer ${
                tab === 'upload'
                  ? 'bg-white border-slate-200 text-[#0B4DA2] -mb-px pb-[11px]'
                  : 'bg-transparent border-transparent text-slate-600 hover:text-[#0B4DA2]'
              }`}
            >
              {lang === 'sw' ? 'Pakia Faili' : 'Upload Files'}
            </button>
            <button
              type="button"
              onClick={() => setTab('library')}
              className={`px-4 py-2.5 text-sm font-bold rounded-t-md border border-b-0 transition-colors cursor-pointer ${
                tab === 'library'
                  ? 'bg-white border-slate-200 text-[#0B4DA2] -mb-px pb-[11px]'
                  : 'bg-transparent border-transparent text-slate-600 hover:text-[#0B4DA2]'
              }`}
            >
              {lang === 'sw' ? `Maktaba ya Midia (${filteredItems.length})` : `Media Library (${filteredItems.length})`}
            </button>
          </div>
          {mode === 'pdf' && (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-extrabold text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              <FileText className="w-3.5 h-3.5" />
              {lang === 'sw' ? 'PDF PEKEE (.pdf)' : 'PDF ONLY (.pdf)'}
            </span>
          )}
          {mode === 'image' && (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-extrabold text-[#008546] bg-[#00A35A]/10 border border-[#00A35A]/25 px-3 py-1 rounded-full">
              <ImageIcon className="w-3.5 h-3.5" />
              {lang === 'sw' ? 'Ubora wa Asili 100% (Bila Kupunguza)' : '100% Original Quality'}
            </span>
          )}
        </div>

        {/* Main Workspace Body */}
        <div className="flex-1 flex overflow-hidden">
          {tab === 'upload' ? (
            <div className="flex-1 p-6 sm:p-10 flex items-center justify-center bg-white overflow-auto">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`w-full max-w-2xl rounded-2xl border-2 border-dashed p-10 sm:p-14 text-center transition-all space-y-5 ${
                  isDragging
                    ? 'border-[#0B4DA2] bg-[#EAF2FC]'
                    : 'border-slate-300 bg-[#F8FAFC] hover:border-[#1256B5]'
                }`}
              >
                <div className="w-16 h-16 rounded-2xl bg-[#0B4DA2] text-[#FFD11A] mx-auto flex items-center justify-center shadow-md">
                  {uploading ? (
                    <Loader2 className="w-8 h-8 animate-spin" />
                  ) : mode === 'pdf' ? (
                    <FileText className="w-8 h-8" />
                  ) : (
                    <Upload className="w-8 h-8" />
                  )}
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-[#0B4DA2]">
                    {mode === 'pdf'
                      ? lang === 'sw'
                        ? 'Buruta na dondosha faili la PDF hapa'
                        : 'Drop PDF document here to upload'
                      : lang === 'sw'
                      ? 'Buruta na dondosha picha hapa kupakia'
                      : 'Drop files to upload'}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {mode === 'pdf'
                      ? lang === 'sw'
                        ? 'Aina ya faili inayokubalika ni PDF (.pdf) pekee. Ukubwa wowote unahifadhiwa halisi.'
                        : 'Only PDF (.pdf) documents are accepted. Stored at full fidelity.'
                      : lang === 'sw'
                      ? 'Inakubali picha zenye ubora wa hali yoyote (HD, 4K, 8K, RAW-converted PNG/JPG/WebP/SVG). Ubora wa asili na uwiano vinahifadhiwa 100%.'
                      : 'Accepts any image quality & resolution (HD, 4K, 8K PNG/JPG/WebP/GIF/AVIF/SVG). Original aspect ratio & full quality are preserved untouched.'}
                  </p>
                </div>

                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={acceptAttr}
                    multiple={mode !== 'pdf'}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] disabled:opacity-50 text-white text-sm font-extrabold cursor-pointer shadow-sm transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    <span>
                      {uploading
                        ? lang === 'sw'
                          ? 'Inapakia...'
                          : 'Uploading...'
                        : lang === 'sw'
                        ? 'Chagua Faili Kutoka Kifaa'
                        : 'Select Files'}
                    </span>
                  </button>
                </div>

                {uploadError && (
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-start gap-2 text-left">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{uploadError}</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Left Grid Browser */}
              <div className="flex-1 flex flex-col overflow-hidden bg-white">
                {/* Filter & Search Toolbar */}
                <div className="px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white shrink-0">
                  <div className="flex items-center gap-2">
                    {mode === 'all' && (
                      <select
                        value={filterKind}
                        onChange={(e) => setFilterKind(e.target.value as 'all' | MediaKind)}
                        className="px-3 py-1.5 border border-slate-300 rounded-md text-sm font-semibold text-slate-700 bg-white focus:outline-none focus:border-[#0B4DA2]"
                      >
                        <option value="all">{lang === 'sw' ? 'Faili Zote' : 'All Media'}</option>
                        <option value="image">{lang === 'sw' ? 'Picha Pekee' : 'Images Only'}</option>
                        <option value="pdf">{lang === 'sw' ? 'Nyaraka za PDF' : 'PDF Documents'}</option>
                      </select>
                    )}
                    <button
                      type="button"
                      onClick={() => setTab('upload')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] hover:bg-[#EAF2FC] text-xs font-extrabold cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{lang === 'sw' ? 'Pakia Mpya' : 'Add New'}</span>
                    </button>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={lang === 'sw' ? 'Tafuta kwenye maktaba...' : 'Search media...'}
                      className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B4DA2]"
                    />
                  </div>
                </div>

                {/* Thumbnail Grid */}
                <div className="flex-1 overflow-y-auto p-5">
                  {filteredItems.length === 0 ? (
                    <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center space-y-3">
                      <ImageIcon className="w-12 h-12 text-slate-300" />
                      <p className="text-base font-bold text-slate-700">
                        {lang === 'sw'
                          ? 'Hakuna faili bado kwenye maktaba.'
                          : 'No media items found.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setTab('upload')}
                        className="px-4 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-bold cursor-pointer"
                      >
                        {lang === 'sw' ? 'Pakia Sasa' : 'Upload Now'}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5">
                      {filteredItems.map((asset) => {
                        const isSelected = asset.id === selectedId;
                        return (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={() => setSelectedId(asset.id)}
                            className={`group relative aspect-square rounded-lg overflow-hidden border-2 bg-[#F1F5F9] cursor-pointer transition-all text-left ${
                              isSelected
                                ? 'border-[#0B4DA2] ring-3 ring-[#0B4DA2]/30 shadow-md'
                                : 'border-slate-200 hover:border-[#1256B5]'
                            }`}
                          >
                            {asset.kind === 'image' ? (
                              <div className="w-full h-full flex items-center justify-center bg-[#0f172a]/5 p-1">
                                <MediaImage
                                  src={toMediaUri(asset.id)}
                                  alt={asset.alt || asset.title}
                                  className="max-w-full max-h-full object-contain"
                                />
                              </div>
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-3 bg-gradient-to-br from-red-50 to-slate-100">
                                <FileText className="w-10 h-10 text-red-600" />
                                <span className="text-[11px] font-bold text-slate-700 text-center line-clamp-2 leading-tight">
                                  {asset.name}
                                </span>
                                <span className="font-mono text-[10px] font-extrabold text-red-700">
                                  PDF · {formatBytes(asset.size)}
                                </span>
                              </div>
                            )}

                            {isSelected && (
                              <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#0B4DA2] text-white flex items-center justify-center shadow">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Attachment Details Sidebar (Classic WordPress Inspector) */}
              <aside className="hidden md:flex flex-col w-80 bg-[#F6F7F7] border-l border-slate-200 overflow-y-auto shrink-0 p-5 space-y-4">
                {selectedAsset ? (
                  <>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      {lang === 'sw' ? 'Maelezo ya Kiambatisho' : 'Attachment Details'}
                    </p>

                    <div className="rounded-lg overflow-hidden border border-slate-200 bg-white p-2 flex items-center justify-center min-h-[150px]">
                      {selectedAsset.kind === 'image' ? (
                        <MediaImage
                          src={toMediaUri(selectedAsset.id)}
                          alt={selectedAsset.alt || selectedAsset.title}
                          className="max-w-full max-h-48 object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center py-6 gap-2">
                          <FileText className="w-12 h-12 text-red-600" />
                          <span className="font-mono text-xs font-bold text-red-700">PDF</span>
                        </div>
                      )}
                    </div>

                    <div className="text-xs text-slate-600 space-y-1 pb-3 border-b border-slate-200">
                      <p className="font-bold text-slate-900 break-all">{selectedAsset.name}</p>
                      <p>{new Date(selectedAsset.createdAt).toLocaleString()}</p>
                      <p className="font-mono">{formatBytes(selectedAsset.size)}</p>
                      {selectedAsset.width && selectedAsset.height && (
                        <p className="font-mono font-bold text-[#0B4DA2]">
                          {selectedAsset.width} × {selectedAsset.height} px (Original)
                        </p>
                      )}
                      <p className="font-mono text-[11px]">{selectedAsset.mimeType}</p>
                    </div>

                    <div className="space-y-3">
                      <label className="block">
                        <span className="text-xs font-bold text-slate-700">
                          {lang === 'sw' ? 'Kichwa (Title)' : 'Title'}
                        </span>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="mt-1 w-full px-3 py-1.5 border border-slate-300 rounded bg-white text-sm"
                        />
                      </label>
                      {selectedAsset.kind === 'image' && (
                        <label className="block">
                          <span className="text-xs font-bold text-slate-700">
                            {lang === 'sw' ? 'Maelezo Mbadala (Alt Text)' : 'Alt Text'}
                          </span>
                          <input
                            type="text"
                            value={editAlt}
                            onChange={(e) => setEditAlt(e.target.value)}
                            className="mt-1 w-full px-3 py-1.5 border border-slate-300 rounded bg-white text-sm"
                          />
                        </label>
                      )}
                      <label className="block">
                        <span className="text-xs font-bold text-slate-700">
                          {lang === 'sw' ? 'Maelezo Mafupi (Caption)' : 'Caption'}
                        </span>
                        <textarea
                          rows={2}
                          value={editCaption}
                          onChange={(e) => setEditCaption(e.target.value)}
                          className="mt-1 w-full px-3 py-1.5 border border-slate-300 rounded bg-white text-sm"
                        />
                      </label>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => void handleSaveMeta()}
                          className="flex-1 py-1.5 rounded bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-xs font-bold cursor-pointer"
                        >
                          {lang === 'sw' ? 'Hifadhi Maelezo' : 'Save Details'}
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyUri}
                          title={lang === 'sw' ? 'Nakili kiungo' : 'Copy reference'}
                          className="p-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200">
                      {!confirmDelete ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(true)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{lang === 'sw' ? 'Futa kabisa faili hili' : 'Delete permanently'}</span>
                        </button>
                      ) : (
                        <div className="p-3 rounded-lg bg-red-50 border border-red-200 space-y-2">
                          <p className="text-xs font-bold text-red-700">
                            {lang === 'sw'
                              ? 'Una uhakika unataka kufuta kabisa?'
                              : 'Permanently delete this file?'}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void handleDelete()}
                              className="px-3 py-1 rounded bg-red-600 text-white text-xs font-bold cursor-pointer"
                            >
                              {lang === 'sw' ? 'Ndiyo, Futa' : 'Yes, Delete'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDelete(false)}
                              className="px-3 py-1 rounded border border-slate-300 bg-white text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-500 my-auto text-center">
                    {lang === 'sw'
                      ? 'Chagua picha au PDF kuona maelezo yake halisi.'
                      : 'Select an image or PDF to inspect details.'}
                  </p>
                )}
              </aside>
            </>
          )}
        </div>

        {/* Bottom Selection Footer Bar */}
        <div className="px-5 py-3 border-t border-slate-200 bg-white flex items-center justify-between gap-4 shrink-0">
          <p className="text-xs text-slate-500 truncate">
            {selectedAsset
              ? `${selectedAsset.name} (${formatBytes(selectedAsset.size)}${
                  selectedAsset.width ? ` · ${selectedAsset.width}×${selectedAsset.height}px` : ''
                })`
              : lang === 'sw'
              ? 'Faili zinahifadhiwa kwa ubora halisi bila kupunguzwa.'
              : 'Original full quality files are preserved untouched.'}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-bold cursor-pointer hover:bg-slate-50"
            >
              {lang === 'sw' ? 'Funga' : 'Close'}
            </button>
            {onSelect && (
              <button
                type="button"
                disabled={!selectedAsset}
                onClick={() => {
                  if (selectedAsset) {
                    onSelect(selectedAsset);
                    onClose();
                  }
                }}
                className="px-5 py-2 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] disabled:opacity-40 text-white text-sm font-extrabold cursor-pointer disabled:cursor-not-allowed"
              >
                {mode === 'pdf'
                  ? lang === 'sw'
                    ? 'Weka PDF Hii'
                    : 'Use This PDF'
                  : lang === 'sw'
                  ? 'Tumia Picha Hii'
                  : 'Set Selected Media'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
