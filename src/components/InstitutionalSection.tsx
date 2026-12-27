import { useState } from 'react';
import { PhoneCall, ShieldAlert, CheckCircle2, MapPin } from 'lucide-react';
import { IMAGES, LEADERSHIP_INFO, Language, UI_COPY } from '../data/tcraData';
import { IsoBadge } from './Emblem';

interface InstitutionalSectionProps {
  lang: Language;
  onOpenTool: (tool: 'imei' | 'license' | 'report') => void;
  onOpenContact: () => void;
}

export function InstitutionalSection({
  lang,
  onOpenTool,
  onOpenContact,
}: InstitutionalSectionProps) {
  const [activeTab, setActiveTab] = useState<'vision' | 'mission' | 'values'>('vision');

  return (
    <section id="kuhusu" className="bg-[#0B4DA2] text-white py-16 lg:py-24 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Headquarters Architectural Photo */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative rounded-lg overflow-hidden border border-white/15 flex-1 min-h-[300px]">
              <img
                src={IMAGES.headquarters}
                alt={
                  lang === 'sw'
                    ? 'Jengo la Makao Makuu ya TCRA — Mawasiliano Towers, Dar es Salaam'
                    : 'TCRA Headquarters building — Mawasiliano Towers, Dar es Salaam'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#083370]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs font-mono text-[#FFD11A]">
                  Mawasiliano Towers · Sam Nujoma Rd
                </p>
                <p className="text-sm font-semibold text-white mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#FFD11A] shrink-0" />
                  <span>14414 Dar es Salaam, Tanzania</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Institutional Mandate, Leadership Note & Tabs */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <p className="text-sm font-semibold text-[#FFD11A]">
                  {lang === 'sw' ? 'Kuhusu Mamlaka' : 'About the Authority'}
                </p>
                <IsoBadge label={UI_COPY.isoLabel[lang]} dark />
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance leading-tight">
                {lang === 'sw'
                  ? 'Udhibiti Imara kwa Ustawi wa Mawasiliano Tanzania'
                  : 'Trusted Regulation for Tanzania’s Connected Future'}
              </h2>

              <blockquote className="mt-6 pt-5 pb-5 border-y border-white/15 text-base lg:text-lg text-white/90 leading-relaxed italic">
                “{LEADERSHIP_INFO.quote[lang]}”
                <footer className="mt-3 not-italic flex flex-wrap items-center gap-x-2 text-sm">
                  <span className="font-bold text-white">{LEADERSHIP_INFO.dgName}</span>
                  <span className="text-white/40" aria-hidden="true">·</span>
                  <span className="text-[#FFD11A]">{LEADERSHIP_INFO.dgTitle[lang]}</span>
                </footer>
              </blockquote>

              {/* Vision / Mission / Values Interactive Tabs */}
              <div className="mt-7">
                <div className="inline-flex rounded-md bg-white/10 p-1 gap-1" role="tablist">
                  {(['vision', 'mission', 'values'] as const).map((tabKey) => {
                    const isActive = activeTab === tabKey;
                    return (
                      <button
                        key={tabKey}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tabKey)}
                        className={`px-4 py-2 text-sm font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-[#FFD11A] text-[#0B3E87]'
                            : 'text-white/80 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {LEADERSHIP_INFO.tabs[tabKey].label[lang]}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-4 text-base text-white/88 leading-relaxed max-w-2xl">
                  {LEADERSHIP_INFO.tabs[activeTab].content[lang]}
                </p>
              </div>
            </div>

            {/* Citizen Shortcode Utility Strip */}
            <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="flex items-center gap-3 text-left p-3 rounded-md bg-white/8 hover:bg-white/15 border border-white/10 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-5 h-5 text-[#FFD11A] shrink-0" />
                <div>
                  <span className="block font-mono tabular-nums text-sm font-bold text-white">0800 008272</span>
                  <span className="block text-xs text-white/75">
                    {lang === 'sw' ? 'Simu ya Bure' : 'Toll-Free Line'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTool('report')}
                className="flex items-center gap-3 text-left p-3 rounded-md bg-white/8 hover:bg-white/15 border border-white/10 transition-colors cursor-pointer"
              >
                <ShieldAlert className="w-5 h-5 text-[#FFD11A] shrink-0" />
                <div>
                  <span className="block font-mono tabular-nums text-sm font-bold text-white">15040</span>
                  <span className="block text-xs text-white/75">
                    {lang === 'sw' ? 'Ripoti Utapeli' : 'Report Fraud SMS'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTool('imei')}
                className="flex items-center gap-3 text-left p-3 rounded-md bg-white/8 hover:bg-white/15 border border-white/10 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5 text-[#FFD11A] shrink-0" />
                <div>
                  <span className="block font-mono tabular-nums text-sm font-bold text-white">*150*00#</span>
                  <span className="block text-xs text-white/75">
                    {lang === 'sw' ? 'Hakiki Simu (IMEI)' : 'Check Handset IMEI'}
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
