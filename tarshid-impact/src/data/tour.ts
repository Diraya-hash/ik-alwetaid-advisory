import type { Bi } from './types';

export interface TourStep {
  id: string;
  target: string; // section element id
  seconds: number;
  title: Bi;
  narration: Bi;
  /** Optional UI event broadcast when the step starts (e.g. select a map region). */
  action?: { type: 'map:select'; region: string } | { type: 'journey:select'; milestone: string } | { type: 'impact:metric'; metric: 'kwh' | 'co2' };
}

// 7 steps · ~5 minutes total.
export const TOUR: TourStep[] = [
  {
    id: 'glance', target: 'overview', seconds: 40,
    title: { en: 'TARSHID at a glance', ar: 'ترشيد في لمحة' },
    narration: {
      en: 'Established in 2017 by the Public Investment Fund with SAR 1.9 billion, TARSHID holds an exclusive royal mandate to retrofit government buildings. By Q3 2024 it reported 7.3 TWh of annual energy savings across its projects. Note what is not published: cumulative totals and company-wide project counts.',
      ar: 'أسسها صندوق الاستثمارات العامة عام 2017 برأس مال 1.9 مليار ريال، وتحمل تفويضًا ملكيًا حصريًا لتأهيل المباني الحكومية. وحتى الربع الثالث 2024 أعلنت وفرًا سنويًا قدره 7.3 تيراواط ساعة. ولاحظ ما لم يُنشر: الإجماليات التراكمية وعدد المشاريع الكلي.',
    },
  },
  {
    id: 'journey', target: 'journey', seconds: 45, action: { type: 'journey:select', milestone: 'm-2017-establishment' },
    title: { en: 'The journey since 2017', ar: 'المسيرة منذ 2017' },
    narration: {
      en: 'From the 2017 mandate, through the first delivered buildings in 2019 and the street-lighting programme, to 17,000+ schools and solar on public rooftops — each milestone links to its source.',
      ar: 'من تفويض 2017، مرورًا بأوائل المباني المُسلّمة عام 2019 وبرنامج إنارة الشوارع، وصولًا إلى أكثر من 17,000 مدرسة والطاقة الشمسية على الأسطح العامة — وكل محطة مرتبطة بمصدرها.',
    },
  },
  {
    id: 'footprint', target: 'map', seconds: 45, action: { type: 'map:select', region: 'riyadh' },
    title: { en: 'National footprint', ar: 'الحضور الوطني' },
    narration: {
      en: 'Documented projects span most of the Kingdom’s regions. Riyadh hosts the densest cluster — ministries, hospitals, universities, railways. Only verified locations are mapped; multi-region programmes are listed separately.',
      ar: 'تمتد المشاريع الموثقة في معظم مناطق المملكة، وتضم الرياض أكثفها — وزارات ومستشفيات وجامعات وسكك حديدية. لا تُعرض إلا المواقع الموثقة، وتُدرج البرامج متعددة المناطق منفصلة.',
    },
  },
  {
    id: 'recognition', target: 'achievements', seconds: 40,
    title: { en: 'Achievements & recognition', ar: 'الإنجازات والتكريم' },
    narration: {
      en: 'First place at the 2023 PMI Global Summit for 95 street-lighting projects; a GCC conserving-building award for its headquarters; and five ISO certifications announced in 2025 — two of which are flagged as announced but not yet independently verified.',
      ar: 'المركز الأول في قمة PMI العالمية 2023 عن 95 مشروع إنارة شوارع، وجائزة خليجية للمباني المرشدة لمقرها، وخمس شهادات ISO أُعلنت عام 2025 — اثنتان منها مُعلّمتان كمعلنتين دون تحقق مستقل بعد.',
    },
  },
  {
    id: 'impact', target: 'impact', seconds: 50, action: { type: 'impact:metric', metric: 'kwh' },
    title: { en: 'Environmental & economic impact', ar: 'الأثر البيئي والاقتصادي' },
    narration: {
      en: 'The company-reported portfolio — 7.3 TWh a year, 11.7 million barrels of oil equivalent, 4.2 million tonnes of emissions avoided annually — is kept apart from our aggregation of individual project announcements, which are mostly expected, not measured, savings.',
      ar: 'تُعرض أرقام المحفظة المعلنة — 7.3 تيراواط ساعة سنويًا و11.7 مليون برميل نفط مكافئ و4.2 مليون طن من الانبعاثات المتفاداة سنويًا — منفصلة عن تجميعنا لإعلانات المشاريع، ومعظمها وفر متوقع لا مقاس.',
    },
  },
  {
    id: 'partners', target: 'partnerships', seconds: 40,
    title: { en: 'Strategic partnerships', ar: 'الشراكات الاستراتيجية' },
    narration: {
      en: 'Ministries and municipalities anchor the work; Saudi Arabia Railways, KAFD, SAL and TALCO mark the move into public-sector companies, commercial real estate, logistics and industry; ENGIE and Enova bring delivery and guaranteed-savings models.',
      ar: 'ترتكز الأعمال على الوزارات والبلديات، وتمثل سار وكافد وسال وتالكو التوسع نحو الشركات العامة والعقار التجاري والخدمات اللوجستية والصناعة، فيما تقدم إنجي وإينوفا نماذج التنفيذ وضمان الوفر.',
    },
  },
  {
    id: 'outlook', target: 'outlook', seconds: 40,
    title: { en: 'Future outlook', ar: 'النظرة المستقبلية' },
    narration: {
      en: 'Official direction: efficiency across government buildings and street lighting, solar for self-consumption, smart infrastructure, and commercial and industrial solutions — aligned with Vision 2030. Our commentary is labelled separately.',
      ar: 'التوجه الرسمي: كفاءة الطاقة في المباني الحكومية وإنارة الشوارع، والطاقة الشمسية للاستهلاك الذاتي، والبنية التحتية الذكية، وحلول القطاعين التجاري والصناعي — بما يتسق مع رؤية 2030. وتعليقنا التحليلي معروض منفصلًا.',
    },
  },
];
