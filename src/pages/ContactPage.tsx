import { useState, FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ShieldAlert,
  Smartphone,
  ChevronDown,
} from 'lucide-react';
import { Language, UI_COPY } from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { PageBanner } from '../components/PageBanner';
import { useCms } from '../context/CmsContext';

interface ContactPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onNotify: (msg: string) => void;
}

export function ContactPage({ lang, onNavigate, onNotify }: ContactPageProps) {
  const { content } = useCms();
  const { site, zonalOffices, faqs } = content;

  const [imeiInput, setImeiInput] = useState('');
  const [imeiResult, setImeiResult] = useState<'idle' | 'valid' | 'invalid'>('idle');

  const [reportPhone, setReportPhone] = useState('');
  const [reportCategory, setReportCategory] = useState('sms_scam');
  const [reportDesc, setReportDesc] = useState('');
  const [reportRef, setReportRef] = useState<string | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? '');

  const handleImeiCheck = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = imeiInput.replace(/\D/g, '');
    setImeiResult(cleaned.length === 15 ? 'valid' : 'invalid');
  };

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reportPhone.trim() || !reportDesc.trim()) return;
    const generated = `TZCERT-${Math.floor(100000 + Math.random() * 900000)}`;
    setReportRef(generated);
    onNotify(
      lang === 'sw'
        ? `Ripoti imepokelewa (Kumb: ${generated}).`
        : `Report received (Ref: ${generated}).`
    );
  };

  return (
    <div className="bg-white">
      <PageBanner
        lang={lang}
        eyebrow={lang === 'sw' ? 'Dawati la Huduma kwa Mlaji' : 'Consumer Help Desk'}
        title={lang === 'sw' ? 'Wasiliana Nasi na Zana za Mlaji' : 'Contact Us & Consumer Tools'}
        subtitle={
          lang === 'sw'
            ? `Piga simu ya bure ${site.hotline}, hakiki IMEI ya simu, ripoti ulaghai mtandaoni (15040) au tembelea ofisi zetu (${site.email}).`
            : `Call toll-free ${site.hotline}, check handset IMEI, report online scams (15040), or reach us at ${site.email}.`
        }
        breadcrumbLabel={lang === 'sw' ? 'Wasiliana Nasi' : 'Contact Us'}
        onNavigate={onNavigate}
      />

      {/* Interactive Consumer Verification & Reporting Tools */}
      <section className="bg-[#F4F7FC] py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: IMEI Check */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#1256B5]/10 text-[#1256B5] flex items-center justify-center">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0B4DA2]">{UI_COPY.verifyImei[lang]}</h2>
                <p className="text-sm text-slate-600 font-mono">Piga *#06# au *150*00#</p>
              </div>
            </div>

            <p className="text-[15px] text-slate-600 leading-relaxed">
              {lang === 'sw'
                ? 'Ingiza tarakimu 15 za namba ya IMEI ya simu yako hapa chini ili kuhakiki uhalali wa muundo wake.'
                : 'Enter your handset’s 15-digit IMEI number below to validate its format.'}
            </p>

            <form onSubmit={handleImeiCheck} className="space-y-4">
              <input
                type="text"
                value={imeiInput}
                onChange={(e) => {
                  setImeiInput(e.target.value);
                  setImeiResult('idle');
                }}
                placeholder="358912045678901"
                maxLength={17}
                className="w-full px-4 py-3 border border-slate-300 rounded-md font-mono text-base focus:outline-none focus:border-[#1256B5]"
              />
              <button
                type="submit"
                className="w-full py-3 bg-[#1256B5] hover:bg-[#0B4DA2] text-white text-[15px] font-bold rounded-md cursor-pointer transition-colors"
              >
                {lang === 'sw' ? 'Hakiki Namba ya IMEI' : 'Verify IMEI Number'}
              </button>
            </form>

            {imeiResult === 'valid' && (
              <div className="p-4 bg-[#00A35A]/10 border border-[#00A35A]/30 rounded-md text-sm text-[#00874A] space-y-1">
                <p className="font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {lang === 'sw' ? 'Muundo wa IMEI ni sahihi!' : 'IMEI format is valid!'}
                </p>
                <p>
                  {lang === 'sw'
                    ? 'Kwa uthibitisho wa kanzidata ya taifa (CEIR), piga *150*00#.'
                    : 'For live national CEIR verification, dial *150*00# on your device.'}
                </p>
              </div>
            )}
            {imeiResult === 'invalid' && (
              <div className="p-4 bg-amber-50 border border-amber-300 rounded-md text-sm text-amber-900">
                {lang === 'sw'
                  ? 'Tafadhali weka tarakimu 15 sahihi za IMEI.'
                  : 'Please enter a valid 15-digit IMEI number.'}
              </div>
            )}
          </div>

          {/* Right: Report Fraud / Feedback Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-lg bg-[#00A35A]/10 text-[#00A35A] flex items-center justify-center">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Ripoti Ulaghai au Tuma Maoni' : 'Report Fraud or Send Feedback'}
                </h2>
                <p className="text-sm text-slate-600 font-mono">TZ-CERT · Shortcode 15040</p>
              </div>
            </div>

            {reportRef ? (
              <div className="p-8 bg-[#EAF2FC] border border-[#1256B5]/25 rounded-lg text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#00A35A] mx-auto" />
                <h3 className="text-xl font-bold text-[#0B4DA2]">
                  {lang === 'sw' ? 'Asante! Ujumbe Umepokelewa' : 'Report Submitted Successfully'}
                </h3>
                <p className="font-mono text-xl font-bold text-[#1256B5]">{reportRef}</p>
                <button
                  type="button"
                  onClick={() => {
                    setReportRef(null);
                    setReportPhone('');
                    setReportDesc('');
                  }}
                  className="mt-2 px-5 py-2.5 bg-[#0B4DA2] text-white text-sm font-semibold rounded-md cursor-pointer"
                >
                  {lang === 'sw' ? 'Tuma Ripoti Nyingine' : 'Submit Another'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B4DA2] mb-1.5">
                      {lang === 'sw' ? 'Namba ya Simu / Chanzo' : 'Phone Number / Source'}
                    </label>
                    <input
                      type="text"
                      required
                      value={reportPhone}
                      onChange={(e) => setReportPhone(e.target.value)}
                      placeholder="+255 7XX XXX XXX"
                      className="w-full px-4 py-3 border border-slate-300 rounded-md font-mono text-[15px] focus:outline-none focus:border-[#1256B5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0B4DA2] mb-1.5">
                      {lang === 'sw' ? 'Aina ya Taarifa' : 'Category'}
                    </label>
                    <select
                      value={reportCategory}
                      onChange={(e) => setReportCategory(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-md text-[15px] bg-white focus:outline-none focus:border-[#1256B5]"
                    >
                      <option value="sms_scam">{lang === 'sw' ? 'Ujumbe wa Utapeli (SMS)' : 'SMS / Mobile Money Scam'}</option>
                      <option value="service_quality">{lang === 'sw' ? 'Malalamiko ya Huduma' : 'Service Quality Complaint'}</option>
                      <option value="feedback">{lang === 'sw' ? 'Maoni / Ushauri' : 'General Feedback'}</option>
                      <option value="unlicensed">{lang === 'sw' ? 'Huduma Bila Leseni' : 'Unlicensed Service'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B4DA2] mb-1.5">
                    {lang === 'sw' ? 'Maelezo Kamili' : 'Detailed Message'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={reportDesc}
                    onChange={(e) => setReportDesc(e.target.value)}
                    placeholder={
                      lang === 'sw'
                        ? 'Andika maelezo ya tukio au maoni yako...'
                        : 'Describe your inquiry, complaint, or incident...'
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-md text-[15px] focus:outline-none focus:border-[#1256B5]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 bg-[#00A35A] hover:bg-[#00874A] text-white text-[15px] font-bold rounded-md cursor-pointer transition-colors"
                >
                  {lang === 'sw' ? 'Wasilisha Sasa' : 'Submit Report'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Zonal Offices Directory */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0B4DA2] mb-8">
            {lang === 'sw' ? 'Ofisi Kuu na Ofisi za Kanda' : 'Headquarters & Zonal Offices'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zonalOffices.map((office) => (
              <div
                key={office.id}
                className="p-6 bg-[#F4F7FC] border border-slate-200 rounded-lg space-y-3"
              >
                <h3 className="text-lg font-bold text-[#0B4DA2]">{office.name[lang]}</h3>
                <p className="text-[15px] text-slate-700 flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="w-5 h-5 text-[#1256B5] shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </p>
                <p className="text-[15px] font-mono text-slate-800 flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#1256B5] shrink-0" />
                  <span>{office.phone}</span>
                </p>
                <p className="text-[15px] text-slate-700 flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#1256B5] shrink-0" />
                  <span>{office.email}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className="bg-[#F4F7FC] py-14 lg:py-20 border-t border-slate-200">
        <div className="max-w-[960px] mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0B4DA2] mb-8">
            {lang === 'sw' ? 'Maswali ya Mara kwa Mara (FAQs)' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-lg font-bold text-[#0B4DA2]">{faq.question[lang]}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1256B5] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-base text-slate-700 leading-relaxed border-t border-slate-100">
                      {faq.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
