import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Eye,
  Handshake,
  Headphones,
  Heart,
  Lightbulb,
  MapPin,
  Palette,
  Server,
  ShieldCheck,
  Target,
  UserCheck,
  Users,
} from 'lucide-react';
import { Language, UI_COPY } from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { PageBanner } from '../components/PageBanner';
import { IsoBadge } from '../components/Emblem';
import { MediaImage } from '../components/MediaImage';
import { CoreValueEntry, TeamUnitEntry, useCms } from '../context/CmsContext';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

const VALUE_ICON_MAP: Record<
  CoreValueEntry['iconKey'],
  { icon: typeof ShieldCheck; iconBg: string }
> = {
  shield: { icon: ShieldCheck, iconBg: 'bg-[#0B4DA2]/10 text-[#0B4DA2]' },
  lightbulb: { icon: Lightbulb, iconBg: 'bg-[#F4B400]/15 text-[#8A6304]' },
  award: { icon: Award, iconBg: 'bg-[#00A35A]/10 text-[#00A35A]' },
  heart: { icon: Heart, iconBg: 'bg-[#1256B5]/10 text-[#1256B5]' },
  handshake: { icon: Handshake, iconBg: 'bg-[#00A35A]/10 text-[#00A35A]' },
  userCheck: { icon: UserCheck, iconBg: 'bg-[#0B4DA2]/10 text-[#0B4DA2]' },
};

const TEAM_ICON_MAP: Record<TeamUnitEntry['iconKey'], typeof Users> = {
  users: Users,
  code: Code2,
  server: Server,
  shield: ShieldCheck,
  palette: Palette,
  headphones: Headphones,
};

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const { content } = useCms();
  const { about, site } = content;

  return (
    <div className="bg-white">
      <PageBanner
        lang={lang}
        eyebrow={site.companyName}
        title={lang === 'sw' ? 'Kuhusu EimaTech' : 'About EimaTech'}
        subtitle={
          lang === 'sw'
            ? `Fahamu zaidi kuhusu ${site.companyName} — utangulizi, dira, dhamira, maadili yetu ya msingi na timu yetu.`
            : `Get to know ${site.companyName} — our introduction, vision, mission, core values, and dedicated team.`
        }
        breadcrumbLabel={lang === 'sw' ? 'Kuhusu EimaTech' : 'About EimaTech'}
        onNavigate={onNavigate}
      />

      {/* 1. UTANGULIZI */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 h-full min-h-[340px] relative shadow-xs">
              <MediaImage
                src={about.image}
                alt={site.companyName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#083370]/92 via-[#083370]/60 to-transparent p-6 text-white">
                <p className="text-sm font-mono font-bold text-[#FFD11A]">
                  {site.companyName}
                </p>
                <p className="text-base font-semibold flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4 text-[#FFD11A] shrink-0" />
                  <span>{about.locationLabel}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-extrabold uppercase tracking-wider text-[#1256B5]">
                {lang === 'sw' ? 'Utangulizi' : 'Introduction'}
              </span>
              <IsoBadge label={UI_COPY.isoLabel[lang]} />
            </div>

            <h2 className="text-3xl lg:text-[2.1rem] font-extrabold text-[#0B4DA2] tracking-tight leading-tight">
              {about.introHeading[lang]}
            </h2>

            <p className="text-[1.03rem] text-slate-700 leading-relaxed">
              {about.introBody1[lang]}
            </p>

            <p className="text-base text-slate-700 leading-relaxed">
              {about.introBody2[lang]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-200">
              <div className="p-4 rounded-lg bg-[#F4F7FC] border border-slate-200">
                <p className="text-sm font-extrabold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Suluhisho za Kisasa' : 'Modern Solutions'}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {lang === 'sw' ? 'Wavuti, Simu & Cloud' : 'Web, Mobile & Cloud'}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F4F7FC] border border-slate-200">
                <p className="text-sm font-extrabold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Usalama Kwanza' : 'Security First'}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {lang === 'sw' ? 'Ulinzi wa Data & Mifumo' : 'Data & System Safety'}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F4F7FC] border border-slate-200">
                <p className="text-sm font-extrabold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Msaada Endelevu' : 'Dedicated Care'}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {lang === 'sw' ? 'Ushauri & Mafunzo' : 'Advisory & Training'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIRA (VISION) & 3. DHAMIRA (MISSION) */}
      <section className="bg-[#F4F7FC] py-14 lg:py-20 border-y border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#1256B5] mb-1.5">
              {lang === 'sw' ? 'Mwelekeo Wetu' : 'Our Direction'}
            </p>
            <h2 className="text-3xl font-extrabold text-[#0B4DA2]">
              {lang === 'sw' ? 'Dira na Dhamira Yetu' : 'Vision & Mission'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="p-8 bg-white border border-slate-200 border-t-4 border-t-[#0B4DA2] rounded-xl shadow-xs space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-lg bg-[#0B4DA2]/10 text-[#0B4DA2] flex items-center justify-center shrink-0">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-[#0B4DA2]">
                    {lang === 'sw' ? 'Dira (Vision)' : 'Vision'}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1256B5]">
                    {lang === 'sw' ? 'Tunapotaka kufika' : 'Where we want to go'}
                  </p>
                </div>
              </div>
              <p className="text-[1.03rem] text-slate-700 leading-relaxed">
                {about.vision[lang]}
              </p>
            </div>

            {/* Mission */}
            <div className="p-8 bg-white border border-slate-200 border-t-4 border-t-[#00A35A] rounded-xl shadow-xs space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-lg bg-[#00A35A]/10 text-[#00A35A] flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-[#0B4DA2]">
                    {lang === 'sw' ? 'Dhamira (Mission)' : 'Mission'}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#00A35A]">
                    {lang === 'sw' ? 'Tutakavyofika huko' : 'How we will get there'}
                  </p>
                </div>
              </div>
              <p className="text-[1.03rem] text-slate-700 leading-relaxed">
                {about.mission[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MAADILI YA MSINGI (CORE VALUES) */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#1256B5] mb-1.5">
              {lang === 'sw' ? 'Misingi Yetu ya Kazi' : 'What Guides Us'}
            </p>
            <h2 className="text-3xl font-extrabold text-[#0B4DA2]">
              {lang === 'sw' ? 'Maadili ya Msingi' : 'Core Values'}
            </h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              {lang === 'sw'
                ? 'Maadili haya yanaongoza kila uamuzi, ubunifu na huduma tunayotoa kwa wateja wetu kila siku.'
                : 'These values guide every decision, innovation, and client interaction across EimaTech Tanzania Limited.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.coreValues.map((val) => {
              const meta = VALUE_ICON_MAP[val.iconKey] ?? VALUE_ICON_MAP.shield;
              const Icon = meta.icon;
              return (
                <div
                  key={val.id}
                  className="p-7 bg-white border border-slate-200 rounded-xl hover:border-[#1256B5]/60 hover:shadow-sm transition-all space-y-4"
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${meta.iconBg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B4DA2]">
                    {val.title[lang]}
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-relaxed">
                    {val.description[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TIMU YETU (OUR TEAM & RESPONSIBILITIES) */}
      <section className="bg-[#F4F7FC] py-14 lg:py-20 border-t border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#1256B5] mb-1.5">
              {lang === 'sw' ? 'Watu Wetu na Majukumu' : 'Our People & Roles'}
            </p>
            <h2 className="text-3xl font-extrabold text-[#0B4DA2]">
              {lang === 'sw'
                ? 'Timu Yetu — EimaTech'
                : 'Our Team — EimaTech'}
            </h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">
              {lang === 'sw'
                ? 'Timu ya EimaTech Tanzania Limited imeundwa na wataalamu wenye majukumu maalum wanaoshirikiana kufanikisha kila mradi kwa ubora na wakati.'
                : 'EimaTech Tanzania Limited brings together specialized teams collaborating closely to deliver every project securely, on time, and to the highest standard.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.teamUnits.map((member) => {
              const Icon = TEAM_ICON_MAP[member.iconKey] ?? Users;
              return (
                <div
                  key={member.id}
                  className="p-6 bg-white border border-slate-200 rounded-xl shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-[#0B4DA2] text-[#FFD11A] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-extrabold text-[#0B4DA2] leading-snug">
                          {member.role[lang]}
                        </h3>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#1256B5] mt-0.5">
                          {member.unit[lang]}
                        </p>
                      </div>
                    </div>

                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      {member.summary[lang]}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {member.duties[lang].map((duty) => (
                      <li
                        key={duty}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00A35A] shrink-0 mt-0.5" />
                        <span>{duty}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-[#0B4DA2] text-white py-12 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl lg:text-3xl font-extrabold leading-snug">
              {lang === 'sw'
                ? 'Uko tayari kushirikiana na EimaTech Tanzania Limited?'
                : 'Ready to partner with EimaTech Tanzania Limited?'}
            </h2>
            <p className="mt-2 text-base text-white/85">
              {lang === 'sw'
                ? 'Wasiliana na timu yetu leo kujadili mradi wako, mfumo au mahitaji ya kiteknolojia.'
                : 'Reach out to our team today to discuss your digital project, system, or technology needs.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FFD11A] hover:bg-amber-300 text-[#0B3E87] text-[15px] font-extrabold transition-colors cursor-pointer"
            >
              <span>{lang === 'sw' ? 'Wasiliana Nasi' : 'Contact Us'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
