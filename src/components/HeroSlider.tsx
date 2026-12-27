import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Headphones,
  FileCheck2,
  ShieldCheck,
  Smartphone,
  Pause,
  Play,
} from 'lucide-react';
import { Language, QUICK_ACCESS_ITEMS } from '../data/tcraData';
import { useCms } from '../context/CmsContext';
import { MediaImage } from './MediaImage';

interface HeroSliderProps {
  lang: Language;
  onAction: (action: 'scroll' | 'tool' | 'service' | 'contact', target: string) => void;
}

export function HeroSlider({ lang, onAction }: HeroSliderProps) {
  const { content } = useCms();
  const slides = content.slides.filter((s) => s.published !== false);
  const effectiveSlides = slides.length > 0 ? slides : content.slides;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = effectiveSlides.length > 0 ? activeIndex % effectiveSlides.length : 0;

  useEffect(() => {
    if (paused || effectiveSlides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % effectiveSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, effectiveSlides.length]);

  const currentSlide = effectiveSlides[safeIndex] ?? content.slides[0];

  const handlePrev = () => {
    if (effectiveSlides.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + effectiveSlides.length) % effectiveSlides.length);
  };

  const handleNext = () => {
    if (effectiveSlides.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % effectiveSlides.length);
  };

  const cardStyles = [
    {
      iconBg: 'bg-[#0B63F6] shadow-[0_8px_20px_-4px_rgba(11,99,246,0.48)]',
      circleBg: 'bg-[#0B63F6]/[0.06]',
      metric: '0800 008272',
      plusAccent: true,
    },
    {
      iconBg: 'bg-[#FFB100] shadow-[0_8px_20px_-4px_rgba(255,177,0,0.48)]',
      circleBg: 'bg-[#FFB100]/[0.08]',
      metric: 'CLF',
      plusAccent: false,
    },
    {
      iconBg: 'bg-[#00A35A] shadow-[0_8px_20px_-4px_rgba(0,163,90,0.48)]',
      circleBg: 'bg-[#00A35A]/[0.07]',
      metric: '15040',
      plusAccent: false,
    },
    {
      iconBg: 'bg-[#0B4DA2] shadow-[0_8px_20px_-4px_rgba(11,77,162,0.48)]',
      circleBg: 'bg-[#0B4DA2]/[0.06]',
      metric: '*150*00#',
      plusAccent: false,
    },
  ];

  const renderQuickIcon = (icon: string) => {
    switch (icon) {
      case 'headset':
        return <Headphones className="w-6 h-6 text-white" strokeWidth={2.2} />;
      case 'fileCheck':
        return <FileCheck2 className="w-6 h-6 text-white" strokeWidth={2.2} />;
      case 'shield':
        return <ShieldCheck className="w-6 h-6 text-white" strokeWidth={2.2} />;
      default:
        return <Smartphone className="w-6 h-6 text-white" strokeWidth={2.2} />;
    }
  };

  return (
    <section id="mwanzo" className="relative bg-[#0B3E87]">
      {/* Hero Banner Carousel */}
      <div className="relative min-h-[460px] md:min-h-[540px] lg:min-h-[580px] overflow-hidden flex items-center">
        {effectiveSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === safeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
            aria-hidden={idx !== safeIndex}
          >
            <MediaImage
              src={slide.image}
              alt={slide.imageAlt[lang]}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            {/* Measured dark contrast scrim ensuring WCAG AA readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#083370]/92 via-[#083370]/72 to-[#083370]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#083370]/75 via-transparent to-transparent" />
          </div>
        ))}

        {/* Slide Content */}
        <div className="relative z-20 w-full max-w-[1320px] mx-auto px-4 lg:px-8 pt-16 pb-28 md:pt-20 md:pb-32">
          <div key={currentSlide.id} className="max-w-3xl animate-fade-in">
            <p className="text-base font-semibold text-[#FFD11A] tracking-wide mb-3">
              {currentSlide.kicker[lang]}
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-extrabold text-white leading-[1.12] tracking-tight text-balance">
              {currentSlide.title[lang]}
            </h1>
            <p className="mt-5 text-lg lg:text-xl text-white/92 leading-relaxed max-w-2xl">
              {currentSlide.description[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onAction(currentSlide.primaryCta.action, currentSlide.primaryCta.target)}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1256B5] hover:bg-[#1B6FE0] text-white text-base font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{currentSlide.primaryCta.label[lang]}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onAction(currentSlide.secondaryCta.action, currentSlide.secondaryCta.target)}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/12 hover:bg-white/22 border border-white/40 text-white text-base font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{currentSlide.secondaryCta.label[lang]}</span>
              </button>
            </div>
          </div>

          {/* Slide Navigation Controls */}
          <div className="mt-10 flex items-center justify-between max-w-full">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {effectiveSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`${idx + 1}: ${slide.kicker[lang]}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-12 bg-[#FFD11A]' : 'w-4 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? (lang === 'sw' ? 'Endelea' : 'Resume slideshow') : (lang === 'sw' ? 'Simamisha' : 'Pause slideshow')}
                className="w-10 h-10 rounded-md border border-white/30 bg-[#083370]/55 text-white hover:bg-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={lang === 'sw' ? 'Picha iliyotangulia' : 'Previous slide'}
                className="w-10 h-10 rounded-md border border-white/30 bg-[#083370]/55 text-white hover:bg-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={lang === 'sw' ? 'Picha inayofuata' : 'Next slide'}
                className="w-10 h-10 rounded-md border border-white/30 bg-[#083370]/55 text-white hover:bg-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Wide Compact Quick Access Panel matching reference screenshot */}
      <div className="relative z-30 bg-[#F4F7FC]">
        <div className="max-w-[1560px] mx-auto px-4 lg:px-6 -mt-12 pb-8">
          <div className="rounded-[24px] bg-gradient-to-br from-[#EAF2FC] via-[#FFFFFF] to-[#FFF9EE] border border-slate-200/80 shadow-[0_16px_42px_-14px_rgba(8,45,79,0.14)] px-5 sm:px-7 py-5 sm:py-6">
            <div className="flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-7">
              {/* Compact Left Intro Block */}
              <div className="xl:w-[270px] shrink-0 flex flex-col sm:flex-row xl:flex-col sm:items-center xl:items-start sm:justify-between gap-3">
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#DCE9FA] text-[#0B4DA2] text-[11px] font-bold tracking-wider uppercase mb-1.5">
                    {lang === 'sw' ? 'HUDUMA ZA HARAKA' : 'QUICK SERVICES'}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B4DA2] leading-tight">
                    {lang === 'sw' ? (
                      <>
                        Huduma Zetu <span className="text-[#F4B400]">Haraka</span>
                      </>
                    ) : (
                      <>
                        Direct <span className="text-[#F4B400]">Services</span>
                      </>
                    )}
                  </h2>
                  <p className="mt-1 text-[13px] text-slate-600 leading-snug">
                    {lang === 'sw'
                      ? 'Mawasiliano, leseni, TZ-CERT na uhakiki wa IMEI.'
                      : 'Support, licensing, TZ-CERT, and IMEI checks.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onAction('scroll', 'huduma')}
                  className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4DA2] hover:bg-[#083A7A] text-white text-[13px] font-bold shadow-[0_8px_18px_-6px_rgba(11,77,162,0.5)] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'sw' ? 'Huduma Zote' : 'All Services'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Wide Low-Profile White Floating Cards */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-4">
                {QUICK_ACCESS_ITEMS.map((item, idx) => {
                  const style = cardStyles[idx] ?? cardStyles[0];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onAction(item.action, item.target)}
                      className="group relative overflow-hidden text-left px-5 py-4 rounded-[18px] bg-white border border-slate-100 shadow-[0_8px_24px_-8px_rgba(8,45,79,0.09)] hover:shadow-[0_14px_30px_-8px_rgba(8,45,79,0.16)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-center"
                    >
                      {/* Subtle tinted decorative quarter-circle bottom-right */}
                      <div
                        className={`pointer-events-none absolute -bottom-7 -right-7 w-20 h-20 rounded-full transition-transform duration-300 group-hover:scale-110 ${style.circleBg}`}
                        aria-hidden="true"
                      />

                      {/* Icon + Metric on compact horizontal row */}
                      <div className="relative z-10 flex items-center gap-3.5 mb-2.5">
                        <div
                          className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center ${style.iconBg}`}
                        >
                          {renderQuickIcon(item.icon)}
                        </div>
                        <div className="flex items-baseline gap-0.5 font-extrabold tracking-tight text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors min-w-0">
                          <span className="font-mono tabular-nums text-[1.25rem] sm:text-[1.35rem] leading-none truncate">
                            {style.metric}
                          </span>
                          {style.plusAccent && (
                            <span className="text-[#F4B400] text-lg font-extrabold leading-none">
                              +
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bold Title + Concise Subtitle */}
                      <div className="relative z-10">
                        <h3 className="text-[13px] font-bold text-[#0B4DA2] uppercase tracking-wide leading-tight truncate">
                          {item.title[lang]}
                        </h3>
                        <p className="mt-0.5 text-[12px] font-medium text-slate-500 leading-tight truncate">
                          {item.subtitle[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
