import { useState } from 'react';
import { TrendingUp, BarChart3, ArrowUpRight } from 'lucide-react';
import { Language, SECTOR_STATS, UI_COPY } from '../data/tcraData';

interface StatisticsSectionProps {
  lang: Language;
  onOpenReportModal: () => void;
}

export function StatisticsSection({ lang, onOpenReportModal }: StatisticsSectionProps) {
  const [selectedMetricId, setSelectedMetricId] = useState<string>(SECTOR_STATS[0].id);

  const activeMetric =
    SECTOR_STATS.find((item) => item.id === selectedMetricId) ?? SECTOR_STATS[0];
  const maxValue = Math.max(...activeMetric.quarterlyData.map((d) => d.value));

  return (
    <section id="takwimu" className="bg-[#F4F7FC] py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1256B5] mb-1.5">
              {UI_COPY.statsEyebrow[lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B4DA2] tracking-tight text-balance">
              {UI_COPY.statsTitle[lang]}
            </h2>
            <p className="mt-2.5 text-slate-600 text-base leading-relaxed">
              {UI_COPY.statsSubtitle[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenReportModal}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 bg-white hover:bg-[#0B4DA2] text-[#0B4DA2] hover:text-white border border-[#0B4DA2]/25 rounded-md text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <BarChart3 className="w-4 h-4" />
            <span>{lang === 'sw' ? 'Tafuta Leseni na Takwimu' : 'Verify Operators & Data'}</span>
          </button>
        </div>

        {/* 4-Card KPI Strip (selectable to inspect quarterly trend chart below) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {SECTOR_STATS.map((stat) => {
            const isSelected = stat.id === activeMetric.id;
            return (
              <button
                key={stat.id}
                type="button"
                onClick={() => setSelectedMetricId(stat.id)}
                className={`text-left p-6 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0B4DA2] border-[#0B4DA2] text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-[#1256B5]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-medium ${
                        isSelected ? 'text-[#FFD11A]' : 'text-slate-500'
                      }`}
                    >
                      {stat.label[lang]}
                    </span>
                    <TrendingUp
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#FFD11A]' : 'text-[#00A35A]'
                      }`}
                    />
                  </div>
                  <div className="font-mono tabular-nums text-3xl lg:text-4xl font-semibold tracking-tight">
                    {stat.value}
                  </div>
                </div>

                <div
                  className={`mt-4 pt-3 border-t text-xs flex flex-col gap-0.5 ${
                    isSelected
                      ? 'border-white/15 text-white/85'
                      : 'border-slate-100 text-slate-600'
                  }`}
                >
                  <span className="font-medium font-mono tabular-nums">{stat.change[lang]}</span>
                  <span className={isSelected ? 'text-white/70' : 'text-slate-500'}>
                    {stat.context[lang]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quarterly Growth Visualization Panel */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-[#0B4DA2]">
                {activeMetric.label[lang]}
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">
                {lang === 'sw'
                  ? 'Mwenendo wa robo nne zilizopita (Q4 2025 – Q3 2026)'
                  : 'Quarterly progression over the last four reporting quarters (Q4 2025 – Q3 2026)'}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#00A35A] font-medium font-mono tabular-nums">
              <ArrowUpRight className="w-4 h-4" />
              <span>{activeMetric.change[lang]}</span>
            </div>
          </div>

          {/* Clean Responsive Bar Chart */}
          <div className="pt-8 pb-2">
            <div className="grid grid-cols-4 gap-4 sm:gap-8 items-end h-48">
              {activeMetric.quarterlyData.map((point, idx) => {
                const heightPercent = Math.max(28, Math.round((point.value / maxValue) * 100));
                const isLatest = idx === activeMetric.quarterlyData.length - 1;
                return (
                  <div key={point.quarter} className="flex flex-col items-center h-full justify-end">
                    <span
                      className={`font-mono tabular-nums text-xs sm:text-sm font-semibold mb-2 ${
                        isLatest ? 'text-[#0B4DA2]' : 'text-slate-600'
                      }`}
                    >
                      {point.display}
                    </span>
                    <div className="w-full max-w-[110px] h-full flex items-end bg-slate-100/70 rounded-t-md overflow-hidden">
                      <div
                        className={`w-full rounded-t-md transition-all duration-500 ${
                          isLatest
                            ? 'bg-gradient-to-t from-[#0B4DA2] to-[#1256B5]'
                            : 'bg-[#1256B5]/35 hover:bg-[#1256B5]/55'
                        }`}
                        style={{ height: `${heightPercent}%` }}
                        role="img"
                        aria-label={`${point.quarter}: ${point.display}`}
                      />
                    </div>
                    <span
                      className={`mt-3 text-xs font-mono tabular-nums ${
                        isLatest ? 'font-semibold text-[#0B4DA2]' : 'text-slate-500'
                      }`}
                    >
                      {point.quarter}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              {lang === 'sw'
                ? 'Chanzo: Ripoti ya Takwimu za Mawasiliano ya TCRA (Robo ya Tatu, 2026)'
                : 'Source: TCRA Communications Statistics Report (Q3 2026)'}
            </span>
            <span className="font-mono tabular-nums">
              {lang === 'sw' ? 'Bonyeza kadi nyingine kuona mwenendo wake' : 'Select any KPI card above to switch series'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
