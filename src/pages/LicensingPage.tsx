import { useState } from 'react';
import {
  Search,
  CheckCircle2,
  ArrowRight,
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
} from 'lucide-react';
import {
  Language,
  SAMPLE_OPERATORS,
  ServiceCardItem,
  UI_COPY,
} from '../data/tcraData';
import { PageRoute } from '../data/pagesData';
import { PageBanner } from '../components/PageBanner';
import { useCms } from '../context/CmsContext';

interface LicensingPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (service: ServiceCardItem) => void;
}

export function LicensingPage({
  lang,
  onNavigate,
  onSelectService,
}: LicensingPageProps) {
  const { content } = useCms();
  const publishedServices = content.services.filter((s) => s.published !== false);

  const [operatorQuery, setOperatorQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    {
      key: 'all',
      label: {
        sw: `Huduma Zote (${publishedServices.length})`,
        en: `All Services (${publishedServices.length})`,
      },
    },
    { key: 'Leseni', label: { sw: 'Leseni', en: 'Licensing' } },
    { key: 'Usalama', label: { sw: 'Usalama', en: 'Cybersecurity' } },
    { key: 'Udhibiti', label: { sw: 'Udhibiti', en: 'Regulation' } },
    { key: 'Ubunifu', label: { sw: 'Ubunifu', en: 'Innovation' } },
  ];

  const filteredServices =
    selectedCategory === 'all'
      ? publishedServices
      : publishedServices.filter(
          (s) =>
            s.category.sw === selectedCategory ||
            (selectedCategory === 'Udhibiti' &&
              (s.id === 'broadcasting' || s.id === 'telecom-tech' || s.id === 'spectrum'))
        );

  const filteredOperators = SAMPLE_OPERATORS.filter((op) => {
    const q = operatorQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      op.name.toLowerCase().includes(q) ||
      op.licenseNumber.toLowerCase().includes(q) ||
      op.category[lang].toLowerCase().includes(q)
    );
  });

  const renderIcon = (key: ServiceCardItem['iconKey']) => {
    const cls = 'w-6 h-6';
    switch (key) {
      case 'globe': return <Globe className={cls} />;
      case 'chart': return <BarChart3 className={cls} />;
      case 'package': return <Package className={cls} />;
      case 'radio': return <Radio className={cls} />;
      case 'tower': return <RadioTower className={cls} />;
      case 'waves': return <Waves className={cls} />;
      case 'shield': return <ShieldCheck className={cls} />;
      case 'users': return <Users className={cls} />;
      case 'headset': return <Headphones className={cls} />;
      case 'mapPin': return <MapPin className={cls} />;
      case 'recycle': return <Recycle className={cls} />;
      case 'fileCheck': return <FileCheck2 className={cls} />;
    }
  };

  return (
    <div className="bg-white">
      <PageBanner
        lang={lang}
        eyebrow={lang === 'sw' ? 'Lango la Tanzanite & Huduma Zote' : 'Tanzanite Portal & Regulatory Services'}
        title={lang === 'sw' ? 'Leseni na Huduma (Tunachofanya)' : 'Licensing & Services'}
        subtitle={
          lang === 'sw'
            ? 'Pata maelezo kamili ya huduma zote 12 za TCRA, mfumo wa leseni jumuishi (CLF), na tafuta watoa huduma walioidhinishwa nchini.'
            : 'Explore all 12 core TCRA services, the Converged Licensing Framework (CLF), and verify licensed operators nationwide.'
        }
        breadcrumbLabel={lang === 'sw' ? 'Leseni na Huduma' : 'Licensing & Services'}
        onNavigate={onNavigate}
      />

      {/* CLF Framework Overview */}
      <section className="bg-[#F4F7FC] py-12 lg:py-16 border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B4DA2] mb-6">
            {lang === 'sw' ? 'Madaraja 4 ya Mfumo wa Leseni Jumuishi (CLF)' : '4 Classes of the Converged Licensing Framework (CLF)'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { code: 'NF', title: { sw: 'Miundombinu ya Mtandao', en: 'Network Facilities' }, desc: { sw: 'Minara, nyaya za mkongo wa taifa na mifumo ya mawasiliano.', en: 'Towers, fiber backbone, and physical transmission assets.' } },
              { code: 'NS', title: { sw: 'Huduma za Mtandao', en: 'Network Services' }, desc: { sw: 'Uendeshaji wa mitandao ya simu, intaneti na mawimbi.', en: 'Operation of mobile, satellite, and broadband networks.' } },
              { code: 'AS', title: { sw: 'Maombi ya Huduma', en: 'Application Services' }, desc: { sw: 'Huduma za simu, ISP, SMS na mifumo ya kidijitali.', en: 'ISPs, voice, messaging, and digital application platforms.' } },
              { code: 'CS', title: { sw: 'Huduma za Maudhui', en: 'Content Services' }, desc: { sw: 'Vituo vya redio, televisheni na maudhui mtandaoni.', en: 'Radio, television, and licensed online content creators.' } },
            ].map((cls) => (
              <div key={cls.code} className="p-6 bg-white border border-slate-200 rounded-lg">
                <span className="inline-block font-mono text-xl font-bold text-[#1256B5] mb-2">
                  {cls.code}
                </span>
                <h3 className="text-lg font-bold text-[#0B4DA2]">{cls.title[lang]}</h3>
                <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">{cls.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 12 Services Graphic Cards Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <h2 className="text-3xl font-bold text-[#0B4DA2]">{UI_COPY.servicesTitle[lang]}</h2>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    selectedCategory === cat.key
                      ? 'bg-[#0B4DA2] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="group relative flex flex-col text-left p-6 bg-white border border-slate-200 rounded-lg hover:border-[#1256B5] hover:shadow-md transition-all cursor-pointer overflow-hidden"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className={`w-13 h-13 rounded-lg flex items-center justify-center shrink-0 ${service.accentBg} ${service.accentText}`}
                  >
                    {renderIcon(service.iconKey)}
                  </div>
                  <span className="text-xs font-semibold text-slate-500 pt-1">
                    {service.category[lang]}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0B4DA2] group-hover:text-[#1256B5] transition-colors leading-snug">
                  {service.title[lang]}
                </h3>
                <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed flex-1">
                  {service.shortDesc[lang]}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 w-full">
                  <span className="text-sm font-semibold text-[#1256B5] inline-flex items-center gap-1.5">
                    <span>{UI_COPY.viewDetails[lang]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-mono text-slate-500 truncate max-w-[140px]">
                    {service.portalLabel[lang]}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Licensed Operator Search Directory */}
      <section className="bg-[#F4F7FC] py-14 lg:py-20 border-t border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-[#0B4DA2]">
                {lang === 'sw' ? 'Tafuta Mtoa Huduma Aliyeidhinishwa' : 'Verify Licensed Operators'}
              </h2>
              <p className="mt-2 text-base text-slate-600">
                {lang === 'sw'
                  ? 'Hakiki uhalali wa kampuni za simu, intaneti, utangazaji na usafirishaji vifurushi.'
                  : 'Search Tanzania’s registry of active telecom, broadcasting, and courier licensees.'}
              </p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={operatorQuery}
                onChange={(e) => setOperatorQuery(e.target.value)}
                placeholder={lang === 'sw' ? 'Andika jina au namba ya leseni...' : 'Search name or license no...'}
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-300 rounded-md text-[15px] focus:outline-none focus:border-[#1256B5]"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#0B4DA2] text-white text-sm">
                <tr>
                  <th className="py-4 px-5 font-semibold">{lang === 'sw' ? 'Mtoa Huduma' : 'Operator Name'}</th>
                  <th className="py-4 px-5 font-semibold">{lang === 'sw' ? 'Namba ya Leseni' : 'License Number'}</th>
                  <th className="py-4 px-5 font-semibold">{lang === 'sw' ? 'Kategoria' : 'Category'}</th>
                  <th className="py-4 px-5 font-semibold">{lang === 'sw' ? 'Hali' : 'Status'}</th>
                  <th className="py-4 px-5 font-semibold text-right">{lang === 'sw' ? 'Mwisho' : 'Expiry'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[15px]">
                {filteredOperators.map((op) => (
                  <tr key={op.id} className="hover:bg-[#EAF2FC]/60 transition-colors">
                    <td className="py-4 px-5 font-bold text-[#0B4DA2]">{op.name}</td>
                    <td className="py-4 px-5 font-mono text-sm text-[#1256B5]">{op.licenseNumber}</td>
                    <td className="py-4 px-5 text-slate-700">{op.category[lang]}</td>
                    <td className="py-4 px-5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                          op.status === 'Active' ? 'text-[#00A35A]' : 'text-[#8A6304]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        {op.status === 'Active'
                          ? lang === 'sw'
                            ? 'Hai'
                            : 'Active'
                          : lang === 'sw'
                          ? 'Inasasishwa'
                          : 'In Renewal'}
                      </span>
                    </td>
                    <td className="py-4 px-5 font-mono tabular-nums text-right text-slate-700">
                      {op.expiryYear}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
