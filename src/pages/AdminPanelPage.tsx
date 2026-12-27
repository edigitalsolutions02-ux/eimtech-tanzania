import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Megaphone,
  Newspaper,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Save,
  Scale,
  Search,
  Settings,
  X,
} from 'lucide-react';
import {
  HeroSlide,
  Language,
  NewsItem,
  NoticeItem,
  ServiceCardItem,
  getArticleSlug,
} from '../data/tcraData';
import {
  LawDocument,
  PageRoute,
  PublicationCategory,
  PublicationDoc,
} from '../data/pagesData';
import { useCms } from '../context/CmsContext';
import { formatBytes, toMediaUri } from '../utils/mediaDb';
import { MediaImage } from '../components/MediaImage';
import { MediaLibraryModal } from '../components/MediaLibraryModal';
import { DocumentViewerModal } from '../components/DocumentViewerModal';
import {
  ConfirmDeleteButton,
  ImagePickerField,
  PdfPickerField,
  ShareMenuButton,
  TextAreaField,
  TextField,
} from '../components/AdminFieldControls';
import {
  AboutSectionEditor,
  ContactFaqsEditor,
  SiteSettingsEditor,
  StatsReportsEditor,
} from '../components/AdminSectionsEditors';

type AdminTab =
  | 'dashboard'
  | 'site'
  | 'slides'
  | 'about'
  | 'services'
  | 'news'
  | 'notices'
  | 'publications'
  | 'laws'
  | 'stats'
  | 'contact'
  | 'media';

interface AdminPanelPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onNotify: (msg: string) => void;
}

export function AdminPanelPage({ lang, onNavigate, onNotify }: AdminPanelPageProps) {
  const { content, mediaLibrary, updateContent, exportBackupJson, resetAllContent } = useCms();

  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [search, setSearch] = useState('');
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<PublicationDoc | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Active editor states for CRUD items
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [editingService, setEditingService] = useState<ServiceCardItem | null>(null);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [editingNotice, setEditingNotice] = useState<NoticeItem | null>(null);
  const [editingPub, setEditingPub] = useState<PublicationDoc | null>(null);
  const [editingLaw, setEditingLaw] = useState<LawDocument | null>(null);

  const navItems: {
    key: AdminTab;
    label: { sw: string; en: string };
    icon: typeof LayoutDashboard;
    count?: number;
  }[] = useMemo(
    () => [
      { key: 'dashboard', label: { sw: 'Dashibodi', en: 'Dashboard' }, icon: LayoutDashboard },
      { key: 'site', label: { sw: 'Utambulisho & Mwanzo', en: 'Site & Home' }, icon: Settings },
      {
        key: 'slides',
        label: { sw: 'Slaidi Kuu', en: 'Hero Slides' },
        icon: Layers,
        count: content.slides.length,
      },
      { key: 'about', label: { sw: 'Kuhusu EimaTech', en: 'About EimaTech' }, icon: Building2 },
      {
        key: 'services',
        label: { sw: 'Huduma Zetu', en: 'Services' },
        icon: Briefcase,
        count: content.services.length,
      },
      {
        key: 'news',
        label: { sw: 'Habari & Makala', en: 'News & Articles' },
        icon: Newspaper,
        count: content.news.length,
      },
      {
        key: 'notices',
        label: { sw: 'Matangazo & Zabuni', en: 'Notices & Tenders' },
        icon: Megaphone,
        count: content.notices.length,
      },
      {
        key: 'publications',
        label: { sw: 'Machapisho (PDF)', en: 'Publications (PDF)' },
        icon: BookOpen,
        count: content.publications.length,
      },
      {
        key: 'laws',
        label: { sw: 'Sheria & Miongozo', en: 'Laws & Guides' },
        icon: Scale,
        count: content.laws.length,
      },
      {
        key: 'stats',
        label: { sw: 'Takwimu & Ripoti', en: 'Stats & Reports' },
        icon: BarChart3,
        count: content.quarterlyReports.length,
      },
      {
        key: 'contact',
        label: { sw: 'Ofisi & Maswali', en: 'Offices & FAQs' },
        icon: Phone,
        count: content.zonalOffices.length + content.faqs.length,
      },
      {
        key: 'media',
        label: { sw: 'Maktaba ya Midia', en: 'Media Library' },
        icon: ImageIcon,
        count: mediaLibrary.length,
      },
    ],
    [content, mediaLibrary.length]
  );

  const q = search.trim().toLowerCase();

  const clearEditors = () => {
    setEditingSlide(null);
    setEditingService(null);
    setEditingNews(null);
    setEditingNotice(null);
    setEditingPub(null);
    setEditingLaw(null);
    setSearch('');
  };

  const switchTab = (next: AdminTab) => {
    setTab(next);
    clearEditors();
  };

  const totalMediaBytes = mediaLibrary.reduce((acc, m) => acc + m.size, 0);

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col lg:flex-row">
      {/* Classic WordPress-inspired Left Royal-Navy Sidebar */}
      <aside className="lg:w-72 bg-[#0B2D52] text-white shrink-0 flex flex-col">
        <div className="px-5 py-5 border-b border-white/12 space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFD11A]">
            {lang === 'sw' ? 'Paneli ya Usimamizi (CMS)' : 'CMS Publishing Panel'}
          </p>
          <h1 className="text-lg font-extrabold leading-tight">{content.site.companyName}</h1>
          <p className="text-xs text-white/70">
            {lang === 'sw'
              ? 'Chapisha, Hariri, Futa & Sambaza'
              : 'Publish, Edit, Delete & Distribute'}
          </p>
        </div>

        <nav className="flex-1 p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => switchTab(item.key)}
                className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  active
                    ? 'bg-[#FFD11A] text-[#0B3E87] shadow-sm'
                    : 'text-white/88 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label[lang]}</span>
                </span>
                {typeof item.count === 'number' && (
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 rounded-full ${
                      active ? 'bg-[#0B3E87]/15 text-[#0B3E87]' : 'bg-white/12 text-white/80'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/12 hidden lg:block space-y-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/12 hover:bg-white/22 text-white text-sm font-bold cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-[#FFD11A]" />
            <span>{lang === 'sw' ? 'Tazama Tovuti' : 'View Live Site'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Bar */}
        <div className="bg-white border-b border-slate-200 px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF2FC] text-[#0B4DA2] text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'sw' ? 'Tovuti' : 'Site'}</span>
            </button>
            <h2 className="text-2xl font-extrabold text-[#0B4DA2] truncate">
              {navItems.find((n) => n.key === tab)?.label[lang]}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMediaModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B4DA2] text-[#0B4DA2] hover:bg-[#EAF2FC] text-xs font-extrabold cursor-pointer"
            >
              <ImageIcon className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Maktaba ya Midia' : 'Media Library'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                exportBackupJson();
                onNotify(lang === 'sw' ? 'Nakala ya akiba (JSON) imepakuliwa.' : 'Backup exported.');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-xs font-extrabold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'sw' ? 'Pakua Akiba' : 'Export Backup'}</span>
            </button>
          </div>
        </div>

        {/* Active Panel Body */}
        <div className="flex-1 p-5 sm:p-8 max-w-[1280px] w-full space-y-6">
          {/* ======================= DASHBOARD ======================= */}
          {tab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: lang === 'sw' ? 'Habari & Makala' : 'Articles', count: content.news.length, target: 'news' as AdminTab, color: 'border-t-[#0B4DA2]' },
                  { label: lang === 'sw' ? 'Machapisho (PDF)' : 'Publications', count: content.publications.length, target: 'publications' as AdminTab, color: 'border-t-[#FFD11A]' },
                  { label: lang === 'sw' ? 'Huduma Zetu' : 'Services', count: content.services.length, target: 'services' as AdminTab, color: 'border-t-[#00A35A]' },
                  { label: lang === 'sw' ? 'Maktaba ya Midia' : 'Media Files', count: mediaLibrary.length, target: 'media' as AdminTab, color: 'border-t-[#1256B5]' },
                ].map((stat) => (
                  <button
                    key={stat.target}
                    type="button"
                    onClick={() => switchTab(stat.target)}
                    className={`p-5 bg-white rounded-xl border border-slate-200 border-t-4 ${stat.color} text-left shadow-xs hover:shadow-md transition-all cursor-pointer`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-extrabold text-[#0B4DA2] tabular-nums mt-1">
                      {stat.count}
                    </p>
                  </button>
                ))}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Vitendo vya Haraka vya Kuchapisha' : 'Quick Publish Actions'}
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      switchTab('news');
                      setEditingNews(createBlankNews());
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B4DA2] text-white text-sm font-bold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{lang === 'sw' ? 'Chapisha Habari Mpya' : 'New Article'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      switchTab('publications');
                      setEditingPub(createBlankPub());
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00A35A] text-white text-sm font-bold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{lang === 'sw' ? 'Pakia Chapisho la PDF' : 'Add PDF Publication'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      switchTab('notices');
                      setEditingNotice(createBlankNotice());
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFD11A] text-[#0B3E87] text-sm font-extrabold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{lang === 'sw' ? 'Toa Tangazo / Zabuni' : 'New Notice'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 text-sm font-bold cursor-pointer hover:bg-slate-50"
                  >
                    <ImageIcon className="w-4 h-4 text-[#0B4DA2]" />
                    <span>{lang === 'sw' ? 'Pakia Picha (Ubora wa Asili)' : 'Upload Media'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
                <div className="space-y-1">
                  <p className="text-sm font-extrabold text-[#0B4DA2]">
                    {lang === 'sw' ? 'Hifadhi ya Midia & Mfumo' : 'Local Media & Storage'}
                  </p>
                  <p className="text-xs text-slate-600">
                    {mediaLibrary.length} {lang === 'sw' ? 'faili' : 'files'} ({formatBytes(totalMediaBytes)}) ·{' '}
                    {lang === 'sw' ? 'Imesasishwa:' : 'Last saved:'}{' '}
                    {new Date(content.updatedAt).toLocaleString()}
                  </p>
                </div>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold cursor-pointer self-start md:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'sw' ? 'Rejesha Data za Awali' : 'Reset to Defaults'}</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        void resetAllContent().then(() => {
                          setConfirmReset(false);
                          onNotify(
                            lang === 'sw' ? 'Taarifa za awali zimerejeshwa.' : 'Defaults restored.'
                          );
                        });
                      }}
                      className="px-3.5 py-2 rounded-lg bg-red-600 text-white text-xs font-extrabold cursor-pointer"
                    >
                      {lang === 'sw' ? 'Ndiyo, Rejesha' : 'Yes, Reset'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ======================= SITE SETTINGS ======================= */}
          {tab === 'site' && <SiteSettingsEditor lang={lang} onNotify={onNotify} />}

          {/* ======================= ABOUT EIMATECH ======================= */}
          {tab === 'about' && <AboutSectionEditor lang={lang} onNotify={onNotify} />}

          {/* ======================= STATS & REPORTS ======================= */}
          {tab === 'stats' && (
            <StatsReportsEditor
              lang={lang}
              onPreviewDoc={(doc) => setPreviewDoc(doc)}
              onNotify={onNotify}
            />
          )}

          {/* ======================= OFFICES & FAQS ======================= */}
          {tab === 'contact' && <ContactFaqsEditor lang={lang} onNotify={onNotify} />}

          {/* ======================= MEDIA LIBRARY ======================= */}
          {tab === 'media' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                    {lang === 'sw'
                      ? 'Maktaba ya Picha na Nyaraka (PDF)'
                      : 'Images & PDF Media Library'}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {lang === 'sw'
                      ? 'Picha zote zinahifadhiwa kwa ubora wake wa asili bila kupunguzwa. Nyaraka ni PDF (.pdf) pekee.'
                      : 'Images are stored at 100% original quality without resizing. Documents are PDF-only.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMediaModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'sw' ? 'Fungua Kipakiaji (WordPress)' : 'Add New / Manage'}</span>
                </button>
              </div>

              {mediaLibrary.length === 0 ? (
                <div className="p-12 border-2 border-dashed border-slate-200 rounded-xl text-center space-y-3">
                  <ImageIcon className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-sm font-semibold text-slate-600">
                    {lang === 'sw'
                      ? 'Bado hujapakia picha au PDF. Bofya "Fungua Kipakiaji" kuanza.'
                      : 'No uploaded files yet. Click "Add New / Manage" to upload.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
                  {mediaLibrary.map((asset) => (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => setMediaModalOpen(true)}
                      className="rounded-lg border border-slate-200 overflow-hidden bg-[#F8FAFC] hover:border-[#0B4DA2] transition-all text-left cursor-pointer"
                    >
                      <div className="aspect-square flex items-center justify-center bg-slate-100 p-2">
                        {asset.kind === 'image' ? (
                          <MediaImage
                            src={toMediaUri(asset.id)}
                            alt={asset.alt || asset.title}
                            className="max-w-full max-h-full object-contain"
                          />
                        ) : (
                          <FileText className="w-12 h-12 text-red-600" />
                        )}
                      </div>
                      <div className="p-2.5 bg-white border-t border-slate-100">
                        <p className="text-xs font-bold text-slate-800 truncate">{asset.name}</p>
                        <p className="font-mono text-[10px] text-slate-500">
                          {asset.kind.toUpperCase()} · {formatBytes(asset.size)}
                          {asset.width ? ` · ${asset.width}×${asset.height}` : ''}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ======================= HERO SLIDES ======================= */}
          {tab === 'slides' && (
            <div className="space-y-5">
              {!editingSlide ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-slate-600">
                      {lang === 'sw'
                        ? 'Dhibiti picha kubwa za juu (Hero Slider) zinazoonekana ukurasa wa mwanzo.'
                        : 'Manage homepage hero banner slides.'}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingSlide({
                          id: `slide-${Date.now()}`,
                          kicker: { sw: content.site.companyName, en: content.site.companyName },
                          title: { sw: '', en: '' },
                          description: { sw: '', en: '' },
                          primaryCta: { label: { sw: 'Huduma Zetu', en: 'Services' }, action: 'scroll', target: 'huduma' },
                          secondaryCta: { label: { sw: 'Wasiliana Nasi', en: 'Contact Us' }, action: 'contact', target: 'contact' },
                          image: '',
                          imageAlt: { sw: '', en: '' },
                          accentColor: '#FFD11A',
                          published: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Ongeza Slaidi' : 'New Slide'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {content.slides.map((slide) => (
                      <div key={slide.id} className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-center shadow-xs">
                        <div className="w-full sm:w-44 aspect-[16/9] rounded-lg overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center">
                          <MediaImage src={slide.image} alt={slide.imageAlt[lang]} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            <StatusBadge published={slide.published !== false} lang={lang} />
                            <span className="text-xs font-bold text-[#1256B5]">{slide.kicker[lang]}</span>
                          </div>
                          <h4 className="text-base font-extrabold text-[#0B4DA2] truncate">
                            {slide.title[lang] || '(Bila kichwa)'}
                          </h4>
                          <p className="text-xs text-slate-600 line-clamp-2">{slide.description[lang]}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingSlide({ ...slide })}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>{lang === 'sw' ? 'Hariri' : 'Edit'}</span>
                          </button>
                          <ConfirmDeleteButton
                            lang={lang}
                            onConfirm={() => {
                              updateContent((prev) => ({
                                ...prev,
                                slides: prev.slides.filter((s) => s.id !== slide.id),
                              }));
                              onNotify(lang === 'sw' ? 'Slaidi imefutwa.' : 'Slide deleted.');
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                      {lang === 'sw' ? 'Hariri Slaidi Kuu' : 'Edit Hero Slide'}
                    </h3>
                    <button type="button" onClick={() => setEditingSlide(null)} className="p-1.5 rounded hover:bg-slate-100 cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <ImagePickerField
                    lang={lang}
                    label={lang === 'sw' ? 'Picha ya Slaidi (Ubora wa Asili)' : 'Slide Image'}
                    value={editingSlide.image}
                    onChange={(src, asset) =>
                      setEditingSlide({
                        ...editingSlide,
                        image: src,
                        imageAlt: asset?.alt
                          ? { sw: asset.alt, en: asset.alt }
                          : editingSlide.imageAlt,
                      })
                    }
                    onNotify={onNotify}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField label="Kicker (SW)" value={editingSlide.kicker.sw} onChange={(v) => setEditingSlide({ ...editingSlide, kicker: { ...editingSlide.kicker, sw: v } })} />
                    <TextField label="Kicker (EN)" value={editingSlide.kicker.en} onChange={(v) => setEditingSlide({ ...editingSlide, kicker: { ...editingSlide.kicker, en: v } })} />
                    <TextField label="Kichwa (SW)" value={editingSlide.title.sw} onChange={(v) => setEditingSlide({ ...editingSlide, title: { ...editingSlide.title, sw: v } })} />
                    <TextField label="Title (EN)" value={editingSlide.title.en} onChange={(v) => setEditingSlide({ ...editingSlide, title: { ...editingSlide.title, en: v } })} />
                    <TextAreaField label="Maelezo (SW)" value={editingSlide.description.sw} onChange={(v) => setEditingSlide({ ...editingSlide, description: { ...editingSlide.description, sw: v } })} />
                    <TextAreaField label="Description (EN)" value={editingSlide.description.en} onChange={(v) => setEditingSlide({ ...editingSlide, description: { ...editingSlide.description, en: v } })} />
                  </div>
                  <PublishToggle
                    published={editingSlide.published !== false}
                    lang={lang}
                    onChange={(val) => setEditingSlide({ ...editingSlide, published: val })}
                  />
                  <div className="flex justify-end gap-2 pt-2">
                    <button type="button" onClick={() => setEditingSlide(null)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-bold cursor-pointer">
                      {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateContent((prev) => {
                          const exists = prev.slides.some((s) => s.id === editingSlide.id);
                          return {
                            ...prev,
                            slides: exists
                              ? prev.slides.map((s) => (s.id === editingSlide.id ? editingSlide : s))
                              : [editingSlide, ...prev.slides],
                          };
                        });
                        setEditingSlide(null);
                        onNotify(lang === 'sw' ? 'Slaidi imehifadhiwa na kuchapishwa.' : 'Slide saved.');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Hifadhi Slaidi' : 'Save Slide'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================= SERVICES ======================= */}
          {tab === 'services' && (
            <div className="space-y-5">
              {!editingService ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SearchInput value={search} onChange={setSearch} lang={lang} />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingService({
                          id: `srv-${Date.now()}`,
                          iconKey: 'globe',
                          title: { sw: '', en: '' },
                          shortDesc: { sw: '', en: '' },
                          category: { sw: 'Huduma', en: 'Service' },
                          accentBg: 'bg-blue-50',
                          accentText: 'text-blue-700',
                          portalLabel: { sw: 'Fungua Huduma', en: 'Open Service' },
                          portalUrl: '#',
                          fullDesc: { sw: '', en: '' },
                          highlights: { sw: [], en: [] },
                          shortcodeOrContact: content.site.hotline,
                          feeNote: { sw: '', en: '' },
                          published: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Ongeza Huduma' : 'New Service'}</span>
                    </button>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 shadow-xs">
                    {content.services
                      .filter((s) => !q || s.title[lang].toLowerCase().includes(q))
                      .map((service) => (
                        <div key={service.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-0.5">
                              <StatusBadge published={service.published !== false} lang={lang} />
                              <span className="text-xs font-bold text-[#1256B5]">{service.category[lang]}</span>
                            </div>
                            <h4 className="text-base font-extrabold text-[#0B4DA2]">{service.title[lang]}</h4>
                            <p className="text-xs text-slate-600 line-clamp-1">{service.shortDesc[lang]}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingService({ ...service })}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>{lang === 'sw' ? 'Hariri' : 'Edit'}</span>
                            </button>
                            <ConfirmDeleteButton
                              lang={lang}
                              onConfirm={() => {
                                updateContent((prev) => ({
                                  ...prev,
                                  services: prev.services.filter((s) => s.id !== service.id),
                                }));
                                onNotify(lang === 'sw' ? 'Huduma imefutwa.' : 'Service deleted.');
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                      {lang === 'sw' ? 'Hariri Huduma' : 'Edit Service'}
                    </h3>
                    <button type="button" onClick={() => setEditingService(null)} className="p-1.5 rounded hover:bg-slate-100 cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <ImagePickerField
                    lang={lang}
                    label={lang === 'sw' ? 'Picha ya Huduma (Hiari — Ubora wa Asili)' : 'Service Image (Optional)'}
                    value={editingService.image ?? ''}
                    onChange={(src) => setEditingService({ ...editingService, image: src })}
                    onNotify={onNotify}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField label="Jina (SW)" value={editingService.title.sw} onChange={(v) => setEditingService({ ...editingService, title: { ...editingService.title, sw: v } })} />
                    <TextField label="Title (EN)" value={editingService.title.en} onChange={(v) => setEditingService({ ...editingService, title: { ...editingService.title, en: v } })} />
                    <TextField label="Kategoria (SW)" value={editingService.category.sw} onChange={(v) => setEditingService({ ...editingService, category: { ...editingService.category, sw: v } })} />
                    <TextField label="Mawasiliano / Namba Fupi" value={editingService.shortcodeOrContact} onChange={(v) => setEditingService({ ...editingService, shortcodeOrContact: v })} />
                    <TextAreaField label="Maelezo Mafupi (SW)" rows={2} value={editingService.shortDesc.sw} onChange={(v) => setEditingService({ ...editingService, shortDesc: { ...editingService.shortDesc, sw: v } })} />
                    <TextAreaField label="Short Description (EN)" rows={2} value={editingService.shortDesc.en} onChange={(v) => setEditingService({ ...editingService, shortDesc: { ...editingService.shortDesc, en: v } })} />
                    <TextAreaField label="Maelezo Kamili (SW)" rows={3} value={editingService.fullDesc.sw} onChange={(v) => setEditingService({ ...editingService, fullDesc: { ...editingService.fullDesc, sw: v } })} />
                    <TextAreaField label="Full Description (EN)" rows={3} value={editingService.fullDesc.en} onChange={(v) => setEditingService({ ...editingService, fullDesc: { ...editingService.fullDesc, en: v } })} />
                  </div>
                  <PublishToggle
                    published={editingService.published !== false}
                    lang={lang}
                    onChange={(val) => setEditingService({ ...editingService, published: val })}
                  />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingService(null)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-bold cursor-pointer">
                      {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateContent((prev) => {
                          const exists = prev.services.some((s) => s.id === editingService.id);
                          return {
                            ...prev,
                            services: exists
                              ? prev.services.map((s) => (s.id === editingService.id ? editingService : s))
                              : [editingService, ...prev.services],
                          };
                        });
                        setEditingService(null);
                        onNotify(lang === 'sw' ? 'Huduma imehifadhiwa.' : 'Service saved.');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Hifadhi Huduma' : 'Save Service'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================= NEWS & ARTICLES ======================= */}
          {tab === 'news' && (
            <div className="space-y-5">
              {!editingNews ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SearchInput value={search} onChange={setSearch} lang={lang} />
                    <button
                      type="button"
                      onClick={() => setEditingNews(createBlankNews())}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Chapisha Habari Mpya' : 'New Article'}</span>
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 shadow-xs">
                    {content.news
                      .filter((n) => !q || n.title[lang].toLowerCase().includes(q))
                      .map((article) => (
                        <div key={article.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                          <div className="w-full sm:w-28 h-20 rounded-lg overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center">
                            <MediaImage src={article.image} alt={article.imageAlt[lang]} className="w-full h-full object-contain" />
                          </div>
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <StatusBadge published={article.published !== false} lang={lang} />
                              <span className="text-xs font-bold text-[#1256B5]">{article.category[lang]}</span>
                              <span className="font-mono text-xs text-slate-500">{article.date}</span>
                            </div>
                            <h4 className="text-base font-extrabold text-[#0B4DA2] line-clamp-1">
                              {article.title[lang]}
                            </h4>
                            <p className="text-xs text-slate-600 line-clamp-1">{article.excerpt[lang]}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((prev) => ({
                                  ...prev,
                                  news: prev.news.map((n) =>
                                    n.id === article.id ? { ...n, published: n.published === false } : n
                                  ),
                                }))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer hover:bg-slate-50"
                              title={article.published === false ? 'Chapisha' : 'Fanya Rasimu'}
                            >
                              {article.published === false ? <Eye className="w-3.5 h-3.5 text-[#00A35A]" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                            <ShareMenuButton
                              lang={lang}
                              title={article.title[lang]}
                              hashPath={`#/habari/${getArticleSlug(article)}`}
                              onNotify={onNotify}
                            />
                            <button
                              type="button"
                              onClick={() => setEditingNews({ ...article })}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>{lang === 'sw' ? 'Hariri' : 'Edit'}</span>
                            </button>
                            <ConfirmDeleteButton
                              lang={lang}
                              onConfirm={() => {
                                updateContent((prev) => ({
                                  ...prev,
                                  news: prev.news.filter((n) => n.id !== article.id),
                                }));
                                onNotify(lang === 'sw' ? 'Habari imefutwa.' : 'Article deleted.');
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                      {lang === 'sw' ? 'Mhariri wa Habari & Makala' : 'Article Editor'}
                    </h3>
                    <button type="button" onClick={() => setEditingNews(null)} className="p-1.5 rounded hover:bg-slate-100 cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <ImagePickerField
                    lang={lang}
                    label={lang === 'sw' ? 'Picha Kuu ya Habari (Featured Image — Ubora wa Asili)' : 'Featured Image'}
                    value={editingNews.image}
                    onChange={(src, asset) =>
                      setEditingNews({
                        ...editingNews,
                        image: src,
                        imageAlt: asset?.alt
                          ? { sw: asset.alt, en: asset.alt }
                          : editingNews.imageAlt,
                      })
                    }
                    onNotify={onNotify}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <TextField label="Tarehe" value={editingNews.date} onChange={(v) => setEditingNews({ ...editingNews, date: v })} />
                    <label className="block space-y-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        {lang === 'sw' ? 'Aina' : 'Kind'}
                      </span>
                      <select
                        value={editingNews.kind ?? 'news'}
                        onChange={(e) =>
                          setEditingNews({ ...editingNews, kind: e.target.value as 'news' | 'press' | 'event' })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                      >
                        <option value="news">{lang === 'sw' ? 'Habari' : 'News'}</option>
                        <option value="press">{lang === 'sw' ? 'Taarifa kwa Vyombo vya Habari' : 'Press Release'}</option>
                        <option value="event">{lang === 'sw' ? 'Tukio' : 'Event'}</option>
                      </select>
                    </label>
                    <TextField label="Kategoria (SW)" value={editingNews.category.sw} onChange={(v) => setEditingNews({ ...editingNews, category: { ...editingNews.category, sw: v } })} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField label="Kichwa cha Habari (SW)" value={editingNews.title.sw} onChange={(v) => setEditingNews({ ...editingNews, title: { ...editingNews.title, sw: v } })} />
                    <TextField label="Headline (EN)" value={editingNews.title.en} onChange={(v) => setEditingNews({ ...editingNews, title: { ...editingNews.title, en: v } })} />
                    <TextAreaField label="Muhtasari (SW)" rows={2} value={editingNews.excerpt.sw} onChange={(v) => setEditingNews({ ...editingNews, excerpt: { ...editingNews.excerpt, sw: v } })} />
                    <TextAreaField label="Excerpt (EN)" rows={2} value={editingNews.excerpt.en} onChange={(v) => setEditingNews({ ...editingNews, excerpt: { ...editingNews.excerpt, en: v } })} />
                    <TextAreaField
                      label="Maudhui Kamili — Aya moja kwa kila mstari (SW)"
                      rows={6}
                      value={editingNews.body.sw.join('\n\n')}
                      onChange={(v) => setEditingNews({ ...editingNews, body: { ...editingNews.body, sw: v.split(/\n{2,}/).filter(Boolean) } })}
                    />
                    <TextAreaField
                      label="Full Article Body — Separate paragraphs (EN)"
                      rows={6}
                      value={editingNews.body.en.join('\n\n')}
                      onChange={(v) => setEditingNews({ ...editingNews, body: { ...editingNews.body, en: v.split(/\n{2,}/).filter(Boolean) } })}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
                    <PublishToggle
                      published={editingNews.published !== false}
                      lang={lang}
                      onChange={(val) => setEditingNews({ ...editingNews, published: val })}
                    />
                    <div className="flex items-center gap-2">
                      <ShareMenuButton
                        lang={lang}
                        title={editingNews.title[lang]}
                        hashPath={`#/habari/${getArticleSlug(editingNews)}`}
                        onNotify={onNotify}
                      />
                      <button type="button" onClick={() => setEditingNews(null)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-bold cursor-pointer">
                        {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!editingNews.title.sw.trim()) {
                            onNotify(lang === 'sw' ? 'Tafadhali weka kichwa cha habari.' : 'Enter a headline.');
                            return;
                          }
                          const slug =
                            editingNews.slug ||
                            editingNews.title.sw
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, '-')
                              .replace(/^-|-$/g, '') ||
                            editingNews.id;
                          const finalItem: NewsItem = {
                            ...editingNews,
                            slug,
                            title: {
                              sw: editingNews.title.sw,
                              en: editingNews.title.en || editingNews.title.sw,
                            },
                            excerpt: {
                              sw: editingNews.excerpt.sw,
                              en: editingNews.excerpt.en || editingNews.excerpt.sw,
                            },
                            body: {
                              sw: editingNews.body.sw,
                              en: editingNews.body.en.length > 0 ? editingNews.body.en : editingNews.body.sw,
                            },
                          };
                          updateContent((prev) => {
                            const exists = prev.news.some((n) => n.id === finalItem.id);
                            return {
                              ...prev,
                              news: exists
                                ? prev.news.map((n) => (n.id === finalItem.id ? finalItem : n))
                                : [finalItem, ...prev.news],
                            };
                          });
                          setEditingNews(null);
                          onNotify(lang === 'sw' ? 'Habari imehifadhiwa!' : 'Article saved!');
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>{lang === 'sw' ? 'Chapisha / Hifadhi' : 'Save & Publish'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================= NOTICES & TENDERS ======================= */}
          {tab === 'notices' && (
            <div className="space-y-5">
              {!editingNotice ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SearchInput value={search} onChange={setSearch} lang={lang} />
                    <button
                      type="button"
                      onClick={() => setEditingNotice(createBlankNotice())}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Ongeza Tangazo' : 'New Notice'}</span>
                    </button>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 shadow-xs">
                    {content.notices
                      .filter((n) => !q || n.title[lang].toLowerCase().includes(q))
                      .map((notice) => (
                        <div key={notice.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-0.5">
                              <StatusBadge published={notice.published !== false} lang={lang} />
                              <span className="font-mono text-xs font-bold text-[#1256B5]">{notice.refNumber}</span>
                              {notice.pdfMediaId && <CheckCircle2 className="w-3.5 h-3.5 text-[#00A35A]" />}
                            </div>
                            <h4 className="text-base font-extrabold text-[#0B4DA2]">{notice.title[lang]}</h4>
                            <p className="text-xs text-slate-600 line-clamp-1">{notice.summary[lang]}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingNotice({ ...notice })}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>{lang === 'sw' ? 'Hariri' : 'Edit'}</span>
                            </button>
                            <ConfirmDeleteButton
                              lang={lang}
                              onConfirm={() => {
                                updateContent((prev) => ({
                                  ...prev,
                                  notices: prev.notices.filter((n) => n.id !== notice.id),
                                }));
                                onNotify(lang === 'sw' ? 'Tangazo limefutwa.' : 'Notice deleted.');
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                      {lang === 'sw' ? 'Hariri Tangazo / Leseni / Zabuni' : 'Edit Notice / Tender'}
                    </h3>
                    <button type="button" onClick={() => setEditingNotice(null)} className="p-1.5 rounded hover:bg-slate-100 cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Aina</span>
                      <select
                        value={editingNotice.type}
                        onChange={(e) => setEditingNotice({ ...editingNotice, type: e.target.value as NoticeItem['type'] })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                      >
                        <option value="notices">Taarifa kwa Umma</option>
                        <option value="licenses">Maombi ya Leseni</option>
                        <option value="tenders">Zabuni</option>
                      </select>
                    </label>
                    <TextField label="Namba ya Kumbukumbu" value={editingNotice.refNumber} onChange={(v) => setEditingNotice({ ...editingNotice, refNumber: v })} />
                    <TextField label="Tarehe" value={editingNotice.date} onChange={(v) => setEditingNotice({ ...editingNotice, date: v })} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField label="Kichwa (SW)" value={editingNotice.title.sw} onChange={(v) => setEditingNotice({ ...editingNotice, title: { ...editingNotice.title, sw: v } })} />
                    <TextField label="Title (EN)" value={editingNotice.title.en} onChange={(v) => setEditingNotice({ ...editingNotice, title: { ...editingNotice.title, en: v } })} />
                    <TextAreaField label="Muhtasari (SW)" value={editingNotice.summary.sw} onChange={(v) => setEditingNotice({ ...editingNotice, summary: { ...editingNotice.summary, sw: v } })} />
                    <TextAreaField label="Summary (EN)" value={editingNotice.summary.en} onChange={(v) => setEditingNotice({ ...editingNotice, summary: { ...editingNotice.summary, en: v } })} />
                  </div>
                  <PdfPickerField
                    lang={lang}
                    label={lang === 'sw' ? 'Ambatisha Nyaraka ya PDF (Hiari)' : 'Attach PDF Document (Optional)'}
                    pdfMediaId={editingNotice.pdfMediaId}
                    pdfFileName={editingNotice.pdfFileName}
                    fileSize={editingNotice.fileSize}
                    onNotify={onNotify}
                    onSelectPdf={(asset) =>
                      setEditingNotice({
                        ...editingNotice,
                        pdfMediaId: asset.id,
                        pdfFileName: asset.name,
                        fileSize: `${formatBytes(asset.size)} PDF`,
                      })
                    }
                    onClearPdf={() =>
                      setEditingNotice({ ...editingNotice, pdfMediaId: undefined, pdfFileName: undefined })
                    }
                    onPreviewPdf={() =>
                      setPreviewDoc({
                        id: editingNotice.id,
                        category: 'guidelines',
                        refCode: editingNotice.refNumber,
                        year: '2026',
                        date: editingNotice.date,
                        title: editingNotice.title,
                        summary: editingNotice.summary,
                        fileSize: editingNotice.fileSize,
                        format: 'PDF',
                        pdfMediaId: editingNotice.pdfMediaId,
                        pdfFileName: editingNotice.pdfFileName,
                      })
                    }
                  />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingNotice(null)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-bold cursor-pointer">
                      {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateContent((prev) => {
                          const exists = prev.notices.some((n) => n.id === editingNotice.id);
                          return {
                            ...prev,
                            notices: exists
                              ? prev.notices.map((n) => (n.id === editingNotice.id ? editingNotice : n))
                              : [editingNotice, ...prev.notices],
                          };
                        });
                        setEditingNotice(null);
                        onNotify(lang === 'sw' ? 'Tangazo limehifadhiwa.' : 'Notice saved.');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Hifadhi Tangazo' : 'Save Notice'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================= PUBLICATIONS (PDF) ======================= */}
          {tab === 'publications' && (
            <div className="space-y-5">
              {!editingPub ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SearchInput value={search} onChange={setSearch} lang={lang} />
                    <button
                      type="button"
                      onClick={() => setEditingPub(createBlankPub())}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Ongeza Chapisho (PDF)' : 'New Publication'}</span>
                    </button>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 shadow-xs">
                    {content.publications
                      .filter((d) => !q || d.title[lang].toLowerCase().includes(q) || d.refCode.toLowerCase().includes(q))
                      .map((doc) => (
                        <div key={doc.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-0.5">
                              <StatusBadge published={doc.published !== false} lang={lang} />
                              <span className="font-mono text-xs font-bold text-[#1256B5]">{doc.refCode}</span>
                              <span className="text-xs text-slate-500">{doc.fileSize}</span>
                              {doc.pdfMediaId && (
                                <span className="text-[10px] font-extrabold text-[#008546] bg-[#00A35A]/10 px-2 py-0.5 rounded-full">
                                  PDF HALISI
                                </span>
                              )}
                            </div>
                            <h4 className="text-base font-extrabold text-[#0B4DA2]">{doc.title[lang]}</h4>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setPreviewDoc(doc)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{lang === 'sw' ? 'Tazama' : 'View'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingPub({ ...doc })}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>{lang === 'sw' ? 'Hariri' : 'Edit'}</span>
                            </button>
                            <ConfirmDeleteButton
                              lang={lang}
                              onConfirm={() => {
                                updateContent((prev) => ({
                                  ...prev,
                                  publications: prev.publications.filter((d) => d.id !== doc.id),
                                }));
                                onNotify(lang === 'sw' ? 'Chapisho limefutwa.' : 'Publication deleted.');
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                      {lang === 'sw' ? 'Hariri Chapisho (PDF Pekee)' : 'Edit Publication (PDF Only)'}
                    </h3>
                    <button type="button" onClick={() => setEditingPub(null)} className="p-1.5 rounded hover:bg-slate-100 cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Kategoria</span>
                      <select
                        value={editingPub.category}
                        onChange={(e) => setEditingPub({ ...editingPub, category: e.target.value as PublicationCategory })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                      >
                        <option value="plans">Mipango ya Sekta</option>
                        <option value="reports">Ripoti za Mwaka & Maalum</option>
                        <option value="guidelines">Miongozo & Mikakati</option>
                        <option value="magazine">The Regulator Magazine</option>
                      </select>
                    </label>
                    <TextField label="Ref Code" value={editingPub.refCode} onChange={(v) => setEditingPub({ ...editingPub, refCode: v })} />
                    <TextField label="Tarehe" value={editingPub.date} onChange={(v) => setEditingPub({ ...editingPub, date: v })} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField label="Jina la Waraka (SW)" value={editingPub.title.sw} onChange={(v) => setEditingPub({ ...editingPub, title: { ...editingPub.title, sw: v } })} />
                    <TextField label="Title (EN)" value={editingPub.title.en} onChange={(v) => setEditingPub({ ...editingPub, title: { ...editingPub.title, en: v } })} />
                    <TextAreaField label="Muhtasari (SW)" value={editingPub.summary.sw} onChange={(v) => setEditingPub({ ...editingPub, summary: { ...editingPub.summary, sw: v } })} />
                    <TextAreaField label="Summary (EN)" value={editingPub.summary.en} onChange={(v) => setEditingPub({ ...editingPub, summary: { ...editingPub.summary, en: v } })} />
                  </div>
                  <PdfPickerField
                    lang={lang}
                    label={lang === 'sw' ? 'Faili la Chapisho (PDF Pekee)' : 'Publication Document (PDF Only)'}
                    pdfMediaId={editingPub.pdfMediaId}
                    pdfFileName={editingPub.pdfFileName}
                    fileSize={editingPub.fileSize}
                    onNotify={onNotify}
                    onSelectPdf={(asset) =>
                      setEditingPub({
                        ...editingPub,
                        pdfMediaId: asset.id,
                        pdfFileName: asset.name,
                        fileSize: formatBytes(asset.size),
                        format: 'PDF',
                      })
                    }
                    onClearPdf={() =>
                      setEditingPub({ ...editingPub, pdfMediaId: undefined, pdfFileName: undefined })
                    }
                    onPreviewPdf={() => setPreviewDoc(editingPub)}
                  />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingPub(null)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-bold cursor-pointer">
                      {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateContent((prev) => {
                          const exists = prev.publications.some((d) => d.id === editingPub.id);
                          return {
                            ...prev,
                            publications: exists
                              ? prev.publications.map((d) => (d.id === editingPub.id ? editingPub : d))
                              : [editingPub, ...prev.publications],
                          };
                        });
                        setEditingPub(null);
                        onNotify(lang === 'sw' ? 'Chapisho limehifadhiwa.' : 'Publication saved.');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Hifadhi Chapisho' : 'Save Publication'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================= LAWS & GUIDELINES (PDF) ======================= */}
          {tab === 'laws' && (
            <div className="space-y-5">
              {!editingLaw ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SearchInput value={search} onChange={setSearch} lang={lang} />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingLaw({
                          id: `law-${Date.now()}`,
                          category: 'guidelines',
                          refNumber: `ET/LAW/${new Date().getFullYear()}`,
                          year: String(new Date().getFullYear()),
                          title: { sw: '', en: '' },
                          summary: { sw: '', en: '' },
                          fileSize: 'PDF',
                          published: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Ongeza Sheria / Mwongozo' : 'New Law / Guide'}</span>
                    </button>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 shadow-xs">
                    {content.laws
                      .filter((l) => !q || l.title[lang].toLowerCase().includes(q))
                      .map((law) => (
                        <div key={law.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-0.5">
                              <StatusBadge published={law.published !== false} lang={lang} />
                              <span className="font-mono text-xs font-bold text-[#1256B5]">{law.refNumber}</span>
                              {law.pdfMediaId && <CheckCircle2 className="w-3.5 h-3.5 text-[#00A35A]" />}
                            </div>
                            <h4 className="text-base font-extrabold text-[#0B4DA2]">{law.title[lang]}</h4>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingLaw({ ...law })}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>{lang === 'sw' ? 'Hariri' : 'Edit'}</span>
                            </button>
                            <ConfirmDeleteButton
                              lang={lang}
                              onConfirm={() => {
                                updateContent((prev) => ({
                                  ...prev,
                                  laws: prev.laws.filter((l) => l.id !== law.id),
                                }));
                                onNotify(lang === 'sw' ? 'Sheria imefutwa.' : 'Law deleted.');
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0B4DA2]">
                      {lang === 'sw' ? 'Hariri Sheria / Mwongozo (PDF)' : 'Edit Law / Guideline (PDF)'}
                    </h3>
                    <button type="button" onClick={() => setEditingLaw(null)} className="p-1.5 rounded hover:bg-slate-100 cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Kategoria</span>
                      <select
                        value={editingLaw.category}
                        onChange={(e) => setEditingLaw({ ...editingLaw, category: e.target.value as LawDocument['category'] })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                      >
                        <option value="acts">Sheria Kuu</option>
                        <option value="regulations">Kanuni</option>
                        <option value="guidelines">Miongozo</option>
                        <option value="technical">Viwango vya Kiufundi</option>
                      </select>
                    </label>
                    <TextField label="Ref Number" value={editingLaw.refNumber} onChange={(v) => setEditingLaw({ ...editingLaw, refNumber: v })} />
                    <TextField label="Mwaka" value={editingLaw.year} onChange={(v) => setEditingLaw({ ...editingLaw, year: v })} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField label="Jina (SW)" value={editingLaw.title.sw} onChange={(v) => setEditingLaw({ ...editingLaw, title: { ...editingLaw.title, sw: v } })} />
                    <TextField label="Title (EN)" value={editingLaw.title.en} onChange={(v) => setEditingLaw({ ...editingLaw, title: { ...editingLaw.title, en: v } })} />
                    <TextAreaField label="Muhtasari (SW)" value={editingLaw.summary.sw} onChange={(v) => setEditingLaw({ ...editingLaw, summary: { ...editingLaw.summary, sw: v } })} />
                    <TextAreaField label="Summary (EN)" value={editingLaw.summary.en} onChange={(v) => setEditingLaw({ ...editingLaw, summary: { ...editingLaw.summary, en: v } })} />
                  </div>
                  <PdfPickerField
                    lang={lang}
                    label={lang === 'sw' ? 'Faili la Sheria / Mwongozo (PDF Pekee)' : 'Law Document (PDF Only)'}
                    pdfMediaId={editingLaw.pdfMediaId}
                    pdfFileName={editingLaw.pdfFileName}
                    fileSize={editingLaw.fileSize}
                    onNotify={onNotify}
                    onSelectPdf={(asset) =>
                      setEditingLaw({
                        ...editingLaw,
                        pdfMediaId: asset.id,
                        pdfFileName: asset.name,
                        fileSize: `${formatBytes(asset.size)} PDF`,
                      })
                    }
                    onClearPdf={() =>
                      setEditingLaw({ ...editingLaw, pdfMediaId: undefined, pdfFileName: undefined })
                    }
                    onPreviewPdf={() =>
                      setPreviewDoc({
                        id: editingLaw.id,
                        category: 'guidelines',
                        refCode: editingLaw.refNumber,
                        year: editingLaw.year,
                        date: editingLaw.year,
                        title: editingLaw.title,
                        summary: editingLaw.summary,
                        fileSize: editingLaw.fileSize,
                        format: 'PDF',
                        pdfMediaId: editingLaw.pdfMediaId,
                        pdfFileName: editingLaw.pdfFileName,
                      })
                    }
                  />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingLaw(null)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-bold cursor-pointer">
                      {lang === 'sw' ? 'Ghairi' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateContent((prev) => {
                          const exists = prev.laws.some((l) => l.id === editingLaw.id);
                          return {
                            ...prev,
                            laws: exists
                              ? prev.laws.map((l) => (l.id === editingLaw.id ? editingLaw : l))
                              : [editingLaw, ...prev.laws],
                          };
                        });
                        setEditingLaw(null);
                        onNotify(lang === 'sw' ? 'Sheria / Mwongozo umehifadhiwa.' : 'Saved.');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B4DA2] text-white text-sm font-extrabold cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{lang === 'sw' ? 'Hifadhi' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {mediaModalOpen && (
        <MediaLibraryModal
          lang={lang}
          mode="all"
          onClose={() => setMediaModalOpen(false)}
          onNotify={onNotify}
        />
      )}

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

function StatusBadge({ published, lang }: { published: boolean; lang: Language }) {
  return published ? (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#00A35A]/12 text-[#008546]">
      {lang === 'sw' ? 'IMECHAPISHWA' : 'PUBLISHED'}
    </span>
  ) : (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">
      {lang === 'sw' ? 'RASIMU' : 'DRAFT'}
    </span>
  );
}

function PublishToggle({
  published,
  lang,
  onChange,
}: {
  published: boolean;
  lang: Language;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={published}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 accent-[#0B4DA2]"
      />
      <span className="text-sm font-bold text-slate-700">
        {published
          ? lang === 'sw'
            ? 'Imechapishwa kwenye tovuti'
            : 'Published on live website'
          : lang === 'sw'
          ? 'Hifadhi kama Rasimu (Haijaonekana kwa umma)'
          : 'Save as Draft (Hidden from public)'}
      </span>
    </label>
  );
}

function SearchInput({
  value,
  onChange,
  lang,
}: {
  value: string;
  onChange: (v: string) => void;
  lang: Language;
}) {
  return (
    <div className="relative w-full sm:w-72">
      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={lang === 'sw' ? 'Tafuta...' : 'Search...'}
        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg bg-white text-sm focus:outline-none focus:border-[#0B4DA2]"
      />
    </div>
  );
}

function createBlankNews(): NewsItem {
  return {
    id: `news-${Date.now()}`,
    date: new Date().toLocaleDateString('sw-TZ'),
    category: { sw: 'Habari', en: 'News' },
    title: { sw: '', en: '' },
    excerpt: { sw: '', en: '' },
    body: { sw: [''], en: [''] },
    image: '',
    imageAlt: { sw: '', en: '' },
    author: { sw: 'Kitengo cha Mawasiliano', en: 'Communications Team' },
    readTime: { sw: 'Dakika 3', en: '3 min read' },
    kind: 'news',
    year: String(new Date().getFullYear()),
    published: true,
  };
}

function createBlankNotice(): NoticeItem {
  return {
    id: `notice-${Date.now()}`,
    type: 'notices',
    refNumber: `ET/NOT/${new Date().getFullYear()}/${Math.floor(Math.random() * 900 + 100)}`,
    date: new Date().toLocaleDateString('sw-TZ'),
    title: { sw: '', en: '' },
    summary: { sw: '', en: '' },
    fileSize: 'PDF',
    published: true,
  };
}

function createBlankPub(): PublicationDoc {
  return {
    id: `pub-${Date.now()}`,
    category: 'plans',
    subGroup: 'general',
    refCode: `ET/PUB/${new Date().getFullYear()}/${Math.floor(Math.random() * 900 + 100)}`,
    year: String(new Date().getFullYear()),
    date: new Date().toLocaleDateString('sw-TZ'),
    title: { sw: '', en: '' },
    summary: { sw: '', en: '' },
    fileSize: 'PDF',
    format: 'PDF',
    published: true,
  };
}
