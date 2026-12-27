import { useState, useRef, useEffect } from 'react';
import { Phone, Mail, Menu, X, ExternalLink, Search, Moon, Sun, Settings } from 'lucide-react';
import { Language, UI_COPY } from '../data/tcraData';
import { PageRoute, getNavLabel } from '../data/pagesData';
import { useCms } from '../context/CmsContext';
import { TcraEmblem, TanzaniaRibbon } from './Emblem';

interface HeaderProps {
  lang: Language;
  activePage: PageRoute;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenTool: (tool: 'imei' | 'license' | 'report') => void;
}

const PRIMARY_ROUTES: PageRoute[] = [
  'home',
  'about',
  'licensing',
  'laws',
  'research',
  'news',
];

function UkFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 rounded-full shrink-0 overflow-hidden shadow-xs"
      aria-hidden="true"
    >
      <rect width="24" height="24" fill="#012169" />
      <path d="M0 0 L24 24 M24 0 L0 24" stroke="#FFFFFF" strokeWidth="4.5" />
      <path d="M0 0 L24 24 M24 0 L0 24" stroke="#C8102E" strokeWidth="2" />
      <path d="M12 0 V24 M0 12 H24" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M12 0 V24 M0 12 H24" stroke="#C8102E" strokeWidth="3.2" />
    </svg>
  );
}

function TzFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 rounded-full shrink-0 overflow-hidden shadow-xs"
      aria-hidden="true"
    >
      <rect width="24" height="24" fill="#1EB53A" />
      <polygon points="0,24 24,0 24,24" fill="#00A3DD" />
      <line x1="-2" y1="26" x2="26" y2="-2" stroke="#FCD116" strokeWidth="7" />
      <line x1="-2" y1="26" x2="26" y2="-2" stroke="#000000" strokeWidth="4.2" />
    </svg>
  );
}

export function Header({
  lang,
  activePage,
  darkMode,
  onToggleDarkMode,
  onLanguageChange,
  onNavigate,
  onOpenTool,
}: HeaderProps) {
  const { content } = useCms();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const go = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#0D213B]" ref={navRef}>
      <TanzaniaRibbon />

      {/* Top Utility Bar — larger text + animated theme button + exact reference EN/SW capsule */}
      <div className="bg-gradient-to-r from-[#0E4DA2] via-[#1256B5] to-[#0E4DA2] text-white hidden sm:block">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0 text-[15px]">
            <a
              href={`tel:${content.site.hotline.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-[#FFD11A] transition-colors whitespace-nowrap shrink-0 font-mono tabular-nums font-semibold"
            >
              <Phone className="w-4 h-4 text-[#FFD11A]" />
              <span>{UI_COPY.hotlineLabel[lang]}: {content.site.hotline}</span>
            </a>
            <a
              href={`mailto:${content.site.email}`}
              className="hidden md:inline-flex items-center gap-2 hover:text-[#FFD11A] transition-colors whitespace-nowrap shrink-0 font-medium"
            >
              <Mail className="w-4 h-4 text-[#FFD11A]" />
              <span>{content.site.email}</span>
            </a>
          </div>

          {/* Right Controls: Contact + Admin CMS + Animated Theme Button + Exact EN/SW Capsule */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenTool('imei')}
              className="hidden lg:inline-block text-[14px] hover:text-[#FFD11A] transition-colors whitespace-nowrap cursor-pointer font-semibold"
            >
              {UI_COPY.verifyImei[lang]}
            </button>
            <span className="hidden lg:inline text-white/30" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => go('contact')}
              className={`hidden md:inline-block text-[14px] hover:text-[#FFD11A] transition-colors whitespace-nowrap cursor-pointer font-semibold ${
                activePage === 'contact' ? 'text-[#FFD11A]' : ''
              }`}
            >
              {UI_COPY.contact[lang]}
            </button>
            <button
              type="button"
              onClick={() => go('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-[#FFD11A] hover:text-[#0B3E87] text-white text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{lang === 'sw' ? 'Paneli' : 'Admin'}</span>
            </button>

            {/* Animated Moon / Sun Toggle Button matching uploaded image */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={
                darkMode
                  ? lang === 'sw'
                    ? 'Washa mwanga (Light mode)'
                    : 'Switch to light mode'
                  : lang === 'sw'
                  ? 'Washa giza (Dark mode)'
                  : 'Switch to dark mode'
              }
              title={
                darkMode
                  ? lang === 'sw'
                    ? 'Mwanga'
                    : 'Light Mode'
                  : lang === 'sw'
                  ? 'Giza'
                  : 'Dark Mode'
              }
              className="theme-btn-glow relative w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-all duration-200 cursor-pointer active:scale-95"
            >
              {darkMode ? (
                <Sun
                  key="sun"
                  className="w-5 h-5 text-[#FFD11A] animate-theme-icon"
                  fill="currentColor"
                />
              ) : (
                <Moon
                  key="moon"
                  className="w-5 h-5 text-white animate-theme-icon"
                  fill="currentColor"
                />
              )}
            </button>

            {/* Exact Pill Language Switcher matching uploaded image (EN / SW with circular flags) */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-full bg-white/12 border border-white/18 shadow-sm"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={lang === 'en'}
                className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[13px] font-extrabold tracking-wide transition-all duration-200 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#FFD11A] text-[#0B4DA2] shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <UkFlagIcon />
                <span>EN</span>
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('sw')}
                aria-pressed={lang === 'sw'}
                className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[13px] font-extrabold tracking-wide transition-all duration-200 cursor-pointer ${
                  lang === 'sw'
                    ? 'bg-[#FFD11A] text-[#0B4DA2] shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <TzFlagIcon />
                <span>SW</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Institutional Header — Larger, crisper typography */}
      <div
        className={`bg-white dark:bg-[#0D213B] border-b transition-shadow duration-200 ${
          scrolled
            ? 'border-slate-200 dark:border-slate-700/70 shadow-sm'
            : 'border-slate-200/90 dark:border-slate-700/50'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-22 flex items-center justify-between gap-4 lg:gap-6">
          {/* Zone 1: Emblem + Bigger Institutional Title */}
          <button
            type="button"
            onClick={() => go('home')}
            className="flex items-center gap-3.5 text-left shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256B5] rounded"
          >
            <TcraEmblem className="w-12 h-12 lg:w-14 lg:h-14 shrink-0" />
            <div className="leading-tight">
              <span className="block text-lg lg:text-[1.32rem] font-extrabold text-[#0B4DA2] dark:text-white tracking-tight whitespace-nowrap">
                {content.site.companyName}
              </span>
            </div>
          </button>

          {/* Zone 2: Single-line Bigger Multi-Page Navigation */}
          <nav
            className="hidden xl:flex items-center gap-6"
            aria-label={lang === 'sw' ? 'Menyu kuu' : 'Main navigation'}
          >
            {PRIMARY_ROUTES.map((route) => {
              const isActive = activePage === route;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => go(route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[16px] lg:text-[17px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#1256B5] dark:text-[#FFD11A] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-[#1256B5] dark:after:bg-[#FFD11A] after:rounded-full'
                      : 'text-slate-800 dark:text-slate-100 hover:text-[#1256B5] dark:hover:text-[#FFD11A]'
                  }`}
                >
                  {getNavLabel(route, lang)}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => go('licensing')}
              className="hidden lg:inline-flex items-center gap-2 px-5 py-3 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-[15px] font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <span>{UI_COPY.portalBtn[lang]}</span>
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenTool('license')}
              className="hidden sm:inline-flex lg:hidden items-center justify-center p-2.5 text-[#0B4DA2] dark:text-white hover:bg-[#EAF2FC] dark:hover:bg-white/10 rounded-md cursor-pointer"
              aria-label={UI_COPY.searchLicense[lang]}
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-300 dark:border-slate-600 text-[#0B4DA2] dark:text-white hover:bg-[#EAF2FC] dark:hover:bg-white/10 cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white dark:bg-[#0D213B] border-b border-slate-200 dark:border-slate-700 shadow-lg max-h-[82vh] overflow-y-auto animate-fade-in">
          <div className="max-w-[1440px] mx-auto px-4 py-4 space-y-1">
            {/* Mobile Theme + Flag Language Switcher */}
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200 dark:border-slate-700 sm:hidden">
              <button
                type="button"
                onClick={onToggleDarkMode}
                aria-label="Toggle theme"
                className="w-10 h-10 rounded-full bg-[#1256B5] text-white flex items-center justify-center cursor-pointer"
              >
                {darkMode ? (
                  <Sun key="m-sun" className="w-5 h-5 text-[#FFD11A] animate-theme-icon" fill="currentColor" />
                ) : (
                  <Moon key="m-moon" className="w-5 h-5 text-white animate-theme-icon" fill="currentColor" />
                )}
              </button>

              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#1256B5] shadow-sm">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                    lang === 'en' ? 'bg-[#FFD11A] text-[#0B4DA2]' : 'text-white'
                  }`}
                >
                  <UkFlagIcon />
                  <span>EN</span>
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('sw')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                    lang === 'sw' ? 'bg-[#FFD11A] text-[#0B4DA2]' : 'text-white'
                  }`}
                >
                  <TzFlagIcon />
                  <span>SW</span>
                </button>
              </div>
            </div>

            {([...PRIMARY_ROUTES, 'contact'] as PageRoute[]).map((route) => {
              const isActive = activePage === route;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => go(route)}
                  className={`w-full text-left py-3.5 px-3 rounded-md text-lg font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EAF2FC] dark:bg-white/10 text-[#1256B5] dark:text-[#FFD11A]'
                      : 'text-[#0B4DA2] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/5'
                  }`}
                >
                  {getNavLabel(route, lang)}
                </button>
              );
            })}

            <div className="pt-4 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTool('license');
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#1256B5] text-white text-base font-bold rounded-md cursor-pointer"
              >
                <span>{UI_COPY.portalBtn[lang]}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => go('contact')}
                className="flex-1 inline-flex items-center justify-center px-4 py-3 border border-[#0B4DA2] dark:border-[#FFD11A] text-[#0B4DA2] dark:text-[#FFD11A] text-base font-bold rounded-md cursor-pointer"
              >
                {UI_COPY.contact[lang]}
              </button>
              <button
                type="button"
                onClick={() => go('admin')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#FFD11A] text-[#0B3E87] text-base font-extrabold rounded-md cursor-pointer"
              >
                <Settings className="w-4 h-4" />
                <span>{lang === 'sw' ? 'Paneli ya Admin' : 'Admin Panel'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
