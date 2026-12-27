import { jsPDF } from 'jspdf';
import { Language, UI_COPY } from '../data/tcraData';
import { PublicationDoc } from '../data/pagesData';

interface TableRow {
  col1: string;
  col2: string;
  col3: string;
  col4: string;
}

export interface SampleDocContent {
  categoryTag: string;
  purposeTitle: string;
  purposeBody: string;
  toc: { item: string; page: string }[];
  objectives: string[];
  tableTitle: string;
  tableHeaders: [string, string, string, string];
  tableRows: TableRow[];
  approvalNote: string;
}

export function getSampleContent(doc: PublicationDoc, lang: Language): SampleDocContent {
  if (doc.category === 'plans' && doc.subGroup === 'numbering') {
    const isPostcode = doc.id.includes('postcode');
    return {
      categoryTag:
        lang === 'sw'
          ? 'MPANGO WA TAIFA - NAMBA NA ANWANI'
          : 'NATIONAL PLAN - NUMBERING & POSTCODES',
      purposeTitle: isPostcode
        ? lang === 'sw'
          ? 'Madhumuni ya Mpango wa Postikodi'
          : 'Purpose of the Postcode Plan'
        : lang === 'sw'
        ? 'Madhumuni ya Mpango wa Namba za Kitaifa'
        : 'Purpose of the National Numbering Plan',
      purposeBody: isPostcode
        ? lang === 'sw'
          ? 'Mpango huu unaweka mfumo sanifu wa tarakimu tano za postikodi kwa kila mkoa, wilaya na kata nchini Tanzania ili kurahisisha utoaji wa huduma za posta, uokoaji wa dharura, ukusanyaji wa takwimu na biashara mtandaoni.'
          : 'This plan defines Tanzania standardized five-digit postcode structure for regions, districts, and wards to streamline postal delivery, emergency response, civic planning, and e-commerce.'
        : lang === 'sw'
        ? 'Mpango huu unasimamia ugawaji wa rasilimali ya namba za simu za mkononi, simu za mezani, namba fupi za bure (0800), namba za dharura (112/15040) na misimbo ya ishara za mtandao kwa uwazi na usawa.'
        : 'This plan governs transparent and equitable allocation of mobile and fixed numbering prefixes, toll-free numbers (0800), emergency shortcodes (112/15040), and signaling point codes.',
      toc: [
        {
          item:
            lang === 'sw'
              ? '1. Utangulizi na Misingi ya Kisheria (EPOCA)'
              : '1. Introduction & Legal Mandate (EPOCA)',
          page: '2',
        },
        {
          item:
            lang === 'sw'
              ? '2. Muundo wa Ugawaji na Viwango'
              : '2. Allocation Architecture & Standards',
          page: '2',
        },
        {
          item: isPostcode
            ? lang === 'sw'
              ? '3. Jedwali la Mfano la Postikodi'
              : '3. Sample Postcode Directory Table'
            : lang === 'sw'
            ? '3. Jedwali la Mfano la Viambishi vya Namba'
            : '3. Sample Numbering Prefix Table',
          page: '3',
        },
        {
          item:
            lang === 'sw'
              ? '4. Uzingatiaji na Usimamizi wa Mamlaka'
              : '4. Compliance & Regulatory Oversight',
          page: '3',
        },
      ],
      objectives: isPostcode
        ? lang === 'sw'
          ? [
              'Kila kata katika Jamhuri ya Muungano wa Tanzania inapewa msimbo wa kipekee wa tarakimu 5.',
              'Kuunganisha mfumo wa Anwani za Makazi (NAPA) na huduma za kidijitali na benki.',
              'Kupunguza muda wa utoaji wa vifurushi na majibu ya dharura mijini na vijijini.',
            ]
          : [
              'Assign a unique five-digit code to every ward across the United Republic of Tanzania.',
              'Integrate NAPA physical addressing seamlessly with banking and e-government portals.',
              'Reduce parcel delivery times and improve emergency service accuracy nationwide.',
            ]
        : lang === 'sw'
        ? [
            'Kuhakikisha upatikanaji endelevu wa namba za simu kwa waendeshaji wote walioidhinishwa.',
            'Kulinda namba fupi za bure na za dharura dhidi ya matumizi mabaya au ulaghai.',
            'Kuwezesha uhamaji wa namba (Number Portability) kwa manufaa ya mlaji.',
          ]
        : [
            'Ensure sustainable numbering capacity for all licensed network operators.',
            'Protect toll-free and emergency shortcodes from misuse or telecom fraud.',
            'Support fair interconnection and consumer-focused number administration.',
          ],
      tableTitle: isPostcode
        ? lang === 'sw'
          ? 'Jedwali la Mfano: Mgawanyo wa Postikodi za Kanda'
          : 'Sample Table: Regional Postcode Allocation'
        : lang === 'sw'
        ? 'Jedwali la Mfano: Viambishi vya Namba na Namba Fupi'
        : 'Sample Table: Prefixes & Shortcode Allocation',
      tableHeaders: isPostcode
        ? [
            lang === 'sw' ? 'Mkoa / Jiji' : 'Region / City',
            lang === 'sw' ? 'Kanda ya Kwanza' : 'Prefix Zone',
            lang === 'sw' ? 'Mfano wa Postikodi' : 'Sample Code',
            lang === 'sw' ? 'Hali' : 'Status',
          ]
        : [
            lang === 'sw' ? 'Aina ya Namba' : 'Number Type',
            lang === 'sw' ? 'Kiambishi / Namba' : 'Prefix / Code',
            lang === 'sw' ? 'Matumizi Makuu' : 'Primary Use',
            lang === 'sw' ? 'Hali' : 'Status',
          ],
      tableRows: isPostcode
        ? [
            { col1: 'Dar es Salaam (Ubungo)', col2: '14xxx', col3: '14414 (Mawasiliano Towers)', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: 'Dar es Salaam (Ilala)', col2: '11xxx', col3: '11101 (Kivukoni)', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: 'Dodoma (Kati)', col2: '41xxx', col3: '41101 (Makao Makuu)', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: 'Arusha (Kaskazini)', col2: '23xxx', col3: '23101 (Sekei)', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: 'Mwanza (Ziwa)', col2: '33xxx', col3: '33101 (Nyamagana)', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: 'Zanzibar (Mjini)', col2: '71xxx', col3: '71101 (Miembeni)', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
          ]
        : [
            { col1: lang === 'sw' ? 'Simu za Mkononi' : 'Mobile Networks', col2: '07xx / 06xx', col3: lang === 'sw' ? 'Watoa huduma wakuu' : 'National MNOs', col4: lang === 'sw' ? 'Imegawiwa' : 'Allocated' },
            { col1: lang === 'sw' ? 'Simu za Bure' : 'Toll-Free', col2: '0800 008272', col3: lang === 'sw' ? 'Dawati la Huduma TCRA' : 'TCRA Help Desk', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: lang === 'sw' ? 'Ripoti Ulaghai' : 'Fraud Reporting', col2: '15040', col3: lang === 'sw' ? 'Ripoti SMS za kitapeli' : 'Report Scam SMS', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: lang === 'sw' ? 'Uhakiki IMEI' : 'IMEI Check', col2: '*150*00#', col3: lang === 'sw' ? 'Uhalali wa vifaa vya simu' : 'Device Verification', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
            { col1: lang === 'sw' ? 'Dharura ya Taifa' : 'Emergency', col2: '112 / 114', col3: lang === 'sw' ? 'Polisi na Zimamoto' : 'Police & Fire Services', col4: lang === 'sw' ? 'Imelindwa' : 'Reserved' },
          ],
      approvalNote:
        lang === 'sw'
          ? 'Nyaraka hii ni nakala ya mfano ya maonyesho. Kwa toleo rasmi la kisheria, pakua kupitia tovuti ya www.tcra.go.tz.'
          : 'This is a sample preview document. Download the official statutory edition via www.tcra.go.tz.',
    };
  }

  if (doc.category === 'plans' && doc.subGroup === 'emergency') {
    return {
      categoryTag:
        lang === 'sw'
          ? 'MPANGO WA TAIFA - MAWASILIANO YA DHARURA'
          : 'NATIONAL PLAN - EMERGENCY TELECOMS',
      purposeTitle: lang === 'sw' ? 'Madhumuni ya NETP' : 'Purpose of NETP',
      purposeBody:
        lang === 'sw'
          ? 'Mpango wa Taifa wa Mawasiliano ya Dharura (NETP) unaweka mfumo wa ushirikiano kati ya serikali, vyombo vya uokoaji na watoa huduma za mawasiliano kuhakikisha mitandao inadumu au kurejeshwa haraka wakati wa majanga.'
          : 'The National Emergency Telecommunication Plan (NETP) establishes coordinated protocols between government agencies, first responders, and telecom operators to keep networks resilient during disasters.',
      toc: [
        { item: lang === 'sw' ? '1. Muundo wa Uratibu wa Dharura' : '1. Emergency Coordination Framework', page: '2' },
        { item: lang === 'sw' ? '2. Hatua za Kabla, Wakati na Baada ya Janga' : '2. Preparedness, Response & Recovery Phases', page: '2' },
        { item: lang === 'sw' ? '3. Majukumu ya Taasisi na Waendeshaji' : '3. Agency & Operator Responsibilities', page: '3' },
      ],
      objectives:
        lang === 'sw'
          ? [
              'Kuwezesha tahadhari za haraka kwa umma kupitia SMS na matangazo ya dharura.',
              'Kutenga masafa maalum ya uokoaji na vifaa vya satelaiti wakati wa mafuriko au majanga.',
              'Kulinda vituo vikuu vya data na minara muhimu ya mawasiliano.',
            ]
          : [
              'Enable rapid public early warnings through broadcast and SMS alerts.',
              'Reserve emergency radio frequencies and satellite backhaul during disasters.',
              'Harden critical data centers and core telecommunications nodes.',
            ],
      tableTitle: lang === 'sw' ? 'Jedwali la Mfano: Hatua za Utekelezaji wa NETP' : 'Sample Table: NETP Response Matrix',
      tableHeaders: [
        lang === 'sw' ? 'Awamu' : 'Phase',
        lang === 'sw' ? 'Mratibu Mkuu' : 'Lead Agency',
        lang === 'sw' ? 'Hatua Muhimu' : 'Key Action',
        lang === 'sw' ? 'Kipaumbele' : 'Priority',
      ],
      tableRows: [
        { col1: lang === 'sw' ? 'Maandalizi' : 'Preparedness', col2: 'TCRA & DMD', col3: lang === 'sw' ? 'Mazoezi ya dharura na ukaguzi' : 'Drills & resilience audits', col4: lang === 'sw' ? 'Juu' : 'High' },
        { col1: lang === 'sw' ? 'Tahadhari' : 'Early Warning', col2: 'TMA & TCRA', col3: lang === 'sw' ? 'Ujumbe wa dharura kwa umma' : 'Cell broadcast & SMS alerts', col4: lang === 'sw' ? 'Dharura' : 'Critical' },
        { col1: lang === 'sw' ? 'Mwitikio' : 'Response', col2: 'TZ-CERT & MNOs', col3: lang === 'sw' ? 'Ugawaji wa minara tembezi' : 'Deploy mobile COW units', col4: lang === 'sw' ? 'Dharura' : 'Critical' },
        { col1: lang === 'sw' ? 'Urejeshaji' : 'Recovery', col2: 'Wizara & MNOs', col3: lang === 'sw' ? 'Tathmini na ujenzi wa faiba' : 'Fiber restoration & review', col4: lang === 'sw' ? 'Juu' : 'High' },
      ],
      approvalNote:
        lang === 'sw'
          ? 'Nyaraka hii ni nakala ya mfano ya maonyesho. Kwa toleo rasmi la kisheria, pakua kupitia tovuti ya www.tcra.go.tz.'
          : 'This is a sample preview document. Download the official statutory edition via www.tcra.go.tz.',
    };
  }

  const isSpectrum = doc.category === 'plans';
  return {
    categoryTag: isSpectrum
      ? lang === 'sw'
        ? 'MPANGO WA SEKTA - MASAFA NA BENDI'
        : 'SECTOR PLAN - SPECTRUM & BANDS'
      : lang === 'sw'
      ? 'CHAPISHO RASMI LA TCRA'
      : 'OFFICIAL TCRA PUBLICATION',
    purposeTitle: lang === 'sw' ? 'Muhtasari Mtendaji' : 'Executive Summary',
    purposeBody: doc.summary[lang],
    toc: [
      { item: lang === 'sw' ? '1. Utangulizi na Wigo wa Waraka' : '1. Introduction & Document Scope', page: '2' },
      { item: lang === 'sw' ? '2. Misingi ya Kisheria (TCRA Act & EPOCA)' : '2. Legal Framework (TCRA Act & EPOCA)', page: '2' },
      {
        item: isSpectrum
          ? lang === 'sw'
            ? '3. Jedwali la Mfano la Ugawaji wa Bendi za Masafa'
            : '3. Sample Radio Frequency Allocation Table'
          : lang === 'sw'
          ? '3. Jedwali la Mfano la Viashiria Muhimu'
          : '3. Sample Key Indicators Table',
        page: '3',
      },
      { item: lang === 'sw' ? '4. Masharti ya Uzingatiaji na Mawasiliano' : '4. Compliance Notes & Contacts', page: '3' },
    ],
    objectives: isSpectrum
      ? lang === 'sw'
        ? [
            'Kuhakikisha matumizi bora, ya haki na yenye ufanisi ya rasilimali ya masafa ya redio.',
            'Kuzuia mwingiliano wa mawimbi kati ya huduma za simu, utangazaji, anga na baharini.',
            'Kuwianisha bendi za Tanzania na viwango vya Shirika la Mawasiliano Duniani (ITU Region 1).',
          ]
        : [
            'Promote efficient, equitable, and interference-free utilization of national radio spectrum.',
            'Protect aviation, maritime, satellite, and broadcast safety services from harmful interference.',
            'Harmonize Tanzanian band plans with ITU Region 1 and African Telecommunications Union (ATU) allocations.',
          ]
      : lang === 'sw'
      ? [
          'Kutoa taarifa sahihi na za uwazi kwa wadau, wawekezaji na wananchi wa Tanzania.',
          'Kuimarisha viwango vya ubora wa huduma na usalama wa mtandao nchini.',
          'Kuchochea ukuaji wa uchumi wa kidijitali chini ya Dira ya Maendeleo ya Taifa.',
        ]
      : [
          'Provide accurate, transparent regulatory intelligence for stakeholders and citizens.',
          'Strengthen service quality standards and national cybersecurity resilience.',
          'Support inclusive digital economy growth across Tanzania.',
        ],
    tableTitle: isSpectrum
      ? lang === 'sw'
        ? 'Jedwali la Mfano: Mgawanyo wa Bendi za Masafa (MHz / GHz)'
        : 'Sample Table: Frequency Band Allocations (MHz / GHz)'
      : lang === 'sw'
      ? 'Jedwali la Mfano: Muhtasari wa Viashiria vya Sekta'
      : 'Sample Table: Key Sector Indicators Summary',
    tableHeaders: isSpectrum
      ? [
          lang === 'sw' ? 'Bendi ya Masafa' : 'Frequency Band',
          lang === 'sw' ? 'Huduma Kuu' : 'Primary Service',
          lang === 'sw' ? 'Matumizi Mahususi' : 'Specific Use',
          lang === 'sw' ? 'Hali' : 'Status',
        ]
      : [
          lang === 'sw' ? 'Kiashiria' : 'Indicator',
          lang === 'sw' ? 'Q3 2025' : 'Q3 2025',
          lang === 'sw' ? 'Q3 2026' : 'Q3 2026',
          lang === 'sw' ? 'Mabadiliko' : 'Change',
        ],
    tableRows: isSpectrum
      ? [
          { col1: '694 - 790 MHz', col2: 'Mobile / IMT', col3: '4G / 5G Vijijini', col4: lang === 'sw' ? 'Imegawiwa' : 'Allocated' },
          { col1: '2400 - 2483.5 MHz', col2: 'WLAN / ISM', col3: 'Wi-Fi & IoT (Bila leseni)', col4: lang === 'sw' ? 'Wazi' : 'License-Exempt' },
          { col1: '3600 - 3800 MHz', col2: 'IMT-2020 (5G)', col3: 'Intaneti ya kasi mijini', col4: lang === 'sw' ? 'Mnada 2026' : 'Auctioned' },
          { col1: '5725 - 5875 MHz', col2: 'Fixed Wireless', col3: 'Viungo vya data (FWS)', col4: lang === 'sw' ? 'Inatumika' : 'Active' },
          { col1: '108 - 137 MHz', col2: 'Aeronautical', col3: 'Mawasiliano ya Ndege', col4: lang === 'sw' ? 'Imelindwa' : 'Protected' },
          { col1: '156 - 162 MHz', col2: 'Maritime VHF', col3: 'Usalama Baharini', col4: lang === 'sw' ? 'Imelindwa' : 'Protected' },
        ]
      : [
          { col1: lang === 'sw' ? 'Laini za Simu' : 'Telecom Subscriptions', col2: '106.9M', col3: '123.2M', col4: '+15.2%' },
          { col1: lang === 'sw' ? 'Watumiaji wa Intaneti' : 'Internet Users', col2: '56.8M', col3: '64.7M', col4: '+13.9%' },
          { col1: lang === 'sw' ? 'Intaneti Isiyohamishika' : 'Fixed Broadband', col2: '346,296', col3: '725,270', col4: '+109%' },
          { col1: lang === 'sw' ? 'Akaunti za Pesa Mtandaoni' : 'Mobile Money Accounts', col2: '59.8M', col3: '68.4M', col4: '+14.4%' },
        ],
    approvalNote:
      lang === 'sw'
        ? 'Nyaraka hii ni nakala ya mfano ya maonyesho. Kwa toleo rasmi la kisheria, pakua kupitia tovuti ya www.tcra.go.tz.'
        : 'This is a sample preview document. Download the official statutory edition via www.tcra.go.tz.',
  };
}

/** Normalize smart dashes/quotes to safe Latin-1 characters for built-in PDF Helvetica font. */
function cleanPdfText(input: string): string {
  return input
    .replace(/[—–]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/·/g, '|');
}

function drawTanzaniaRibbon(pdf: jsPDF, y: number, pageWidth: number) {
  pdf.setFillColor(30, 181, 58); // Green
  pdf.rect(0, y, pageWidth * 0.28, 3, 'F');
  pdf.setFillColor(255, 209, 26); // Gold
  pdf.rect(pageWidth * 0.28, y, pageWidth * 0.06, 3, 'F');
  pdf.setFillColor(15, 23, 42); // Black
  pdf.rect(pageWidth * 0.34, y, pageWidth * 0.32, 3, 'F');
  pdf.setFillColor(255, 209, 26); // Gold
  pdf.rect(pageWidth * 0.66, y, pageWidth * 0.06, 3, 'F');
  pdf.setFillColor(0, 163, 221); // Sky Blue
  pdf.rect(pageWidth * 0.72, y, pageWidth * 0.28, 3, 'F');
}

function drawRunningHeader(pdf: jsPDF, title: string, refCode: string, w: number) {
  pdf.setFillColor(244, 247, 252);
  pdf.rect(0, 0, w, 16, 'F');
  pdf.setDrawColor(203, 213, 225);
  pdf.setLineWidth(0.3);
  pdf.line(0, 16, w, 16);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  pdf.setTextColor(11, 77, 162);
  const shortTitle = title.length > 68 ? `${title.slice(0, 65)}...` : title;
  pdf.text(cleanPdfText(shortTitle), 16, 10.2);

  pdf.setFont('courier', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(71, 85, 105);
  pdf.text(cleanPdfText(refCode), w - 16, 10.2, { align: 'right' });
}

function drawRunningFooter(
  pdf: jsPDF,
  pageNum: number,
  total: number,
  lang: Language,
  w: number,
  h: number
) {
  pdf.setFillColor(244, 247, 252);
  pdf.rect(0, h - 14, w, 14, 'F');
  pdf.setDrawColor(203, 213, 225);
  pdf.setLineWidth(0.3);
  pdf.line(0, h - 14, w, h - 14);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text(cleanPdfText(`(c) 2026 ${UI_COPY.authorityName[lang]}`), 16, h - 5.5);

  pdf.setFont('courier', 'bold');
  pdf.setTextColor(11, 77, 162);
  const pageLabel =
    lang === 'sw' ? `Ukurasa ${pageNum} kati ya ${total}` : `Page ${pageNum} of ${total}`;
  pdf.text(pageLabel, w - 16, h - 5.5, { align: 'right' });
}

function createJsPdfDocument(doc: PublicationDoc, lang: Language): jsPDF {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const w = pdf.internal.pageSize.getWidth(); // 210
  const h = pdf.internal.pageSize.getHeight(); // 297
  const content = getSampleContent(doc, lang);

  pdf.setProperties({
    title: doc.title[lang],
    subject: doc.refCode,
    author: UI_COPY.authorityName[lang],
  });

  // =========================================================================
  // PAGE 1: OFFICIAL TCRA COVER PAGE
  // =========================================================================
  drawTanzaniaRibbon(pdf, 0, w);

  // Sample watermark badge
  pdf.setDrawColor(11, 77, 162);
  pdf.setLineWidth(0.4);
  pdf.roundedRect(w - 56, 14, 40, 8, 1.5, 1.5, 'S');
  pdf.setFont('courier', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(11, 77, 162);
  pdf.text(lang === 'sw' ? 'NAKALA YA MFANO' : 'SAMPLE PREVIEW', w - 36, 19.3, {
    align: 'center',
  });

  // Stylized TCRA Emblem Seal
  pdf.setFillColor(11, 77, 162);
  pdf.circle(w / 2, 68, 16, 'F');
  pdf.setDrawColor(255, 209, 26);
  pdf.setLineWidth(1.4);
  pdf.circle(w / 2, 68, 14, 'S');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  pdf.setTextColor(255, 255, 255);
  pdf.text('TCRA', w / 2, 67, { align: 'center' });
  pdf.setFontSize(5.5);
  pdf.setTextColor(255, 209, 26);
  pdf.text('TANZANIA', w / 2, 72.5, { align: 'center' });

  // Authority Name
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(15);
  pdf.setTextColor(11, 77, 162);
  pdf.text(cleanPdfText(UI_COPY.authorityName[lang]), w / 2, 98, { align: 'center' });

  // Gold accent bar
  pdf.setFillColor(255, 209, 26);
  pdf.rect(w / 2 - 22, 103, 44, 1.8, 'F');

  // Category Pill Box
  const tagText = cleanPdfText(content.categoryTag);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  const tagWidth = Math.min(w - 40, pdf.getTextWidth(tagText) + 18);
  pdf.setFillColor(234, 242, 252);
  pdf.roundedRect(w / 2 - tagWidth / 2, 128, tagWidth, 9.5, 2, 2, 'F');
  pdf.setTextColor(11, 77, 162);
  pdf.text(tagText, w / 2, 134.2, { align: 'center' });

  // Main Document Title
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(22);
  pdf.setTextColor(11, 62, 135);
  const titleLines = pdf.splitTextToSize(cleanPdfText(doc.title[lang]), w - 42);
  pdf.text(titleLines, w / 2, 152, { align: 'center' });

  const afterTitleY = 152 + titleLines.length * 9.8 + 6;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  pdf.setTextColor(71, 85, 105);
  const summaryLines = pdf.splitTextToSize(cleanPdfText(doc.summary[lang]), w - 46);
  pdf.text(summaryLines, w / 2, afterTitleY, { align: 'center' });

  // Metadata Box above Footer
  const metaY = h - 54;
  pdf.setDrawColor(11, 77, 162);
  pdf.setLineWidth(0.5);
  pdf.line(20, metaY, w - 20, metaY);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor(100, 116, 139);
  pdf.text(lang === 'sw' ? 'NAMBA YA KUMBUKUMBU' : 'REFERENCE CODE', 20, metaY + 8);
  pdf.text(lang === 'sw' ? 'TAREHE YA CHAPISHO' : 'PUBLISHED DATE', w / 2, metaY + 8, {
    align: 'center',
  });
  pdf.text(lang === 'sw' ? 'KIWANGO CHA UBORA' : 'QUALITY STANDARD', w - 20, metaY + 8, {
    align: 'right',
  });

  pdf.setFont('courier', 'bold');
  pdf.setFontSize(10.5);
  pdf.setTextColor(11, 77, 162);
  pdf.text(cleanPdfText(doc.refCode), 20, metaY + 15);
  pdf.text(cleanPdfText(doc.date), w / 2, metaY + 15, { align: 'center' });
  pdf.setTextColor(0, 135, 74);
  pdf.text('ISO 9001:2015', w - 20, metaY + 15, { align: 'right' });

  // Solid Royal Blue Cover Footer Bar
  pdf.setFillColor(11, 77, 162);
  pdf.rect(0, h - 24, w, 24, 'F');
  pdf.setFillColor(255, 209, 26);
  pdf.rect(0, h - 24, w, 1.5, 'F');

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.setTextColor(255, 255, 255);
  pdf.text(
    'Mawasiliano Towers, 20 Barabara ya Sam Nujoma, S.L.P. 474, 14414 Dar es Salaam',
    w / 2,
    h - 13,
    { align: 'center' }
  );
  pdf.setFont('courier', 'bold');
  pdf.setTextColor(255, 209, 26);
  pdf.text('0800 008272  |  dawatilahuduma@tcra.go.tz  |  www.tcra.go.tz', w / 2, h - 7, {
    align: 'center',
  });

  // =========================================================================
  // PAGE 2: TABLE OF CONTENTS & EXECUTIVE SUMMARY
  // =========================================================================
  pdf.addPage();
  drawRunningHeader(pdf, doc.title[lang], doc.refCode, w);

  let y = 32;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(15);
  pdf.setTextColor(11, 77, 162);
  pdf.text(lang === 'sw' ? 'Yaliyomo' : 'Table of Contents', 18, y);
  y += 3;
  pdf.setFillColor(255, 209, 26);
  pdf.rect(18, y, w - 36, 1.2, 'F');
  y += 9;

  content.toc.forEach((row) => {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.setTextColor(30, 41, 59);
    pdf.text(cleanPdfText(row.item), 18, y);

    pdf.setFont('courier', 'bold');
    pdf.setTextColor(11, 77, 162);
    const pText = lang === 'sw' ? `Uk. ${row.page}` : `p. ${row.page}`;
    pdf.text(pText, w - 18, y, { align: 'right' });

    y += 3;
    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.25);
    pdf.line(18, y, w - 18, y);
    y += 7;
  });

  y += 8;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(11, 77, 162);
  pdf.text(cleanPdfText(`1. ${content.purposeTitle}`), 18, y);
  y += 8;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10.8);
  pdf.setTextColor(51, 65, 85);
  const purposeLines = pdf.splitTextToSize(cleanPdfText(content.purposeBody), w - 36);
  pdf.text(purposeLines, 18, y, { lineHeightFactor: 1.55 });
  y += purposeLines.length * 6.4 + 10;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(11, 77, 162);
  pdf.text(
    lang === 'sw' ? '2. Malengo na Misingi ya Kisheria' : '2. Objectives & Legal Mandate',
    18,
    y
  );
  y += 8;

  const legalIntro =
    lang === 'sw'
      ? 'Waraka huu umeandaliwa kwa mujibu wa Sheria ya Mamlaka ya Mawasiliano Tanzania (Na. 12 ya 2003) na Sheria ya Mawasiliano ya Kielektroniki na Posta (EPOCA, Na. 3 ya 2010) kwa lengo la kutimiza yafuatayo:'
      : 'This document is issued under the Tanzania Communications Regulatory Authority Act (No. 12 of 2003) and the Electronic and Postal Communications Act (EPOCA, No. 3 of 2010) to achieve the following objectives:';
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10.5);
  pdf.setTextColor(51, 65, 85);
  const legalLines = pdf.splitTextToSize(cleanPdfText(legalIntro), w - 36);
  pdf.text(legalLines, 18, y, { lineHeightFactor: 1.5 });
  y += legalLines.length * 6.2 + 6;

  content.objectives.forEach((obj) => {
    pdf.setFillColor(11, 77, 162);
    pdf.circle(22, y - 1.3, 1.1, 'F');
    const objLines = pdf.splitTextToSize(cleanPdfText(obj), w - 46);
    pdf.text(objLines, 27, y, { lineHeightFactor: 1.5 });
    y += objLines.length * 6 + 3.5;
  });

  drawRunningFooter(pdf, 2, 3, lang, w, h);

  // =========================================================================
  // PAGE 3: SAMPLE REGULATORY TABLE & APPROVAL
  // =========================================================================
  pdf.addPage();
  drawRunningHeader(pdf, doc.title[lang], doc.refCode, w);

  y = 32;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(11, 77, 162);
  pdf.text(cleanPdfText(`3. ${content.tableTitle}`), 18, y);
  y += 9;

  // Table Geometry
  const tableX = 18;
  const tableW = w - 36; // 174mm
  const colWidths = [46, 40, 58, 30];
  const rowH = 11;

  // Header Row
  pdf.setFillColor(11, 77, 162);
  pdf.rect(tableX, y, tableW, rowH, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(255, 255, 255);
  let cx = tableX;
  content.tableHeaders.forEach((head, idx) => {
    pdf.text(cleanPdfText(head), cx + 3, y + 7);
    cx += colWidths[idx];
  });
  y += rowH;

  // Body Rows
  content.tableRows.forEach((row, rIdx) => {
    if (rIdx % 2 === 1) {
      pdf.setFillColor(244, 247, 252);
      pdf.rect(tableX, y, tableW, rowH, 'F');
    } else {
      pdf.setFillColor(255, 255, 255);
      pdf.rect(tableX, y, tableW, rowH, 'F');
    }
    pdf.setDrawColor(203, 213, 225);
    pdf.setLineWidth(0.25);
    pdf.rect(tableX, y, tableW, rowH, 'S');

    let rx = tableX;
    pdf.setFont('courier', 'bold');
    pdf.setFontSize(8.5);
    pdf.setTextColor(11, 77, 162);
    pdf.text(cleanPdfText(row.col1), rx + 3, y + 7);
    rx += colWidths[0];

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.5);
    pdf.setTextColor(30, 41, 59);
    pdf.text(cleanPdfText(row.col2), rx + 3, y + 7);
    rx += colWidths[1];

    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(71, 85, 105);
    pdf.text(cleanPdfText(row.col3), rx + 3, y + 7);
    rx += colWidths[2];

    // Status pill text
    pdf.setFillColor(220, 245, 232);
    pdf.roundedRect(rx + 2.5, y + 2.6, colWidths[3] - 5, 5.8, 1.2, 1.2, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(0, 135, 74);
    pdf.text(cleanPdfText(row.col4), rx + colWidths[3] / 2, y + 6.7, { align: 'center' });

    y += rowH;
  });

  // Compliance Notice Box
  y += 14;
  pdf.setFillColor(234, 242, 252);
  pdf.rect(18, y, w - 36, 24, 'F');
  pdf.setFillColor(11, 77, 162);
  pdf.rect(18, y, 2.2, 24, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(11, 77, 162);
  pdf.text(
    lang === 'sw' ? '4. Taarifa Muhimu na Uzingatiaji' : '4. Compliance Notice',
    24,
    y + 8
  );
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(30, 41, 59);
  const noteLines = pdf.splitTextToSize(cleanPdfText(content.approvalNote), w - 48);
  pdf.text(noteLines, 24, y + 14.5, { lineHeightFactor: 1.4 });

  // Signature Block
  y += 42;
  pdf.setDrawColor(203, 213, 225);
  pdf.setLineWidth(0.35);
  pdf.line(18, y, w - 18, y);
  y += 10;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text(lang === 'sw' ? 'IMETOLEWA NA' : 'ISSUED BY', 18, y);
  y += 6;
  pdf.setFontSize(12);
  pdf.setTextColor(11, 77, 162);
  pdf.text(lang === 'sw' ? 'Mkurugenzi Mkuu' : 'Director General', 18, y);
  y += 5.5;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.setTextColor(71, 85, 105);
  pdf.text(cleanPdfText(UI_COPY.authorityName[lang]), 18, y);

  drawRunningFooter(pdf, 3, 3, lang, w, h);

  return pdf;
}

export function buildTcraSamplePdf(
  doc: PublicationDoc,
  lang: Language
): { bytes: Uint8Array; blobUrl: string; filename: string; revoke: () => void } {
  const pdf = createJsPdfDocument(doc, lang);
  const arrayBuffer = pdf.output('arraybuffer');
  const bytes = new Uint8Array(arrayBuffer);
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);
  const filename = `${doc.refCode.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;
  return {
    bytes,
    blobUrl,
    filename,
    revoke: () => URL.revokeObjectURL(blobUrl),
  };
}

export function downloadTcraSamplePdf(doc: PublicationDoc, lang: Language): string {
  const pdf = createJsPdfDocument(doc, lang);
  const filename = `${doc.refCode.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;
  pdf.save(filename);
  return filename;
}
