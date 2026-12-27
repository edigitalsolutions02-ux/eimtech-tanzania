import { useState } from 'react';
import { CheckCircle2, Plus, Save, Trash2 } from 'lucide-react';
import { Language } from '../data/tcraData';
import { useCms } from '../context/CmsContext';
import { formatBytes } from '../utils/mediaDb';
import { PublicationDoc } from '../data/pagesData';
import {
  ConfirmDeleteButton,
  ImagePickerField,
  PdfPickerField,
  TextAreaField,
  TextField,
} from './AdminFieldControls';

export function SiteSettingsEditor({
  lang,
  onNotify,
}: {
  lang: Language;
  onNotify: (msg: string) => void;
}) {
  const { content, updateContent } = useCms();
  const [draft, setDraft] = useState(content.site);

  const handleSave = () => {
    updateContent((prev) => ({ ...prev, site: draft }));
    onNotify(lang === 'sw' ? 'Mipangilio ya tovuti imehifadhiwa.' : 'Site settings saved.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
        <h3 className="text-lg font-extrabold text-[#0B4DA2]">
          {lang === 'sw' ? 'Utambulisho & Mawasiliano Makuu' : 'Company Identity & Contacts'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={lang === 'sw' ? 'Jina la Kampuni' : 'Company Name'}
            value={draft.companyName}
            onChange={(v) => setDraft({ ...draft, companyName: v })}
          />
          <TextField
            label={lang === 'sw' ? 'Simu ya Bure / Hotline' : 'Hotline'}
            value={draft.hotline}
            onChange={(v) => setDraft({ ...draft, hotline: v })}
          />
          <TextField
            label={lang === 'sw' ? 'Barua Pepe' : 'Email'}
            value={draft.email}
            onChange={(v) => setDraft({ ...draft, email: v })}
          />
          <TextField
            label={lang === 'sw' ? 'Anwani ya Ofisi' : 'Head Office Address'}
            value={draft.address}
            onChange={(v) => setDraft({ ...draft, address: v })}
          />
          <TextField
            label={lang === 'sw' ? 'Hakimiliki (SW)' : 'Copyright (SW)'}
            value={draft.copyright.sw}
            onChange={(v) => setDraft({ ...draft, copyright: { ...draft.copyright, sw: v } })}
          />
          <TextField
            label={lang === 'sw' ? 'Hakimiliki (EN)' : 'Copyright (EN)'}
            value={draft.copyright.en}
            onChange={(v) => setDraft({ ...draft, copyright: { ...draft.copyright, en: v } })}
          />
        </div>
      </div>

      {/* Home Achievements in Statistics Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
        <h3 className="text-lg font-extrabold text-[#0B4DA2]">
          {lang === 'sw' ? 'Mafanikio katika Takwimu (Ukurasa wa Mwanzo)' : 'Home Statistics Cards'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Beji (SW)"
            value={draft.statsBadge.sw}
            onChange={(v) => setDraft({ ...draft, statsBadge: { ...draft.statsBadge, sw: v } })}
          />
          <TextField
            label="Badge (EN)"
            value={draft.statsBadge.en}
            onChange={(v) => setDraft({ ...draft, statsBadge: { ...draft.statsBadge, en: v } })}
          />
          <TextField
            label="Kichwa Mstari 1 (SW)"
            value={draft.statsHeadingTop.sw}
            onChange={(v) =>
              setDraft({ ...draft, statsHeadingTop: { ...draft.statsHeadingTop, sw: v } })
            }
          />
          <TextField
            label="Kichwa Rangi ya Dhahabu (SW)"
            value={draft.statsHeadingAccent.sw}
            onChange={(v) =>
              setDraft({ ...draft, statsHeadingAccent: { ...draft.statsHeadingAccent, sw: v } })
            }
          />
          <TextAreaField
            label="Maelezo Mafupi (SW)"
            rows={2}
            value={draft.statsSubtitle.sw}
            onChange={(v) =>
              setDraft({ ...draft, statsSubtitle: { ...draft.statsSubtitle, sw: v } })
            }
          />
          <TextAreaField
            label="Subtitle (EN)"
            rows={2}
            value={draft.statsSubtitle.en}
            onChange={(v) =>
              setDraft({ ...draft, statsSubtitle: { ...draft.statsSubtitle, en: v } })
            }
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-slate-100">
          {draft.homeStatCards.map((card, idx) => (
            <div
              key={card.id}
              className="p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 space-y-3"
            >
              <span className="text-xs font-extrabold text-[#0B4DA2] uppercase">
                {lang === 'sw' ? `Kadi #${idx + 1}` : `Card #${idx + 1}`}
              </span>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <TextField
                    label={lang === 'sw' ? 'Namba' : 'Number'}
                    value={card.value}
                    onChange={(v) => {
                      const next = [...draft.homeStatCards];
                      next[idx] = { ...card, value: v };
                      setDraft({ ...draft, homeStatCards: next });
                    }}
                  />
                </div>
                <TextField
                  label="Alama"
                  value={card.suffix}
                  onChange={(v) => {
                    const next = [...draft.homeStatCards];
                    next[idx] = { ...card, suffix: v };
                    setDraft({ ...draft, homeStatCards: next });
                  }}
                />
              </div>
              <TextField
                label="Lebo (SW)"
                value={card.label.sw}
                onChange={(v) => {
                  const next = [...draft.homeStatCards];
                  next[idx] = { ...card, label: { ...card.label, sw: v } };
                  setDraft({ ...draft, homeStatCards: next });
                }}
              />
              <TextField
                label="Label (EN)"
                value={card.label.en}
                onChange={(v) => {
                  const next = [...draft.homeStatCards];
                  next[idx] = { ...card, label: { ...card.label, en: v } };
                  setDraft({ ...draft, homeStatCards: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Home Marquee & Leadership Teaser */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
        <h3 className="text-lg font-extrabold text-[#0B4DA2]">
          {lang === 'sw' ? 'Sehemu ya Huduma & Uongozi (Mwanzo)' : 'Services Marquee & Leadership'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Huduma Juu (SW)"
            value={draft.servicesEyebrow.sw}
            onChange={(v) =>
              setDraft({ ...draft, servicesEyebrow: { ...draft.servicesEyebrow, sw: v } })
            }
          />
          <TextField
            label="Huduma Kichwa (SW)"
            value={draft.servicesTitle.sw}
            onChange={(v) =>
              setDraft({ ...draft, servicesTitle: { ...draft.servicesTitle, sw: v } })
            }
          />
          <TextField
            label={lang === 'sw' ? 'Jina la Kiongozi' : 'Leader Name'}
            value={draft.leadershipName}
            onChange={(v) => setDraft({ ...draft, leadershipName: v })}
          />
          <TextField
            label={lang === 'sw' ? 'Cheo (SW)' : 'Title (SW)'}
            value={draft.leadershipTitle.sw}
            onChange={(v) =>
              setDraft({ ...draft, leadershipTitle: { ...draft.leadershipTitle, sw: v } })
            }
          />
        </div>
        <TextAreaField
          label={lang === 'sw' ? 'Nukuu ya Uongozi (SW)' : 'Quote (SW)'}
          value={draft.leadershipQuote.sw}
          onChange={(v) =>
            setDraft({ ...draft, leadershipQuote: { ...draft.leadershipQuote, sw: v } })
          }
        />
        <TextAreaField
          label={lang === 'sw' ? 'Leadership Quote (EN)' : 'Quote (EN)'}
          value={draft.leadershipQuote.en}
          onChange={(v) =>
            setDraft({ ...draft, leadershipQuote: { ...draft.leadershipQuote, en: v } })
          }
        />
        <ImagePickerField
          lang={lang}
          label={lang === 'sw' ? 'Picha ya Sehemu ya Uongozi' : 'Leadership Feature Image'}
          value={draft.leadershipImage}
          onChange={(src) => setDraft({ ...draft, leadershipImage: src })}
          onNotify={onNotify}
        />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-sm font-extrabold cursor-pointer shadow-sm"
        >
          <Save className="w-4 h-4" />
          <span>{lang === 'sw' ? 'Hifadhi Mipangilio Yote' : 'Save All Settings'}</span>
        </button>
      </div>
    </div>
  );
}

export function AboutSectionEditor({
  lang,
  onNotify,
}: {
  lang: Language;
  onNotify: (msg: string) => void;
}) {
  const { content, updateContent } = useCms();
  const [draft, setDraft] = useState(content.about);

  const handleSave = () => {
    updateContent((prev) => ({ ...prev, about: draft }));
    onNotify(lang === 'sw' ? 'Ukurasa wa Kuhusu EimaTech umehifadhiwa.' : 'About page saved.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <h3 className="text-lg font-extrabold text-[#0B4DA2]">
          {lang === 'sw' ? '1. Utangulizi wa Kampuni' : '1. Company Introduction'}
        </h3>
        <ImagePickerField
          lang={lang}
          label={lang === 'sw' ? 'Picha Kuu ya Kuhusu EimaTech' : 'About Hero Photo'}
          value={draft.image}
          onChange={(src) => setDraft({ ...draft, image: src })}
          onNotify={onNotify}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Kichwa cha Utangulizi (SW)"
            value={draft.introHeading.sw}
            onChange={(v) =>
              setDraft({ ...draft, introHeading: { ...draft.introHeading, sw: v } })
            }
          />
          <TextField
            label="Intro Heading (EN)"
            value={draft.introHeading.en}
            onChange={(v) =>
              setDraft({ ...draft, introHeading: { ...draft.introHeading, en: v } })
            }
          />
          <TextAreaField
            label="Aya ya 1 (SW)"
            value={draft.introBody1.sw}
            onChange={(v) => setDraft({ ...draft, introBody1: { ...draft.introBody1, sw: v } })}
          />
          <TextAreaField
            label="Paragraph 1 (EN)"
            value={draft.introBody1.en}
            onChange={(v) => setDraft({ ...draft, introBody1: { ...draft.introBody1, en: v } })}
          />
          <TextAreaField
            label="Aya ya 2 (SW)"
            value={draft.introBody2.sw}
            onChange={(v) => setDraft({ ...draft, introBody2: { ...draft.introBody2, sw: v } })}
          />
          <TextAreaField
            label="Paragraph 2 (EN)"
            value={draft.introBody2.en}
            onChange={(v) => setDraft({ ...draft, introBody2: { ...draft.introBody2, en: v } })}
          />
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <h3 className="text-lg font-extrabold text-[#0B4DA2]">
          {lang === 'sw' ? '2. Dira (Vision) & 3. Dhamira (Mission)' : '2. Vision & 3. Mission'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextAreaField
            label="Dira (SW)"
            value={draft.vision.sw}
            onChange={(v) => setDraft({ ...draft, vision: { ...draft.vision, sw: v } })}
          />
          <TextAreaField
            label="Vision (EN)"
            value={draft.vision.en}
            onChange={(v) => setDraft({ ...draft, vision: { ...draft.vision, en: v } })}
          />
          <TextAreaField
            label="Dhamira (SW)"
            value={draft.mission.sw}
            onChange={(v) => setDraft({ ...draft, mission: { ...draft.mission, sw: v } })}
          />
          <TextAreaField
            label="Mission (EN)"
            value={draft.mission.en}
            onChange={(v) => setDraft({ ...draft, mission: { ...draft.mission, en: v } })}
          />
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#0B4DA2]">
            {lang === 'sw' ? '4. Maadili ya Msingi' : '4. Core Values'}
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                coreValues: [
                  ...draft.coreValues,
                  {
                    id: `val-${Date.now()}`,
                    iconKey: 'award',
                    title: { sw: 'Thamani Mpya', en: 'New Value' },
                    description: { sw: '', en: '' },
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B4DA2] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'sw' ? 'Ongeza' : 'Add'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {draft.coreValues.map((val, idx) => (
            <div key={val.id} className="p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0B4DA2]">#{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      coreValues: draft.coreValues.filter((c) => c.id !== val.id),
                    })
                  }
                  className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <TextField
                label="Jina (SW)"
                value={val.title.sw}
                onChange={(v) => {
                  const next = [...draft.coreValues];
                  next[idx] = { ...val, title: { ...val.title, sw: v } };
                  setDraft({ ...draft, coreValues: next });
                }}
              />
              <TextAreaField
                label="Maelezo (SW)"
                rows={2}
                value={val.description.sw}
                onChange={(v) => {
                  const next = [...draft.coreValues];
                  next[idx] = { ...val, description: { ...val.description, sw: v } };
                  setDraft({ ...draft, coreValues: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Team Units */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#0B4DA2]">
            {lang === 'sw' ? '5. Timu Yetu (EimaTech)' : '5. Our Team'}
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                teamUnits: [
                  ...draft.teamUnits,
                  {
                    id: `team-${Date.now()}`,
                    iconKey: 'users',
                    role: { sw: 'Kitengo Kipya', en: 'New Unit' },
                    unit: { sw: 'Majukumu', en: 'Department' },
                    summary: { sw: '', en: '' },
                    duties: { sw: [], en: [] },
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B4DA2] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'sw' ? 'Ongeza Timu' : 'Add Unit'}</span>
          </button>
        </div>

        <div className="space-y-4">
          {draft.teamUnits.map((member, idx) => (
            <div key={member.id} className="p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0B4DA2]">{member.role[lang]}</span>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      teamUnits: draft.teamUnits.filter((m) => m.id !== member.id),
                    })
                  }
                  className="text-red-600 hover:bg-red-50 p-1 rounded cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField
                  label="Jina la Timu/Nafasi (SW)"
                  value={member.role.sw}
                  onChange={(v) => {
                    const next = [...draft.teamUnits];
                    next[idx] = { ...member, role: { ...member.role, sw: v } };
                    setDraft({ ...draft, teamUnits: next });
                  }}
                />
                <TextField
                  label="Idara (SW)"
                  value={member.unit.sw}
                  onChange={(v) => {
                    const next = [...draft.teamUnits];
                    next[idx] = { ...member, unit: { ...member.unit, sw: v } };
                    setDraft({ ...draft, teamUnits: next });
                  }}
                />
              </div>
              <TextAreaField
                label="Maelezo Mafupi (SW)"
                rows={2}
                value={member.summary.sw}
                onChange={(v) => {
                  const next = [...draft.teamUnits];
                  next[idx] = { ...member, summary: { ...member.summary, sw: v } };
                  setDraft({ ...draft, teamUnits: next });
                }}
              />
              <TextAreaField
                label="Majukumu (Mstari mmoja kwa kila jukumu — SW)"
                rows={3}
                value={member.duties.sw.join('\n')}
                onChange={(v) => {
                  const next = [...draft.teamUnits];
                  next[idx] = {
                    ...member,
                    duties: { ...member.duties, sw: v.split('\n').filter(Boolean) },
                  };
                  setDraft({ ...draft, teamUnits: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B4DA2] hover:bg-[#1256B5] text-white text-sm font-extrabold cursor-pointer shadow-sm"
        >
          <Save className="w-4 h-4" />
          <span>{lang === 'sw' ? 'Hifadhi Kuhusu EimaTech' : 'Save About Section'}</span>
        </button>
      </div>
    </div>
  );
}

export function StatsReportsEditor({
  lang,
  onPreviewDoc,
  onNotify,
}: {
  lang: Language;
  onPreviewDoc: (doc: PublicationDoc) => void;
  onNotify: (msg: string) => void;
}) {
  const { content, updateContent } = useCms();
  const [editingReportIdx, setEditingReportIdx] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      {/* Sector KPI Metrics */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <h3 className="text-lg font-extrabold text-[#0B4DA2]">
          {lang === 'sw' ? 'Viashiria vya Takwimu za Sekta' : 'Sector KPI Metrics'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {content.sectorStats.map((stat, idx) => (
            <div key={stat.id} className="p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 space-y-2.5">
              <TextField
                label="Kichwa (SW)"
                value={stat.label.sw}
                onChange={(v) =>
                  updateContent((prev) => {
                    const next = [...prev.sectorStats];
                    next[idx] = { ...stat, label: { ...stat.label, sw: v } };
                    return { ...prev, sectorStats: next };
                  })
                }
              />
              <div className="grid grid-cols-2 gap-2">
                <TextField
                  label={lang === 'sw' ? 'Thamani' : 'Value'}
                  value={stat.value}
                  onChange={(v) =>
                    updateContent((prev) => {
                      const next = [...prev.sectorStats];
                      next[idx] = { ...stat, value: v };
                      return { ...prev, sectorStats: next };
                    })
                  }
                />
                <TextField
                  label={lang === 'sw' ? 'Mabadiliko (SW)' : 'Change (SW)'}
                  value={stat.change.sw}
                  onChange={(v) =>
                    updateContent((prev) => {
                      const next = [...prev.sectorStats];
                      next[idx] = { ...stat, change: { ...stat.change, sw: v } };
                      return { ...prev, sectorStats: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Share */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <h3 className="text-lg font-extrabold text-[#0B4DA2]">
          {lang === 'sw' ? 'Hisa za Soko (Watoa Huduma)' : 'Operator Market Share'}
        </h3>
        <div className="space-y-2.5">
          {content.marketShare.map((row, idx) => (
            <div key={row.operator} className="grid grid-cols-1 md:grid-cols-4 gap-2 p-3 rounded-lg bg-[#F4F7FC] border border-slate-200">
              <TextField
                label="Mtoa Huduma"
                value={row.operator}
                onChange={(v) =>
                  updateContent((prev) => {
                    const next = [...prev.marketShare];
                    next[idx] = { ...row, operator: v };
                    return { ...prev, marketShare: next };
                  })
                }
              />
              <TextField
                label="Laini"
                value={row.subscriptions}
                onChange={(v) =>
                  updateContent((prev) => {
                    const next = [...prev.marketShare];
                    next[idx] = { ...row, subscriptions: v };
                    return { ...prev, marketShare: next };
                  })
                }
              />
              <TextField
                label="Asilimia (%)"
                value={String(row.sharePercent)}
                onChange={(v) =>
                  updateContent((prev) => {
                    const next = [...prev.marketShare];
                    next[idx] = { ...row, sharePercent: Number(v) || 0 };
                    return { ...prev, marketShare: next };
                  })
                }
              />
              <TextField
                label="Teknolojia"
                value={row.technology}
                onChange={(v) =>
                  updateContent((prev) => {
                    const next = [...prev.marketShare];
                    next[idx] = { ...row, technology: v };
                    return { ...prev, marketShare: next };
                  })
                }
              />
            </div>
          ))}
        </div>
      </div>

      {/* Quarterly Reports with PDF-only uploader */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#0B4DA2]">
            {lang === 'sw' ? 'Ripoti za Robo Mwaka (PDF Pekee)' : 'Quarterly Reports (PDF Only)'}
          </h3>
          <button
            type="button"
            onClick={() => {
              const newRep = {
                id: `rep-${Date.now()}`,
                quarter: 'Q4 2026',
                date: new Date().toLocaleDateString(),
                title: { sw: 'Ripoti Mpya ya Takwimu', en: 'New Statistics Report' },
                highlights: { sw: 'Muhtasari wa matokeo ya robo mwaka.', en: 'Quarterly summary.' },
                fileSize: 'PDF',
                published: true,
              };
              updateContent((prev) => ({
                ...prev,
                quarterlyReports: [newRep, ...prev.quarterlyReports],
              }));
              setEditingReportIdx(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B4DA2] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'sw' ? 'Ongeza Ripoti' : 'Add Report'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {content.quarterlyReports.map((rep, idx) => (
            <div key={rep.id} className="p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#0B4DA2]">{rep.quarter}</span>
                  <span className="text-sm font-bold text-slate-900">{rep.title[lang]}</span>
                  {rep.pdfMediaId && (
                    <CheckCircle2 className="w-4 h-4 text-[#00A35A]" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingReportIdx(editingReportIdx === idx ? null : idx)}
                    className="px-2.5 py-1 rounded border border-[#0B4DA2] text-[#0B4DA2] text-xs font-bold cursor-pointer"
                  >
                    {editingReportIdx === idx
                      ? lang === 'sw'
                        ? 'Funga'
                        : 'Done'
                      : lang === 'sw'
                      ? 'Hariri'
                      : 'Edit'}
                  </button>
                  <ConfirmDeleteButton
                    lang={lang}
                    onConfirm={() => {
                      updateContent((prev) => ({
                        ...prev,
                        quarterlyReports: prev.quarterlyReports.filter((r) => r.id !== rep.id),
                      }));
                      onNotify(lang === 'sw' ? 'Ripoti imefutwa.' : 'Report deleted.');
                    }}
                  />
                </div>
              </div>

              {editingReportIdx === idx && (
                <div className="pt-3 border-t border-slate-200 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <TextField
                      label="Robo Mwaka"
                      value={rep.quarter}
                      onChange={(v) =>
                        updateContent((prev) => {
                          const next = [...prev.quarterlyReports];
                          next[idx] = { ...rep, quarter: v };
                          return { ...prev, quarterlyReports: next };
                        })
                      }
                    />
                    <TextField
                      label="Tarehe"
                      value={rep.date}
                      onChange={(v) =>
                        updateContent((prev) => {
                          const next = [...prev.quarterlyReports];
                          next[idx] = { ...rep, date: v };
                          return { ...prev, quarterlyReports: next };
                        })
                      }
                    />
                    <TextField
                      label="Kichwa (SW)"
                      value={rep.title.sw}
                      onChange={(v) =>
                        updateContent((prev) => {
                          const next = [...prev.quarterlyReports];
                          next[idx] = { ...rep, title: { ...rep.title, sw: v } };
                          return { ...prev, quarterlyReports: next };
                        })
                      }
                    />
                    <TextField
                      label="Title (EN)"
                      value={rep.title.en}
                      onChange={(v) =>
                        updateContent((prev) => {
                          const next = [...prev.quarterlyReports];
                          next[idx] = { ...rep, title: { ...rep.title, en: v } };
                          return { ...prev, quarterlyReports: next };
                        })
                      }
                    />
                  </div>
                  <PdfPickerField
                    lang={lang}
                    label={lang === 'sw' ? 'Faili la Ripoti (PDF Pekee)' : 'Report File (PDF Only)'}
                    pdfMediaId={rep.pdfMediaId}
                    pdfFileName={rep.pdfFileName}
                    fileSize={rep.fileSize}
                    onNotify={onNotify}
                    onSelectPdf={(asset) =>
                      updateContent((prev) => {
                        const next = [...prev.quarterlyReports];
                        next[idx] = {
                          ...rep,
                          pdfMediaId: asset.id,
                          pdfFileName: asset.name,
                          fileSize: `${formatBytes(asset.size)} PDF`,
                        };
                        return { ...prev, quarterlyReports: next };
                      })
                    }
                    onClearPdf={() =>
                      updateContent((prev) => {
                        const next = [...prev.quarterlyReports];
                        next[idx] = { ...rep, pdfMediaId: undefined, pdfFileName: undefined };
                        return { ...prev, quarterlyReports: next };
                      })
                    }
                    onPreviewPdf={() =>
                      onPreviewDoc({
                        id: rep.id,
                        category: 'stats',
                        refCode: `STAT/${rep.quarter}`,
                        year: '2026',
                        date: rep.date,
                        title: rep.title,
                        summary: rep.highlights,
                        fileSize: rep.fileSize,
                        format: 'PDF',
                        pdfMediaId: rep.pdfMediaId,
                        pdfFileName: rep.pdfFileName,
                      })
                    }
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactFaqsEditor({
  lang,
  onNotify,
}: {
  lang: Language;
  onNotify: (msg: string) => void;
}) {
  const { content, updateContent } = useCms();

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#0B4DA2]">
            {lang === 'sw' ? 'Ofisi za Kanda' : 'Zonal Offices'}
          </h3>
          <button
            type="button"
            onClick={() =>
              updateContent((prev) => ({
                ...prev,
                zonalOffices: [
                  ...prev.zonalOffices,
                  {
                    id: `office-${Date.now()}`,
                    name: { sw: 'Ofisi Mpya', en: 'New Office' },
                    address: '',
                    phone: '',
                    email: '',
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B4DA2] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'sw' ? 'Ongeza Ofisi' : 'Add Office'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {content.zonalOffices.map((office, idx) => (
            <div key={office.id} className="p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-[#0B4DA2]">{office.name[lang]}</span>
                <ConfirmDeleteButton
                  lang={lang}
                  onConfirm={() => {
                    updateContent((prev) => ({
                      ...prev,
                      zonalOffices: prev.zonalOffices.filter((o) => o.id !== office.id),
                    }));
                    onNotify(lang === 'sw' ? 'Ofisi imefutwa.' : 'Office deleted.');
                  }}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField
                  label="Jina la Ofisi (SW)"
                  value={office.name.sw}
                  onChange={(v) =>
                    updateContent((prev) => {
                      const next = [...prev.zonalOffices];
                      next[idx] = { ...office, name: { ...office.name, sw: v } };
                      return { ...prev, zonalOffices: next };
                    })
                  }
                />
                <TextField
                  label="Simu"
                  value={office.phone}
                  onChange={(v) =>
                    updateContent((prev) => {
                      const next = [...prev.zonalOffices];
                      next[idx] = { ...office, phone: v };
                      return { ...prev, zonalOffices: next };
                    })
                  }
                />
                <TextField
                  label="Anwani"
                  value={office.address}
                  onChange={(v) =>
                    updateContent((prev) => {
                      const next = [...prev.zonalOffices];
                      next[idx] = { ...office, address: v };
                      return { ...prev, zonalOffices: next };
                    })
                  }
                />
                <TextField
                  label="Barua Pepe"
                  value={office.email}
                  onChange={(v) =>
                    updateContent((prev) => {
                      const next = [...prev.zonalOffices];
                      next[idx] = { ...office, email: v };
                      return { ...prev, zonalOffices: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#0B4DA2]">
            {lang === 'sw' ? 'Maswali Yanayoulizwa Mara kwa Mara (FAQ)' : 'Frequently Asked Questions'}
          </h3>
          <button
            type="button"
            onClick={() =>
              updateContent((prev) => ({
                ...prev,
                faqs: [
                  ...prev.faqs,
                  {
                    id: `faq-${Date.now()}`,
                    question: { sw: 'Swali jipya?', en: 'New question?' },
                    answer: { sw: '', en: '' },
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B4DA2] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'sw' ? 'Ongeza Swali' : 'Add FAQ'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {content.faqs.map((faq, idx) => (
            <div key={faq.id} className="p-4 rounded-xl bg-[#F4F7FC] border border-slate-200 space-y-2.5">
              <div className="flex justify-between items-center gap-2">
                <span className="text-xs font-extrabold text-[#0B4DA2]">FAQ #{idx + 1}</span>
                <ConfirmDeleteButton
                  lang={lang}
                  onConfirm={() => {
                    updateContent((prev) => ({
                      ...prev,
                      faqs: prev.faqs.filter((f) => f.id !== faq.id),
                    }));
                    onNotify(lang === 'sw' ? 'Swali limefutwa.' : 'FAQ deleted.');
                  }}
                />
              </div>
              <TextField
                label="Swali (SW)"
                value={faq.question.sw}
                onChange={(v) =>
                  updateContent((prev) => {
                    const next = [...prev.faqs];
                    next[idx] = { ...faq, question: { ...faq.question, sw: v } };
                    return { ...prev, faqs: next };
                  })
                }
              />
              <TextAreaField
                label="Jibu (SW)"
                rows={2}
                value={faq.answer.sw}
                onChange={(v) =>
                  updateContent((prev) => {
                    const next = [...prev.faqs];
                    next[idx] = { ...faq, answer: { ...faq.answer, sw: v } };
                    return { ...prev, faqs: next };
                  })
                }
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
