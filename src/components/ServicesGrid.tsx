import {
  Globe,
  BarChart3,
  Package,
  Radio,
  RadioTower,
  Waves,
  ShieldCheck,
  Users,
  Headphones,
  MapPin,
  Recycle,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';
import { Language, SERVICES_LIST, ServiceCardItem, UI_COPY } from '../data/tcraData';

interface ServicesGridProps {
  lang: Language;
  onSelectService: (service: ServiceCardItem) => void;
}

export function ServicesGrid({ lang, onSelectService }: ServicesGridProps) {
  const renderIcon = (key: ServiceCardItem['iconKey']) => {
    const className = 'w-6 h-6';
    switch (key) {
      case 'globe':
        return <Globe className={className} />;
      case 'chart':
        return <BarChart3 className={className} />;
      case 'package':
        return <Package className={className} />;
      case 'radio':
        return <Radio className={className} />;
      case 'tower':
        return <RadioTower className={className} />;
      case 'waves':
        return <Waves className={className} />;
      case 'shield':
        return <ShieldCheck className={className} />;
      case 'users':
        return <Users className={className} />;
      case 'headset':
        return <Headphones className={className} />;
      case 'mapPin':
        return <MapPin className={className} />;
      case 'recycle':
        return <Recycle className={className} />;
      case 'fileCheck':
        return <FileCheck2 className={className} />;
    }
  };

  return (
    <section id="huduma" className="bg-white py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#1256B5] mb-1.5">
            {UI_COPY.servicesEyebrow[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B4DA2] tracking-tight text-balance">
            {UI_COPY.servicesTitle[lang]}
          </h2>
          <p className="mt-2.5 text-slate-600 text-base leading-relaxed">
            {UI_COPY.servicesSubtitle[lang]}
          </p>
        </div>

        {/* 12 Graphic Service Cards — faithful to TCRA "Tunachofanya" grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES_LIST.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className="group relative flex flex-col text-left p-6 bg-white border border-slate-200 rounded-lg hover:border-[#1256B5]/60 hover:shadow-md transition-all cursor-pointer overflow-hidden"
            >
              {/* Subtle top hairline hover accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 bg-[#1256B5] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4 mb-5">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${service.accentBg} ${service.accentText}`}
                >
                  {renderIcon(service.iconKey)}
                </div>
                <span className="text-xs font-medium text-slate-500 pt-1">
                  {service.category[lang]}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug">
                {service.title[lang]}
              </h3>

              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                {service.shortDesc[lang]}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 w-full">
                <span className="text-xs font-semibold text-[#1256B5] inline-flex items-center gap-1.5 group-hover:gap-2 transition-all">
                  <span>{UI_COPY.viewDetails[lang]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-mono text-slate-400 truncate max-w-[140px]">
                  {service.portalLabel[lang]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
