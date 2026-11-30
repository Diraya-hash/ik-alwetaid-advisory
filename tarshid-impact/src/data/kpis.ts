import type { DataPoint } from './types';

// Executive-level indicators. `value: null` renders as "Data not publicly verified".

export const KPIS: DataPoint[] = [
  {
    id: 'k-established', label: { en: 'Established', ar: 'سنة التأسيس' }, value: 2017, unit: { en: 'year', ar: 'سنة' },
    year: '2017', scope: 'point', basis: 'reported', status: 'verified',
    note: { en: 'Announced by PIF in October 2017. Wikipedia states both March and October 2017; month shown per contemporaneous reports.', ar: 'أعلنه صندوق الاستثمارات العامة في أكتوبر 2017. تذكر ويكيبيديا مارس وأكتوبر 2017؛ ويُعتمد الشهر وفق التقارير المعاصرة.' },
    sourceIds: ['an-2017-super-esco', 'aawsat-2017-super-esco', 'wiki-nesco'],
  },
  {
    id: 'k-capital', label: { en: 'Capitalisation at establishment', ar: 'رأس المال عند التأسيس' }, value: 1.9, unit: { en: 'SAR billion', ar: 'مليار ريال' },
    year: '2017', scope: 'point', basis: 'reported', status: 'verified', sourceIds: ['an-2017-super-esco', 'aawsat-2017-super-esco'],
  },
  {
    id: 'k-annual-savings', label: { en: 'Annual energy savings achieved across projects', ar: 'الوفر السنوي المتحقق في الطاقة عبر المشاريع' }, value: 7.3, unit: { en: 'TWh / year', ar: 'تيراواط ساعة / سنة' },
    year: 'Q3 2024', scope: 'annual', basis: 'achieved', status: 'verified',
    note: { en: 'Company-reported: “Since its establishment in 2017 and up to the third quarter of 2024, Tarshid has achieved annual energy savings of 7.3 TWh across its various projects.” This is an ANNUAL rate, not a cumulative total.', ar: 'معلن من الشركة: «منذ تأسيسها في 2017 وحتى الربع الثالث من 2024 حققت ترشيد وفرًا سنويًا في الطاقة قدره 7.3 تيراواط ساعة عبر مشاريعها». وهو معدل سنوي وليس إجماليًا تراكميًا.' },
    sourceIds: ['spa-N2231585'],
  },
  {
    id: 'k-annual-co2', label: { en: 'Emissions avoided per year', ar: 'الانبعاثات المتفاداة سنويًا' }, value: 4.2, unit: { en: 'million t of emissions / year', ar: 'مليون طن / سنة' },
    year: 'Q3 2024', scope: 'annual', basis: 'achieved', status: 'verified',
    note: { en: 'Stated equivalence of the 7.3 TWh annual savings (“approximately 4.2 million metric tons of harmful emissions”).', ar: 'المعادل المعلن لوفر 7.3 تيراواط ساعة سنويًا («نحو 4.2 مليون طن متري من الانبعاثات الضارة»).' },
    sourceIds: ['spa-N2231585'],
  },
  {
    id: 'k-annual-boe', label: { en: 'Oil equivalent preserved per year', ar: 'النفط المكافئ المحفوظ سنويًا' }, value: 11.7, unit: { en: 'million barrels / year', ar: 'مليون برميل / سنة' },
    year: 'Q3 2024', scope: 'annual', basis: 'achieved', status: 'verified', sourceIds: ['spa-N2231585'],
  },
  {
    id: 'k-annual-seedlings', label: { en: 'Seedling equivalence per year', ar: 'المعادل بالشتلات سنويًا' }, value: 69.4, unit: { en: 'million seedlings / year', ar: 'مليون شتلة / سنة' },
    year: 'Q3 2024', scope: 'annual', basis: 'achieved', status: 'verified',
    note: { en: 'Environmental equivalence as stated by the company; methodology not published.', ar: 'معادل بيئي كما أعلنته الشركة؛ ولم تُنشر المنهجية.' },
    sourceIds: ['spa-N2231585'],
  },
  {
    id: 'k-schools', label: { en: 'Government schools retrofitted', ar: 'المدارس الحكومية المُعاد تأهيلها' }, value: 17_000, display: { en: '17,000+', ar: '+17,000' }, unit: { en: 'schools', ar: 'مدرسة' },
    year: '2026', scope: 'count', basis: 'achieved', status: 'verified', sourceIds: ['spa-N2659983'],
  },
  {
    id: 'k-led-units', label: { en: 'LED lighting units installed in schools', ar: 'وحدات إضاءة LED في المدارس' }, value: 8.3, display: { en: '8.3M+', ar: '+8.3 مليون' }, unit: { en: 'million units', ar: 'مليون وحدة' },
    year: '2026', scope: 'count', basis: 'achieved', status: 'verified', sourceIds: ['spa-N2659983'],
  },
  {
    id: 'k-streetlight-projects', label: { en: 'Street-lighting rehabilitation projects', ar: 'مشاريع إعادة تأهيل إنارة الشوارع' }, value: 95, unit: { en: 'projects', ar: 'مشروعًا' },
    year: '2023', scope: 'count', basis: 'achieved', status: 'verified',
    note: { en: 'As recognised at the PMI Global Summit (Nov 2023). Later projects are not included.', ar: 'وفق تكريم قمة PMI العالمية (نوفمبر 2023)، ولا يشمل المشاريع اللاحقة.' },
    sourceIds: ['spa-N2002708'],
  },
  {
    id: 'k-streetlights-total', label: { en: 'Total LED streetlights installed', ar: 'إجمالي مصابيح الشوارع LED المركّبة' }, value: null, unit: { en: 'lamps', ar: 'مصباح' },
    year: '—', scope: 'count', basis: 'reported', status: 'not-verified',
    note: { en: 'No company-wide installed total has been published. Individual programmes report 216,700 (2019, phase 2), 74,000 (Riyadh region, 2021) and 17,000 (roads phase 1, 2022). A 2019 report states the company “seeks to renovate over two million lamps” — a target.', ar: 'لم يُنشر إجمالي على مستوى الشركة. تذكر برامج منفردة 216,700 (2019، المرحلة الثانية) و74,000 (منطقة الرياض، 2021) و17,000 (الطرق، المرحلة الأولى 2022). ويذكر تقرير عام 2019 أن الشركة «تسعى لتجديد أكثر من مليوني مصباح» — وهو مستهدف.' },
    sourceIds: ['aawsat-2019-streetlamps', 'an-2021-riyadh-74000', 'an-2022-motls-led'],
  },
  {
    id: 'k-total-projects', label: { en: 'Total projects delivered', ar: 'إجمالي المشاريع المنفذة' }, value: null, unit: { en: 'projects', ar: 'مشروع' },
    year: '—', scope: 'count', basis: 'reported', status: 'not-verified',
    note: { en: 'No official company-wide project count was found. This platform documents a sourced subset (see Portfolio).', ar: 'لم يُعثر على عدد رسمي لإجمالي المشاريع. توثق هذه المنصة مجموعة جزئية موثقة المصادر (انظر المحفظة).' },
    sourceIds: [],
  },
  {
    id: 'k-total-buildings', label: { en: 'Total buildings retrofitted', ar: 'إجمالي المباني المُعاد تأهيلها' }, value: null, unit: { en: 'buildings', ar: 'مبنى' },
    year: '—', scope: 'count', basis: 'reported', status: 'not-verified',
    note: { en: 'No company-wide total was found (schools are reported separately: 17,000+).', ar: 'لم يُعثر على إجمالي على مستوى الشركة (المدارس معلنة بشكل منفصل: أكثر من 17,000).' },
    sourceIds: [],
  },
  {
    id: 'k-cumulative-savings', label: { en: 'Cumulative energy savings since 2017', ar: 'الوفر التراكمي في الطاقة منذ 2017' }, value: null, unit: { en: 'TWh', ar: 'تيراواط ساعة' },
    year: '—', scope: 'cumulative', basis: 'reported', status: 'not-verified',
    note: { en: 'No cumulative (multi-year summed) figure has been published. The 7.3 TWh figure is annual and must not be read as cumulative.', ar: 'لم يُنشر رقم تراكمي (مجموع عدة سنوات). ورقم 7.3 تيراواط ساعة سنوي ولا يجوز قراءته تراكميًا.' },
    sourceIds: [],
  },
];

export const KPI_MAP: Record<string, DataPoint> = Object.fromEntries(KPIS.map((k) => [k.id, k]));
