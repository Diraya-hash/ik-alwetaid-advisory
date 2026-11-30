import type { Source } from './types';

// Research pass: 2026-11-30.
// - Official TARSHID website (tarshid.com.sa) could not be retrieved: TLS failure from the research environment.
// - PIF website (pif.gov.sa) returned HTTP 403 to automated retrieval. PIF's October 2017 announcement is therefore
//   cited through Arab News and Asharq Al-Awsat reports of the announcement, which were read in full.
// - All Saudi Press Agency (SPA) releases below were fetched and read in full.

const A = '2026-11-30';

export const SOURCES: Source[] = [
  // ---- Establishment (PIF announcement, Oct 2017) ----
  { id: 'an-2017-super-esco', publisher: 'Arab News', title: 'PIF in fresh drive to boost Saudi Arabia’s green credentials', url: 'https://www.arabnews.pk/node/1180326', date: '2017-10-20', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'aawsat-2017-super-esco', publisher: 'Asharq Al-Awsat', title: 'Saudi PIF Establishes New Energy Service Company ‘Super Esco’', url: 'https://english.aawsat.com/home/article/1056556/saudi-pif-establishes-new-energy-service-company-super-esco', date: '2017-10-18', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'pif-super-esco', publisher: 'Public Investment Fund', title: 'To support efforts to increase energy efficiency across government and public buildings (Super ESCO press release)', url: 'https://www.pif.gov.sa/en/news-and-insights/press-releases/2019/super-esco/', date: '2017-10-18', lang: 'en', tier: 2, retrieval: 'search-index', accessed: A },
  { id: 'wiki-nesco', publisher: 'Wikipedia', title: 'The National Energy Services Company', url: 'https://en.wikipedia.org/wiki/The_National_Energy_Services_Company', date: '2026-11', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },

  // ---- Street lighting ----
  { id: 'aawsat-2019-streetlamps', publisher: 'Asharq Al-Awsat', title: '5 Saudi Cities Replace 200,000 Streetlamps', url: 'https://english.aawsat.com/node/1538441', date: '2019-01-09', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'an-2021-riyadh-74000', publisher: 'Arab News', title: 'Saudi NESCO to replace 74,000 streetlamps with LEDs in Riyadh', url: 'https://www.arabnews.pk/node/1843851', date: '2021-04-16', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'an-2022-motls-led', publisher: 'Arab News', title: 'Saudi Ministry of Transport and Logistics completes first phase of LED street light replacement', url: 'https://www.arabnews.com/node/2102691', date: '2022-06-13', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'an-2024-g20-led', publisher: 'Arab News', title: 'Saudi Arabia to become 1st G20 country to replace all street lights with energy-saving LEDs: official', url: 'https://www.arabnews.pk/node/2522371', date: '2024-06-02', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },

  // ---- SPA (English) ----
  { id: 'spa-N2002708', publisher: 'Saudi Press Agency', title: 'Tarshid Wins 1st Place for Technology Project 2023 at PMI Global Summit', url: 'https://www.spa.gov.sa/en/N2002708', date: '2023-11-23', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N1989475', publisher: 'Saudi Press Agency', title: '‘TARSHID’ Launches Energy Efficiency Project in KAFD', url: 'https://www.spa.gov.sa/en/N1989475', date: '2023-10-31', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2045953', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Project for Naval Forces in Riyadh, Targeting 19% Savings', url: 'https://www.spa.gov.sa/en/N2045953', date: '2024-02-12', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2172713', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Retrofit Project at Yanbu University College to Cut Energy Consumption by 16%', url: 'https://spa.gov.sa/en/N2172713', date: '2024-09-17', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2192053', publisher: 'Saudi Press Agency', title: 'Tarshid Completes Energy Efficiency Project at Tabuk University Buildings, Saving 24% Consumption', url: 'https://spa.gov.sa/en/N2192053', date: '2024-10-20', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2199130', publisher: 'Saudi Press Agency', title: 'National Energy Services Company Awarded Great Place to Work Certification for 2024-2025', url: 'https://www.spa.gov.sa/en/N2199130', date: '2024-10-31', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2202827', publisher: 'Saudi Press Agency', title: 'National Energy Efficiency Services Company Wins TARSHEED Conserving Building Competition Award for Gulf Region', url: 'https://www.spa.gov.sa/en/N2202827', date: '2024-11-07', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2209441', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Retrofitting Project at Imam Abdulrahman Al Faisal Hospital in Riyadh', url: 'https://www.spa.gov.sa/en/N2209441', date: '2024-11-18', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2221689', publisher: 'Saudi Press Agency', title: 'Energy Efficiency Project at Prince Abdulaziz Bin Musaed Hospital in Arar Aims for 14% Energy Saving', url: 'https://spa.gov.sa/en/N2221689', date: '2024-12-09', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2229808', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Project for Saudi Arabia Railways’ Buildings and Facilities', url: 'https://www.spa.gov.sa/en/N2229808', date: '2024-12-18', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2231585', publisher: 'Saudi Press Agency', title: 'Tarshid Subsidiary Signs Strategic Agreement for Detailed Study with SAL Logistics During Saudi Green Initiative Forum', url: 'https://www.spa.gov.sa/en/N2231585', date: '2024-12-22', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2236384', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Project at Irada Mental Health Hospital in Al-Qurayyat', url: 'https://spa.gov.sa/en/N2236384', date: '2025-01-01', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2241813', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Project in King Abdullah Medical City in Makkah', url: 'https://www.spa.gov.sa/en/N2241813', date: '2025-01-13', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2243207', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Project at Al-Qurayyat General Hospital', url: 'https://www.spa.gov.sa/en/N2243207', date: '2025-01-15', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2274937', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Solar PV Project at Qassim University', url: 'https://spa.gov.sa/en/N2274937', date: '2025-03-04', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2365028', publisher: 'Saudi Press Agency', title: 'Tarshid Completes Solar Panel Installation Project at Al-Iman General Hospital in Riyadh', url: 'https://www.spa.gov.sa/en/N2365028', date: '2025-07-22', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2370086', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Retrofit Project at Technical College in Hail', url: 'https://www.spa.gov.sa/en/N2370086', date: '2025-07-30', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2374701', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Solar Panels Installation Project at Institute of Public Administration in Riyadh', url: 'https://www.spa.gov.sa/en/N2374701', date: '2025-08-07', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2389892', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Solar Panels Installation Project in Taibah University', url: 'https://www.spa.gov.sa/en/N2389892', date: '2025-09-03', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2587710', publisher: 'Saudi Press Agency', title: 'Tarshid Signs Agreement to Develop Solar Energy Project', url: 'https://spa.gov.sa/en/N2587710', date: '2026-05-17', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2607805', publisher: 'Saudi Press Agency', title: 'Tarshid Launches Energy Efficiency Project in Buildings and Facilities at King Abdulaziz Military City', url: 'https://www.spa.gov.sa/en/N2607805', date: '2026-06-07', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2659983', publisher: 'Saudi Press Agency', title: 'Tarshid Highlights Impact of Government Schools Retrofit Program on Energy Efficiency', url: 'https://www.spa.gov.sa/en/N2659983', date: '2026-08-23', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2666141', publisher: 'Saudi Press Agency', title: 'Tarshid Completes Energy Efficiency Retrofit Project at Saudi Broadcasting Authority in Riyadh', url: 'https://www.spa.gov.sa/en/N2666141', date: '2026-09-01', lang: 'en', tier: 3, retrieval: 'direct', accessed: A },

  // ---- SPA (Arabic) ----
  { id: 'spa-2003209', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تستكمل إعادة تأهيل مباني المقر الرئيسي لمعهد الإدارة العامة بالرياض', url: 'https://www.spa.gov.sa/2003209', date: '2019-11-26', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-2213009', publisher: 'وكالة الأنباء السعودية', title: 'الشركة الوطنية لخدمات كفاءة الطاقة تتسلم مشروع كفاءة استهلاك الطاقة بالمدينة الطبية', url: 'https://www.spa.gov.sa/2213009', date: '2021-04-09', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-w1879428', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق أعمال مشروع كفاءة الطاقة في مباني ومرافق جامعة نجران', url: 'https://www.spa.gov.sa/w1879428', date: '2023-03-26', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-w1914470', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق أعمال مشروع رفع كفاءة الطاقة في مباني ومرافق وزارة الدفاع بوفر متوقع بـ19%', url: 'https://www.spa.gov.sa/w1914470', date: '2023-06-05', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-cd9295f90bd', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق أعمال مشروع رفع كفاءة الطاقة في مباني ومرافق جامعة الحدود الشمالية', url: 'https://www.spa.gov.sa/cd9295f90bd', date: '2023-07-25', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-947b6479d5q', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق أعمال مشروع رفع كفاءة الطاقة في مباني ومرافق جامعة تبوك بوفر متوقع بـ 19%', url: 'https://www.spa.gov.sa/947b6479d5q', date: '2023-08-10', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2018887', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق أعمال مشروع رفع كفاءة الطاقة في مباني قصر الضيافة بمنطقة مكة المكرمة', url: 'https://www.spa.gov.sa/N2018887', date: '2023-12-24', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2113331', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق مشروع رفع كفاءة الطاقة في مباني واس بالرياض', url: 'https://www.spa.gov.sa/N2113331', date: '2024-05-30', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2228820', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق أعمال مشروع تركيب ألواح الطاقة الشمسية في مباني ومرافق جامعة الملك سعود للعلوم الصحية', url: 'https://www.spa.gov.sa/N2228820', date: '2024-12-17', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },
  { id: 'spa-N2394342', publisher: 'وكالة الأنباء السعودية', title: 'ترشيد تطلق مشروع رفع كفاءة الطاقة في مباني ومرافق مستشفى الولادة والأطفال بحائل', url: 'https://spa.gov.sa/N2394342', date: '2025-09-10', lang: 'ar', tier: 3, retrieval: 'direct', accessed: A },

  // ---- Partners / other ----
  { id: 'enova-2023', publisher: 'Enova (partner press release)', title: 'Saudi Arabia’s TARSHID launched guarantee energy-savings at facilities in the Kingdom through sustainability collaboration with Enova', url: 'https://www.enova-me.com/sites/default/files/2023-12/E23%20-%20PR%20(Tarshid)%20EN_0.pdf', date: '2023-11-22', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'riyadhdaily-2025-iso', publisher: 'Riyadh Daily (SPA)', title: 'Tarshid obtains five ISO certifications during 2025', url: 'https://alriyadhdaily.com/article/a9f309a0334c4e7d81f1952351d07ac6', date: '2025', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'zawya-2025-nhc', publisher: 'Zawya (TARSHID press release)', title: 'Tarshid and NHC sign MoU at Cityscape Global', url: 'https://www.zawya.com/en/press-release/events-and-conferences/tarshid-and-nhc-sign-mou-at-cityscape-global-aqdej749', date: '2025-11', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
  { id: 'eyeofriyadh-2024-tarsheed', publisher: 'Eye of Riyadh', title: 'The National Energy Efficiency Services Company wins the “TARSHEED Conserving Building Competition” award for the Gulf region', url: 'https://mail.eyeofriyadh.com/news/details/the-national-energy-efficiency-services-company-wins-the-tarsheed-conserving-building-competition-award-for-the-gulf-region', date: '2024-11-07', lang: 'en', tier: 5, retrieval: 'direct', accessed: A },
];

export const SOURCE_MAP: Record<string, Source> = Object.fromEntries(SOURCES.map((s) => [s.id, s]));

/** Notes on dates that are approximate in the source. */
export const SOURCE_DATE_NOTES: Record<string, string> = {
  'riyadhdaily-2025-iso': 'Article undated on page; text places it in Q4 2025 (“by the end of this year”). Shown as 2025.',
  'zawya-2025-nhc': 'Press release covering Cityscape Global 2025 (17–20 November 2025).',
  'pif-super-esco': 'PIF page blocked automated retrieval (HTTP 403). Announcement date taken from contemporaneous media reports (18–20 Oct 2017).',
  'wiki-nesco': 'Wikipedia is used only to document a conflicting founding month (March vs October 2017); not used as a primary source for any figure.',
};
