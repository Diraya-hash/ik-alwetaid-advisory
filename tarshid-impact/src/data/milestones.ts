import type { Milestone } from './types';

export const MILESTONES: Milestone[] = [
  {
    id: 'm-2017-establishment', date: '2017-10-18', category: 'establishment',
    title: { en: 'PIF establishes the national “Super ESCO”', ar: 'صندوق الاستثمارات العامة يؤسس «سوبر إسكو» الوطنية' },
    description: {
      en: 'The Public Investment Fund announces a new energy services company — today TARSHID — with SAR 1.9 billion capitalisation. A royal decree requires government entities to contract it on an exclusive basis to retrofit government and public buildings, which represent over 70% of projects in the sector.',
      ar: 'أعلن صندوق الاستثمارات العامة تأسيس شركة خدمات طاقة جديدة — ترشيد اليوم — برأس مال 1.9 مليار ريال، وصدر أمر ملكي يلزم الجهات الحكومية بالتعاقد معها حصريًا لإعادة تأهيل المباني الحكومية والعامة التي تمثل أكثر من 70% من مشاريع القطاع.',
    },
    sourceIds: ['an-2017-super-esco', 'aawsat-2017-super-esco', 'pif-super-esco'],
  },
  {
    id: 'm-2019-streetlights-phase2', date: '2019-01-09', category: 'program',
    title: { en: 'Streetlight programme expands to the Eastern Province and Sakakah', ar: 'برنامج إنارة الشوارع يمتد إلى المنطقة الشرقية وسكاكا' },
    description: {
      en: 'Phase two of the streetlight renovation programme begins: about 216,700 LED lamps for Dammam, Khobar, Dhahran, Al Ahsa and Sakakah, after a programme that debuted in Riyadh.',
      ar: 'انطلاق المرحلة الثانية من برنامج تجديد إنارة الشوارع: نحو 216,700 مصباح LED للدمام والخبر والظهران والأحساء وسكاكا، بعد انطلاق البرنامج في الرياض.',
    },
    projectId: 'streetlights-phase2-2019', sourceIds: ['aawsat-2019-streetlamps'],
  },
  {
    id: 'm-2019-ipa-delivered', date: '2019-11-26', category: 'project',
    title: { en: 'First delivered building retrofits: IPA headquarters', ar: 'أوائل المباني المُسلّمة: مقر معهد الإدارة العامة' },
    description: {
      en: 'TARSHID completes the five-building IPA headquarters in Riyadh — among the first buildings it delivered — reporting a 39.3% reduction in annual electricity consumption.',
      ar: 'استكملت ترشيد تأهيل المقر الرئيسي لمعهد الإدارة العامة بالرياض (خمسة مبانٍ) — من أوائل المباني التي سلّمتها — بخفض بلغ 39.3% من الاستهلاك السنوي.',
    },
    projectId: 'ipa-hq-retrofit', sourceIds: ['spa-2003209'],
  },
  {
    id: 'm-2019-engie', date: '2019-12', category: 'partnership',
    title: { en: 'ENGIE contracted for King Saud University Medical City', ar: 'التعاقد مع إنجي لمشروع المدينة الطبية بجامعة الملك سعود' },
    description: {
      en: 'TARSHID awards ENGIE the contract for the King Saud University Medical City energy-efficiency project.',
      ar: 'ترشيد ترسي على شركة إنجي عقد مشروع كفاءة الطاقة في المدينة الطبية بجامعة الملك سعود.',
    },
    projectId: 'ksu-medical-city', sourceIds: ['spa-2213009'],
  },
  {
    id: 'm-2020-ksu-delivered', date: '2020-12', category: 'project',
    title: { en: 'KSU Medical City handed over', ar: 'تسليم مشروع المدينة الطبية بجامعة الملك سعود' },
    description: {
      en: 'Eight hospital buildings (>322,000 m²) delivered with 11 measures — more than 31% savings, about 43 GWh a year for ten years.',
      ar: 'تسليم ثمانية مبانٍ (أكثر من 322 ألف م²) بـ11 إجراءً — وفر يفوق 31% أي نحو 43 جيجاواط ساعة سنويًا لمدة عشرة أعوام.',
    },
    projectId: 'ksu-medical-city', sourceIds: ['spa-2213009'],
  },
  {
    id: 'm-2021-riyadh-lamps', date: '2021-04-16', category: 'program',
    title: { en: '74,000 LED streetlamps for Riyadh-region municipalities', ar: '74,000 مصباح LED لبلديات منطقة الرياض' },
    description: {
      en: 'Agreements with 8 municipalities to replace sodium lamps with LED, cutting power use by more than 70%; 12 earlier agreements already completed in the region.',
      ar: 'اتفاقيات مع 8 بلديات لاستبدال مصابيح الصوديوم بمصابيح LED بخفض يتجاوز 70%، بعد إنجاز 12 اتفاقية سابقة في المنطقة.',
    },
    projectId: 'streetlights-riyadh-2021', sourceIds: ['an-2021-riyadh-74000'],
  },
  {
    id: 'm-2022-motls', date: '2022-06-13', category: 'program',
    title: { en: 'National roads LED lighting: phase one complete', ar: 'إنارة الطرق بتقنية LED: اكتمال المرحلة الأولى' },
    description: {
      en: 'With the Ministry of Transport and Logistic Services, phase one is completed in the Eastern Province, Madinah, Najran, Qassim and Jeddah.',
      ar: 'بالتعاون مع وزارة النقل والخدمات اللوجستية، اكتملت المرحلة الأولى في المنطقة الشرقية والمدينة المنورة ونجران والقصيم وجدة.',
    },
    projectId: 'streetlights-motls-roads', sourceIds: ['an-2022-motls-led'],
  },
  {
    id: 'm-2023-najran', date: '2023-03-26', category: 'project',
    title: { en: 'Najran University: 34 buildings, 694,000 m²', ar: 'جامعة نجران: 34 مبنى بمساحة 694 ألف م²' },
    description: { en: 'Launch of a university-wide retrofit targeting about 23% lower consumption.', ar: 'إطلاق مشروع تأهيل شامل للجامعة يستهدف خفض الاستهلاك بنحو 23%.' },
    projectId: 'najran-university', sourceIds: ['spa-w1879428'],
  },
  {
    id: 'm-2023-mod', date: '2023-06-05', category: 'project',
    title: { en: 'Ministry of Defense buildings in Riyadh', ar: 'مباني وزارة الدفاع بالرياض' },
    description: { en: 'Retrofit launched with an expected 19% saving (55 → 44 million kWh a year).', ar: 'إطلاق مشروع تأهيل بوفر متوقع 19% (من 55 إلى 44 مليون كيلوواط ساعة سنويًا).' },
    projectId: 'mod-riyadh', sourceIds: ['spa-w1914470'],
  },
  {
    id: 'm-2023-kafd', date: '2023-10-31', category: 'partnership',
    title: { en: 'Private-sector model: KAFD', ar: 'نموذج القطاع الخاص: مركز الملك عبدالله المالي' },
    description: { en: 'Contract for a detailed study of 9 KAFD buildings, presented as a template for private-sector partnerships.', ar: 'عقد لدراسة تفصيلية لـ9 مبانٍ في كافد، قُدّم نموذجًا للشراكة مع القطاع الخاص.' },
    projectId: 'kafd', sourceIds: ['spa-N1989475'],
  },
  {
    id: 'm-2023-enova', date: '2023-11-22', category: 'partnership',
    title: { en: 'Guaranteed-savings collaboration with Enova', ar: 'تعاون لضمان الوفر مع إينوفا' },
    description: {
      en: 'Enova reports that the collaboration has enabled over 90 million kWh in total energy savings and 68,000 t CO₂ reduction across several projects, including SASO and MOMRAH.',
      ar: 'أعلنت إينوفا أن التعاون حقق وفرًا إجماليًا يتجاوز 90 مليون كيلوواط ساعة وخفضًا قدره 68,000 طن من ثاني أكسيد الكربون في عدة مشاريع، منها الهيئة السعودية للمواصفات ووزارة الشؤون البلدية.',
    },
    sourceIds: ['enova-2023'],
  },
  {
    id: 'm-2023-pmi', date: '2023-11-23', category: 'award',
    title: { en: 'PMI Global Summit 2023 — Technology Project of the Year', ar: 'قمة PMI العالمية 2023 — مشروع العام التقني' },
    description: {
      en: 'First place for 95 street-lighting rehabilitation projects across the Kingdom’s regions: a 70% annual energy consumption reduction and 3.1 million t CO₂ less per year.',
      ar: 'المركز الأول عن 95 مشروعًا لإعادة تأهيل إنارة الشوارع في مناطق المملكة: خفض سنوي لاستهلاك الطاقة 70% وانخفاض 3.1 مليون طن من الانبعاثات سنويًا.',
    },
    projectId: 'streetlights-national-95', sourceIds: ['spa-N2002708'],
  },
  {
    id: 'm-2023-guest-palace', date: '2023-12-24', category: 'project',
    title: { en: 'Guest Palace in Makkah', ar: 'قصر الضيافة بمكة المكرمة' },
    description: { en: 'With the Royal Protocol, a retrofit targeting about 37% savings across 4 buildings.', ar: 'مع المراسم الملكية، مشروع تأهيل يستهدف وفرًا بنحو 37% في 4 مبانٍ.' },
    projectId: 'guest-palace-makkah', sourceIds: ['spa-N2018887'],
  },
  {
    id: 'm-2024-g20', date: '2024-06-02', category: 'milestone',
    title: { en: 'Ambition: first G20 country with all-LED street lighting', ar: 'طموح: أول دولة في مجموعة العشرين بإنارة شوارع LED بالكامل' },
    description: {
      en: 'At the Global Project Management Forum, TARSHID’s technical services director states the aim that Saudi Arabia becomes the first G20 country to turn all street lamps into energy-saving ones. This is a stated ambition, not a completed result.',
      ar: 'في المنتدى العالمي لإدارة المشاريع، أعلن مدير الخدمات الفنية في ترشيد هدف أن تكون المملكة أول دولة في مجموعة العشرين تحوّل جميع مصابيح الشوارع إلى موفرة للطاقة. وهذا طموح معلن وليس نتيجة منجزة.',
    },
    sourceIds: ['an-2024-g20-led'],
  },
  {
    id: 'm-2024-tabuk-complete', date: '2024-10-20', category: 'project',
    title: { en: 'University of Tabuk retrofit completed', ar: 'اكتمال تأهيل جامعة تبوك' },
    description: { en: '28 buildings completed; consumption expected to fall from ~72 to ~55 million kWh a year (24%).', ar: 'اكتمال 28 مبنى؛ يُتوقع انخفاض الاستهلاك من نحو 72 إلى 55 مليون كيلوواط ساعة سنويًا (24%).' },
    projectId: 'tabuk-university', sourceIds: ['spa-N2192053'],
  },
  {
    id: 'm-2024-gptw', date: '2024-10-31', category: 'certification',
    title: { en: 'Great Place to Work® certified 2024–2025', ar: 'شهادة «مكان رائع للعمل» 2024–2025' },
    description: { en: 'Certification based on Trust Index Survey results.', ar: 'شهادة مبنية على نتائج استبيان مؤشر الثقة.' },
    sourceIds: ['spa-N2199130'],
  },
  {
    id: 'm-2024-tarsheed', date: '2024-11-07', category: 'award',
    title: { en: 'TARSHEED Conserving Building award (GCC)', ar: 'جائزة «ترشيد» للمباني المرشدة (دول الخليج)' },
    description: { en: 'TARSHID’s headquarters recognised by Qatar’s Kahramaa at the Tarsheed Energy and Water Efficiency Forum 2024 in Doha.', ar: 'تكريم مقر ترشيد من قبل كهرماء القطرية في منتدى ترشيد لكفاءة الطاقة والمياه 2024 بالدوحة.' },
    sourceIds: ['spa-N2202827', 'eyeofriyadh-2024-tarsheed'],
  },
  {
    id: 'm-2024-sar', date: '2024-12-18', category: 'partnership',
    title: { en: 'First of its kind in logistics: Saudi Arabia Railways', ar: 'الأول من نوعه في قطاع النقل: الخطوط الحديدية السعودية' },
    description: { en: 'Contract for SAR’s headquarters and Riyadh North Station: ~7 GWh a year, 105 GWh over the project’s lifespan, including rooftop solar.', ar: 'عقد لمقر سار ومحطة الرياض الشمالية: نحو 7 جيجاواط ساعة سنويًا و105 جيجاواط ساعة على مدى عمر المشروع، مع ألواح شمسية على الأسطح.' },
    projectId: 'sar-railways', sourceIds: ['spa-N2229808'],
  },
  {
    id: 'm-2024-7tw', date: '2024-12-22', category: 'milestone',
    title: { en: '7.3 TWh annual energy savings across projects', ar: '7.3 تيراواط ساعة وفر سنوي في المشاريع' },
    description: {
      en: 'At the Saudi Green Initiative Forum (alongside COP16) TARSHID reports that, from 2017 to Q3 2024, it achieved annual energy savings of 7.3 TWh across its projects — equivalent to 11.7 million barrels of oil equivalent and about 4.2 million t of emissions avoided.',
      ar: 'في منتدى مبادرة السعودية الخضراء (بالتزامن مع COP16) أعلنت ترشيد أنها حققت منذ 2017 وحتى الربع الثالث من 2024 وفرًا سنويًا في الطاقة قدره 7.3 تيراواط ساعة — بما يعادل 11.7 مليون برميل نفط مكافئ وتفادي نحو 4.2 مليون طن من الانبعاثات.',
    },
    sourceIds: ['spa-N2231585'],
  },
  {
    id: 'm-2025-kamc-makkah', date: '2025-01-13', category: 'project',
    title: { en: 'King Abdullah Medical City, Makkah', ar: 'مدينة الملك عبدالله الطبية بمكة المكرمة' },
    description: { en: '16 facilities; expected 23% annual saving (~47 → ~37 million kWh).', ar: '16 مرفقًا؛ وفر سنوي متوقع 23% (من نحو 47 إلى 37 مليون كيلوواط ساعة).' },
    projectId: 'kamc-makkah', sourceIds: ['spa-N2241813'],
  },
  {
    id: 'm-2025-iso27001', date: '2025', category: 'certification',
    title: { en: 'ISO/IEC 27001:2022 information security', ar: 'شهادة ISO/IEC 27001:2022 لأمن المعلومات' },
    description: { en: 'Obtained in early 2025 — the first of five ISO certifications announced for the year.', ar: 'حصلت عليها في مطلع 2025 — أولى خمس شهادات ISO أُعلن عنها خلال العام.' },
    sourceIds: ['riyadhdaily-2025-iso'],
  },
  {
    id: 'm-2025-qassim-solar', date: '2025-03-04', category: 'clean-energy',
    title: { en: 'Qassim University: 5.1 MW rooftop solar', ar: 'جامعة القصيم: طاقة شمسية بقدرة 5.1 ميجاواط على الأسطح' },
    description: { en: '5,137 kW of rooftop PV expected to save 8.6 million kWh a year.', ar: 'ألواح شمسية بقدرة 5,137 كيلوواط يُتوقع أن توفر 8.6 مليون كيلوواط ساعة سنويًا.' },
    projectId: 'qassim-university-solar', sourceIds: ['spa-N2274937'],
  },
  {
    id: 'm-2025-iman-solar', date: '2025-07-22', category: 'clean-energy',
    title: { en: 'Solar completed at Al-Iman General Hospital', ar: 'اكتمال الطاقة الشمسية في مستشفى الإيمان العام' },
    description: { en: '638 kW of rooftop solar completed for on-site consumption.', ar: 'اكتمال تركيب ألواح شمسية بقدرة 638 كيلوواط للاستهلاك الذاتي.' },
    projectId: 'al-iman-hospital-solar', sourceIds: ['spa-N2365028'],
  },
  {
    id: 'm-2025-iso-q3', date: '2025', category: 'certification',
    title: { en: 'ISO 9001:2015 and ISO 45001:2018', ar: 'شهادتا ISO 9001:2015 وISO 45001:2018' },
    description: { en: 'Quality management and occupational health & safety certifications obtained in Q3 2025.', ar: 'شهادتا إدارة الجودة والصحة والسلامة المهنية في الربع الثالث من 2025.' },
    sourceIds: ['riyadhdaily-2025-iso'],
  },
  {
    id: 'm-2025-nhc', date: '2025-11', category: 'partnership',
    title: { en: 'MoU with NHC at Cityscape Global 2025', ar: 'مذكرة تفاهم مع الشركة الوطنية للإسكان في سيتي سكيب 2025' },
    description: { en: 'Through a subsidiary, TARSHID agrees to study NHC’s buildings and provide integrated energy-efficiency consulting.', ar: 'عبر إحدى شركاتها التابعة، تتولى ترشيد دراسة مباني الشركة الوطنية للإسكان وتقديم استشارات متكاملة لكفاءة الطاقة.' },
    sourceIds: ['zawya-2025-nhc'],
  },
  {
    id: 'm-2026-talco', date: '2026-05-17', category: 'clean-energy',
    title: { en: 'Industrial solar: 4.5 MW with TALCO', ar: 'طاقة شمسية صناعية: 4.5 ميجاواط مع تالكو' },
    description: { en: 'Agreement to study rooftop PV across four TALCO facilities in Riyadh, supporting the Green MODON Initiative.', ar: 'اتفاقية لدراسة أنظمة شمسية على أسطح أربعة مرافق لتالكو بالرياض دعمًا لمبادرة مدن الخضراء.' },
    projectId: 'talco-solar', sourceIds: ['spa-N2587710'],
  },
  {
    id: 'm-2026-kamc-tabuk', date: '2026-06-07', category: 'project',
    title: { en: '500+ buildings: King Abdulaziz Military City phase 2', ar: 'أكثر من 500 مبنى: المرحلة الثانية لمدينة الملك عبدالعزيز العسكرية' },
    description: { en: 'Expected 43% annual saving (~38 → ~22 million kWh).', ar: 'وفر سنوي متوقع 43% (من نحو 38 إلى 22 مليون كيلوواط ساعة).' },
    projectId: 'kamc-tabuk-phase-2', sourceIds: ['spa-N2607805'],
  },
  {
    id: 'm-2026-schools', date: '2026-08-23', category: 'program',
    title: { en: '17,000+ government schools retrofitted', ar: 'تأهيل أكثر من 17,000 مدرسة حكومية' },
    description: { en: 'More than 8.3 million LED units and 183,000 motion sensors; ~500 million kWh annual savings targeted; solar initially targeting 5,200 schools.', ar: 'أكثر من 8.3 مليون وحدة إضاءة LED و183,000 حساس حركة؛ مستهدف وفر سنوي نحو 500 مليون كيلوواط ساعة؛ وطاقة شمسية تستهدف مبدئيًا 5,200 مدرسة.' },
    projectId: 'schools-program', sourceIds: ['spa-N2659983'],
  },
  {
    id: 'm-2026-sba', date: '2026-09-01', category: 'project',
    title: { en: 'Saudi Broadcasting Authority retrofit completed', ar: 'اكتمال تأهيل مباني هيئة الإذاعة والتلفزيون' },
    description: { en: '22 buildings, 18 measures; expected 37% annual saving with uninterrupted broadcasting.', ar: '22 مبنى و18 معيارًا؛ وفر سنوي متوقع 37% دون انقطاع البث.' },
    projectId: 'sba-riyadh', sourceIds: ['spa-N2666141'],
  },
];
