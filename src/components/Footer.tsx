import { useState } from 'react';
import {
  Shield,
  Phone,
  Mail,
  FileText,
  AlertTriangle,
  Briefcase,
  ExternalLink,
  Share2,
  ChevronRight,
  ChevronUp,
  Moon,
  Sun,
  Accessibility,
  Mic,
  Settings,
} from 'lucide-react';
import { Language } from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { useCms } from '../context/CmsContext';

interface FooterProps {
  lang: Language;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenTool: (tool: 'imei' | 'license' | 'report') => void;
  onNotify: (msg: string) => void;
}

function SignalArrowIcon() {
  return (
    <svg
      viewBox="0 0 20 14"
      className="w-4 h-3.5 shrink-0 text-[#FFD11A]"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="2.5" cy="7" r="1.8" fill="currentColor" />
      <path
        d="M6.8 3.5a5.5 5.5 0 0 1 0 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10.5 1.8a8.2 8.2 0 0 1 0 10.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TzFlagMini() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 rounded-full shrink-0 overflow-hidden" aria-hidden="true">
      <rect width="24" height="24" fill="#1EB53A" />
      <polygon points="0,24 24,0 24,24" fill="#00A3DD" />
      <line x1="-2" y1="26" x2="26" y2="-2" stroke="#FCD116" strokeWidth="7" />
      <line x1="-2" y1="26" x2="26" y2="-2" stroke="#000000" strokeWidth="4.2" />
    </svg>
  );
}

function UkFlagMini() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 rounded-full shrink-0 overflow-hidden" aria-hidden="true">
      <rect width="24" height="24" fill="#012169" />
      <path d="M0 0 L24 24 M24 0 L0 24" stroke="#FFFFFF" strokeWidth="4.5" />
      <path d="M0 0 L24 24 M24 0 L0 24" stroke="#C8102E" strokeWidth="2" />
      <path d="M12 0 V24 M0 12 H24" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M12 0 V24 M0 12 H24" stroke="#C8102E" strokeWidth="3.2" />
    </svg>
  );
}

export function Footer({
  lang,
  darkMode,
  onToggleDarkMode,
  onLanguageChange,
  onNavigate,
  onOpenTool,
  onNotify,
}: FooterProps) {
  const { content } = useCms();
  const [showMoreLinks, setShowMoreLinks] = useState(false);
  const [largeText, setLargeText] = useState(false);

  const toggleAccessibility = () => {
    const next = !largeText;
    setLargeText(next);
    document.documentElement.style.fontSize = next ? '19px' : '17px';
    onNotify(
      lang === 'sw'
        ? next
          ? 'Hali ya maandishi makubwa imewashwa.'
          : 'Hali ya kawaida ya maandishi imerejeshwa.'
        : next
        ? 'Larger text reading mode enabled.'
        : 'Default text size restored.'
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const relatedLeft = [
    {
      label: { sw: 'Tovuti Kuu ya Serikali', en: 'Government Portal' },
      href: 'https://www.tanzania.go.tz',
    },
    {
      label: {
        sw: 'Wizara ya Mawasiliano na Teknolojia ya Habari',
        en: 'Ministry of Communication and Information Technology',
      },
      href: 'https://www.mawasiliano.go.tz',
    },
    {
      label: {
        sw: 'Tume ya TEHAMA (ICTC)',
        en: 'Information and Communication Technologies Commission (ICTC)',
      },
      href: 'https://www.ictc.go.tz',
    },
    ...(showMoreLinks
      ? [
          {
            label: {
              sw: 'Benki Kuu ya Tanzania (BoT)',
              en: 'Bank of Tanzania (BoT)',
            },
            href: 'https://www.bot.go.tz',
          },
        ]
      : []),
  ];

  const relatedRight = [
    {
      label: { sw: 'Bunge la Tanzania', en: 'Parliament of Tanzania' },
      href: 'https://www.parliament.go.tz',
    },
    {
      label: {
        sw: 'Mamlaka ya Serikali Mtandao (e-GA)',
        en: 'e-Government Authority (e-GA)',
      },
      href: 'https://www.ega.go.tz',
      highlight: true,
    },
    {
      label: {
        sw: 'Mfuko wa Mawasiliano kwa Wote (UCSAF)',
        en: 'Universal Communications Service Access Fund (UCSAF)',
      },
      href: 'https://www.ucsaf.go.tz',
    },
    ...(showMoreLinks
      ? [
          {
            label: {
              sw: 'Baraza la Taifa la Usimamizi wa Mazingira (NEMC)',
              en: 'National Environment Management Council (NEMC)',
            },
            href: 'https://www.nemc.or.tz',
          },
        ]
      : []),
  ];

  const portalItems = [
    {
      label: {
        sw: 'Jukwaa la Leseni (Lango la Tanzanite)',
        en: 'Licencing Platform (Tanzanite Portal)',
      },
      onClick: () => onNavigate('licensing'),
    },
    {
      label: {
        sw: 'Timu ya Dharura ya Mtandao (TZ-CERT)',
        en: 'Tanzania Computer Emergency Response Team (TZ-CERT)',
      },
      onClick: () => onOpenTool('report'),
    },
    {
      label: {
        sw: 'Vikoa vya DOT TZ (Karibu Portal)',
        en: 'DOT TZ Domains (Karibu Portal)',
      },
      onClick: () => onNavigate('licensing'),
    },
    {
      label: {
        sw: 'Jukwaa la Klabu za Kidijitali',
        en: 'Digital Clubs Portal',
      },
      onClick: () => onNavigate('about'),
    },
  ];

  return (
    <footer
      className={`relative text-white transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-[#0A2540] via-[#0B2D52] to-[#081F3A]'
          : 'bg-gradient-to-br from-[#1359B8] via-[#1252AD] to-[#0E4696]'
      }`}
    >
      {/* Top 3-Column Footer Links Area matching reference screenshot */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-12 lg:pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Useful links */}
          <div className="lg:col-span-3">
            <h3 className="text-[1.1rem] font-bold text-[#FFD11A] mb-5">
              {lang === 'sw' ? 'Viungo Muhimu' : 'Useful links'}
            </h3>
            <ul className="space-y-3.5 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('licensing')}
                  className="w-full flex items-center gap-3 text-white/92 hover:text-[#FFD11A] transition-colors text-left cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-[#FFD11A] shrink-0" />
                  <span>{lang === 'sw' ? 'Wasilisha Taarifa za VPN' : 'Submit VPN Information'}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full flex items-center gap-3 text-white/92 hover:text-[#FFD11A] transition-colors text-left cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#FFD11A] shrink-0" />
                  <span>{lang === 'sw' ? 'Wasiliana Nasi' : 'Contact Us'}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="w-full flex items-center gap-3 text-[#FFD11A] hover:text-amber-300 font-bold transition-colors text-left cursor-pointer"
                >
                  <Settings className="w-4 h-4 shrink-0" />
                  <span>{lang === 'sw' ? 'Paneli ya Usimamizi (CMS)' : 'CMS Admin Panel'}</span>
                </button>
              </li>
              <li>
                <a
                  href="https://mail.tcra.go.tz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between gap-2 text-white/92 hover:text-[#FFD11A] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#FFD11A] shrink-0" />
                    <span>{lang === 'sw' ? 'Barua pepe ya Wafanyakazi' : 'Staff Mail'}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-white/45 group-hover:text-[#FFD11A] shrink-0" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('news')}
                  className="w-full flex items-center gap-3 text-white/92 hover:text-[#FFD11A] transition-colors text-left cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#FFD11A] shrink-0" />
                  <span>{lang === 'sw' ? 'Zabuni' : 'Tenders'}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenTool('report')}
                  className="w-full flex items-center gap-3 text-white/92 hover:text-[#FFD11A] transition-colors text-left cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4 text-[#FFD11A] shrink-0" />
                  <span>{lang === 'sw' ? 'Ripoti Rushwa' : 'Report Corruption'}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="w-full flex items-center gap-3 text-white/92 hover:text-[#FFD11A] transition-colors text-left cursor-pointer"
                >
                  <Briefcase className="w-4 h-4 text-[#FFD11A] shrink-0" />
                  <span>{lang === 'sw' ? 'Nafasi za Kazi' : 'Careers'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Related Links (2 internal sub-columns) */}
          <div className="lg:col-span-6">
            <h3 className="text-[1.1rem] font-bold text-[#FFD11A] mb-5">
              {lang === 'sw' ? 'Viungo Vinavyohusiana' : 'Related Links'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 text-[15px]">
              <ul className="space-y-4">
                {relatedLeft.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 text-white/92 hover:text-[#FFD11A] transition-colors group"
                    >
                      <span className="flex items-center gap-2.5 leading-snug">
                        <SignalArrowIcon />
                        <span>{item.label[lang]}</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-white/45 group-hover:text-[#FFD11A] shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>

              <ul className="space-y-4">
                {relatedRight.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between gap-3 transition-colors group ${
                        item.highlight
                          ? 'text-[#FFD11A]'
                          : 'text-white/92 hover:text-[#FFD11A]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 leading-snug">
                        <SignalArrowIcon />
                        <span>{item.label[lang]}</span>
                      </span>
                      <ExternalLink
                        className={`w-3.5 h-3.5 shrink-0 ${
                          item.highlight
                            ? 'text-[#FFD11A]'
                            : 'text-white/45 group-hover:text-[#FFD11A]'
                        }`}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setShowMoreLinks(!showMoreLinks)}
              className="mt-5 inline-flex items-center gap-1 text-[15px] font-bold text-[#FFD11A] hover:underline cursor-pointer"
            >
              <span>
                {showMoreLinks
                  ? lang === 'sw'
                    ? 'Onyesha Machache'
                    : 'View Less'
                  : lang === 'sw'
                  ? 'Tazama Zaidi'
                  : 'View More'}
              </span>
              <ChevronRight
                className={`w-4 h-4 transition-transform ${showMoreLinks ? 'rotate-90' : ''}`}
              />
            </button>
          </div>

          {/* Column 3: Portals and Apps */}
          <div className="lg:col-span-3">
            <h3 className="text-[1.1rem] font-bold text-[#FFD11A] mb-5">
              {lang === 'sw' ? 'Majukwaa na Programu' : 'Portals and Apps'}
            </h3>
            <ul className="space-y-4 text-[15px]">
              {portalItems.map((portal) => (
                <li key={portal.label.en}>
                  <button
                    type="button"
                    onClick={portal.onClick}
                    className="w-full flex items-center justify-between gap-3 text-white/92 hover:text-[#FFD11A] transition-colors text-left group cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 leading-snug">
                      <Share2 className="w-4 h-4 text-[#FFD11A] shrink-0" />
                      <span>{portal.label[lang]}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-white/45 group-hover:text-[#FFD11A] shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Divider + Scroll-to-Top Golden Ring Button */}
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="border-t border-white/15" />
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={lang === 'sw' ? 'Rudi juu' : 'Scroll to top'}
          className="absolute right-6 lg:right-12 -top-6 w-12 h-12 rounded-full bg-[#0D4A9C] hover:bg-[#0B3D82] border-2 border-[#FFD11A] text-white flex items-center justify-center shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Copyright, Floating Pill Toolbar & Social Icons Row */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left: Copyright & Contact Info */}
          <div className="space-y-2 text-[14px] text-white/90">
            <p>{content.site.copyright[lang]}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={`tel:${content.site.hotline.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 hover:text-[#FFD11A] transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FFD11A] shrink-0" />
                <span>{content.site.hotline}</span>
              </a>
              <a
                href={`mailto:${content.site.email}`}
                className="inline-flex items-center gap-2 hover:text-[#FFD11A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FFD11A] shrink-0" />
                <span>{content.site.email}</span>
              </a>
            </div>
          </div>

          {/* Center: Floating Utility Pill (Theme / EN-SW Toggle / Accessibility) */}
          <div className="self-start lg:self-center inline-flex items-center gap-2.5 px-3 py-2 rounded-full bg-[#1E62C4]/85 border border-white/15 shadow-[0_8px_24px_-6px_rgba(4,24,56,0.45)]">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={lang === 'sw' ? 'Badili mwanga / giza' : 'Toggle light / dark mode'}
              className="theme-btn-glow w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              {darkMode ? (
                <Sun key="f-sun" className="w-4 h-4 text-[#FFD11A] animate-theme-icon" fill="currentColor" />
              ) : (
                <Moon key="f-moon" className="w-4 h-4 text-white animate-theme-icon" fill="currentColor" />
              )}
            </button>

            <div className="inline-flex items-center bg-[#0C3F89]/60 rounded-full p-0.5">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#FFD11A] text-[#082D4F] shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <UkFlagMini />
                <span>EN</span>
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('sw')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  lang === 'sw'
                    ? 'bg-[#FFD11A] text-[#082D4F] shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <TzFlagMini />
                <span>SW</span>
              </button>
            </div>

            <button
              type="button"
              onClick={toggleAccessibility}
              aria-label={lang === 'sw' ? 'Ukubwa wa maandishi' : 'Toggle accessibility text size'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                largeText ? 'bg-[#FFD11A] text-[#082D4F]' : 'text-white hover:bg-white/15'
              }`}
            >
              <Accessibility className="w-4 h-4" />
            </button>
          </div>

          {/* Right: 6 Social Media Rounded Icon Buttons */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Facebook */}
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            {/* YouTube */}
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5C2 14.3 2.2 16 2.2 16s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.8.1 6.8.1s4.2 0 7-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM10 14.5v-5l4.8 2.5L10 14.5z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
              </svg>
            </a>
            {/* TikTok */}
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M16.5 3c.4 2.1 1.9 3.6 4 3.9v3a7.2 7.2 0 0 1-3.9-1.2v6.1a5.8 5.8 0 1 1-5-5.7v3a2.8 2.8 0 1 0 2 2.7V3h2.9z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M6.94 8.5H3.56V19h3.38V8.5zM5.25 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM20.44 13.02c0-3.21-1.72-4.7-4.01-4.7a3.46 3.46 0 0 0-3.13 1.72h-.05V8.5H10V19h3.38v-5.2c0-1.37.26-2.7 1.96-2.7 1.68 0 1.7 1.57 1.7 2.79V19h3.4v-5.98z" />
              </svg>
            </a>
            {/* Podcast / Voice */}
            <button
              type="button"
              onClick={() => onNavigate('news')}
              aria-label={lang === 'sw' ? 'Sauti na Habari' : 'Audio & Media'}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
