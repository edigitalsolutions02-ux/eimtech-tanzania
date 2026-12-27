import { ChevronRight, Home } from 'lucide-react';
import { Language } from '../data/tcraData';
import { PageRoute } from '../data/pagesData';

interface PageBannerProps {
  lang: Language;
  title: string;
  subtitle: string;
  eyebrow: string;
  breadcrumbLabel: string;
  onNavigate: (page: PageRoute) => void;
}

export function PageBanner({
  lang,
  title,
  subtitle,
  eyebrow,
  breadcrumbLabel,
  onNavigate,
}: PageBannerProps) {
  return (
    <section className="bg-[#0B4DA2] text-white relative overflow-hidden border-b-4 border-[#FFD11A]">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 20%, #00A3DD 0%, transparent 45%), radial-gradient(circle at 15% 85%, #1EB53A 0%, transparent 40%)',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-[1280px] mx-auto px-4 lg:px-8 py-12 lg:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-white/80 mb-5"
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
          <span className="text-[#FFD11A] font-medium">{breadcrumbLabel}</span>
        </nav>

        <p className="text-sm font-semibold text-[#FFD11A] tracking-wide mb-2">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight max-w-3xl text-balance leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/88 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
