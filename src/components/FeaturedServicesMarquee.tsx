import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  IMAGES,
  Language,
  ServiceCardItem,
} from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { useCms } from '../context/CmsContext';
import { MediaImage } from './MediaImage';

interface FeaturedServicesMarqueeProps {
  lang: Language;
  onSelectService: (service: ServiceCardItem) => void;
  onNavigate: (page: PageRoute) => void;
}

function getCardVisual(serviceId: string): {
  image?: string;
  gradient: string;
  watermark?: string;
} {
  switch (serviceId) {
    case 'tz-domain':
      return {
        gradient: 'from-[#071A40] via-[#0B2D73] to-[#081A45]',
        watermark: '.tz',
      };
    case 'research-stats':
      return {
        image: IMAGES.ituCouncil,
        gradient: 'from-[#07152B]/88 via-[#0B254A]/70 to-[#061326]/90',
      };
    case 'postal-courier':
      return {
        image: IMAGES.headquarters,
        gradient: 'from-[#101F36]/82 via-[#182C4A]/68 to-[#0B1728]/88',
      };
    case 'broadcasting':
      return {
        image: IMAGES.broadcastStudio,
        gradient: 'from-[#071A36]/80 via-[#0A264D]/62 to-[#051226]/86',
      };
    case 'telecom-tech':
      return {
        image: IMAGES.heroDigitalTanzania,
        gradient: 'from-[#071936]/82 via-[#0A254F]/64 to-[#051126]/88',
      };
    case 'spectrum':
      return {
        image: IMAGES.heroDigitalTanzania,
        gradient: 'from-[#111938]/85 via-[#18295C]/68 to-[#091229]/90',
      };
    case 'tz-cert':
      return {
        image: IMAGES.heroCyberSafety,
        gradient: 'from-[#061E1D]/84 via-[#0A2B36]/68 to-[#061421]/90',
      };
    case 'digital-clubs':
      return {
        image: IMAGES.heroDigitalClubs,
        gradient: 'from-[#071D3D]/80 via-[#0E2F5C]/62 to-[#061429]/88',
      };
    case 'consumer-desk':
      return {
        image: IMAGES.heroCyberSafety,
        gradient: 'from-[#192038]/82 via-[#243257]/68 to-[#0E1629]/90',
      };
    case 'postcodes':
      return {
        image: IMAGES.headquarters,
        gradient: 'from-[#07263B]/84 via-[#0C3B59]/66 to-[#061B29]/90',
      };
    case 'ewaste':
      return {
        image: IMAGES.heroDigitalClubs,
        gradient: 'from-[#08241C]/84 via-[#0D382C]/66 to-[#061A14]/90',
      };
    case 'clf-licensing':
    default:
      return {
        image: IMAGES.ituCouncil,
        gradient: 'from-[#081C3B]/84 via-[#0E2C5E]/68 to-[#061229]/90',
      };
  }
}

export function FeaturedServicesMarquee({
  lang,
  onSelectService,
  onNavigate,
}: FeaturedServicesMarqueeProps) {
  const { content } = useCms();
  const publishedServices = content.services.filter((s) => s.published !== false);
  // Duplicate array so the infinite horizontal marquee loops seamlessly with zero gap
  const marqueeItems = [...publishedServices, ...publishedServices];

  return (
    <section
      id="huduma"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAFBFD] via-[#FFFFFF] to-[#F4F7FC] py-16 lg:py-24 border-b border-slate-200/80"
    >
      {/* Subtle sweeping concentric arcs matching the attached video background */}
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="720" cy="40" r="320" stroke="#DCE8F8" strokeWidth="1.2" />
        <circle cx="720" cy="40" r="520" stroke="#E4EEF9" strokeWidth="1.2" />
        <circle cx="720" cy="40" r="740" stroke="#ECF3FB" strokeWidth="1.2" />
        <ellipse cx="180" cy="420" rx="460" ry="260" stroke="#F4EBCE" strokeWidth="1" opacity="0.7" />
        <ellipse cx="1280" cy="110" rx="400" ry="240" stroke="#DCE8F8" strokeWidth="1" opacity="0.8" />
      </svg>

      {/* Soft ambient warm glow behind header matching video */}
      <div
        className="pointer-events-none absolute left-1/2 -top-12 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-[#FFD11A]/12 blur-3xl"
        aria-hidden="true"
      />

      {/* Centered Section Header: Top pill "Tunachokifanya" + Heading "Huduma Zetu" + Tricolor bar */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 lg:px-8 text-center mb-12 lg:mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFF3D6] border border-[#FBE3A6] text-[#C88400] text-xs font-extrabold tracking-widest uppercase shadow-xs">
          {content.site.servicesEyebrow[lang]}
        </span>

        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B4DA2] tracking-tight">
          {content.site.servicesTitle[lang]}
        </h2>

        {/* Sleek multi-color Tanzania accent pill bar directly under heading */}
        <div
          className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#F4B400] via-[#1256B5] to-[#00A35A]"
          aria-hidden="true"
        />
      </div>

      {/* Continuous Animated Horizontal Marquee Carousel (pauses smoothly on hover) */}
      <div className="services-marquee-wrapper relative z-10 w-full overflow-hidden py-4">
        {/* Soft left & right edge fade masks like the video */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 bg-gradient-to-r from-[#FAFBFD] to-transparent z-20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 bg-gradient-to-l from-[#FAFBFD] to-transparent z-20"
          aria-hidden="true"
        />

        <div className="services-marquee-track gap-6 px-3">
          {marqueeItems.map((service, idx) => {
            const visual = getCardVisual(service.id);
            return (
              <button
                key={`${service.id}-${idx}`}
                type="button"
                onClick={() => onSelectService(service)}
                className="group relative w-[285px] sm:w-[320px] h-[250px] shrink-0 rounded-[22px] overflow-hidden shadow-[0_14px_34px_-12px_rgba(8,45,79,0.35)] hover:shadow-[0_24px_48px_-12px_rgba(8,45,79,0.5)] hover:-translate-y-2 transition-all duration-300 ease-out cursor-pointer text-center flex flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256B5]"
              >
                {/* Photographic backdrop with subtle zoom on hover */}
                {(service.image || visual.image) && (
                  <MediaImage
                    src={service.image || visual.image}
                    alt={service.title[lang]}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                )}

                {/* Deep rich gradient overlay matching dark video cards */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${visual.gradient} transition-opacity duration-300`}
                  aria-hidden="true"
                />

                {/* Large subtle ".tz" typographic backdrop for the .tz Domain card just like the video */}
                {visual.watermark && (
                  <span
                    className="pointer-events-none absolute inset-0 flex items-center justify-center font-display font-black text-[10.5rem] leading-none tracking-tighter text-white/[0.11] select-none transition-transform duration-500 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    {visual.watermark}
                  </span>
                )}

                {/* Centered Title — turns bright golden yellow + expanding underline on hover */}
                <div className="relative z-10 px-6 flex flex-col items-center">
                  <h3 className="text-xl sm:text-[1.35rem] font-extrabold text-white group-hover:text-[#FFD11A] transition-colors duration-300 leading-snug text-balance">
                    {service.title[lang]}
                  </h3>
                  <span
                    className="mt-3 h-0.5 w-8 group-hover:w-20 rounded-full bg-white/45 group-hover:bg-[#FFD11A] transition-all duration-300"
                    aria-hidden="true"
                  />
                </div>

                {/* Bottom-Right Morphing Circular Arrow -> Expanding "SOMA ZAIDI / READ MORE" Pill */}
                <div className="absolute bottom-4 right-4 z-20 flex items-center">
                  <span className="inline-flex items-center h-10 rounded-full bg-white/10 group-hover:bg-[#081F3D]/85 border border-white/45 group-hover:border-[#FFD11A]/80 backdrop-blur-xs transition-all duration-300 ease-out overflow-hidden p-1">
                    <span className="max-w-0 opacity-0 group-hover:max-w-[140px] group-hover:opacity-100 group-hover:pl-3.5 group-hover:pr-2.5 text-xs font-extrabold tracking-wider uppercase text-white whitespace-nowrap transition-all duration-300 ease-out">
                      {lang === 'sw' ? 'SOMA ZAIDI' : 'READ MORE'}
                    </span>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-white group-hover:bg-[#FFD11A] group-hover:text-[#0B3E87] transition-all duration-300 shrink-0">
                      <ArrowUpRight className="w-4 h-4 group-hover:hidden" />
                      <ArrowRight className="w-4 h-4 hidden group-hover:block" />
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Action Link to Full Services Page */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 lg:px-8 mt-8 text-center">
        <button
          type="button"
          onClick={() => onNavigate('licensing')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#0B4DA2] text-[#0B4DA2] hover:text-white border border-[#0B4DA2]/25 text-[15px] font-bold shadow-xs transition-all cursor-pointer"
        >
          <span>{lang === 'sw' ? 'Angalia Huduma Zote 12 na Leseni' : 'Explore All 12 Services & Licensing'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
