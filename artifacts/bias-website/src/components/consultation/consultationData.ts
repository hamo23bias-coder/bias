export interface ConsultationServiceOption {
  id: string;
  valueAr: string;
  valueEn: string;
  hintAr: string;
  hintEn: string;
}

export const PROJECT_TYPE_OPTIONS: ConsultationServiceOption[] = [
  {
    id: 'web',
    valueAr: 'تطبيق ويب',
    valueEn: 'Web Application',
    hintAr: 'منصات ومواقع سريعة',
    hintEn: 'Fast scalable platforms',
  },
  {
    id: 'mobile',
    valueAr: 'تطبيق جوال',
    valueEn: 'Mobile Application',
    hintAr: 'iOS وAndroid',
    hintEn: 'iOS & Android apps',
  },
  {
    id: 'ai',
    valueAr: 'حل ذكاء اصطناعي',
    valueEn: 'AI Solution',
    hintAr: 'RAG ونماذج مخصصة',
    hintEn: 'RAG & custom LLMs',
  },
  {
    id: 'agent',
    valueAr: 'وكيل AI',
    valueEn: 'AI Agent',
    hintAr: 'مساعدات ومهام مستقلة',
    hintEn: 'Autonomous assistants',
  },
  {
    id: 'data',
    valueAr: 'تحليل بيانات',
    valueEn: 'Data Analytics',
    hintAr: 'لوحات KPI وتوقعات',
    hintEn: 'KPI dashboards & BI',
  },
  {
    id: 'automation',
    valueAr: 'أتمتة أعمال',
    valueEn: 'Business Automation',
    hintAr: 'n8n وAPIs وتكاملات',
    hintEn: 'n8n, APIs & workflows',
  },
  {
    id: 'ux',
    valueAr: 'تصميم UI/UX',
    valueEn: 'UI/UX Design',
    hintAr: 'واجهات وتجربة مستخدم',
    hintEn: 'Interfaces & systems',
  },
  {
    id: 'saas',
    valueAr: 'نظام SaaS',
    valueEn: 'SaaS System',
    hintAr: 'منتج اشتراكات متكامل',
    hintEn: 'Multi-tenant product',
  },
  {
    id: 'game',
    valueAr: 'تطوير لعبة',
    valueEn: 'Game Development',
    hintAr: 'تجارب تفاعلية و3D',
    hintEn: 'Interactive & 3D worlds',
  },
  {
    id: 'other',
    valueAr: 'أخرى',
    valueEn: 'Other',
    hintAr: 'فكرة أو نظام مخصص',
    hintEn: 'Custom concept or build',
  },
];

export const BUDGET_OPTIONS = {
  ar: [
    'أقل من $5,000',
    '$5,000 - $15,000',
    '$15,000 - $50,000',
    'أكثر من $50,000',
    'لم أحدد بعد',
  ],
  en: [
    'Under $5,000',
    '$5,000 - $15,000',
    '$15,000 - $50,000',
    'Over $50,000',
    'Not yet decided',
  ],
};

export const GOAL_STARTERS = {
  ar: [
    'نريد بناء نسخة أولى (MVP) لاختبار الفكرة في السوق.',
    'لدينا نظام قائم ونرغب في دمج ذكاء اصطناعي أو أتمتة.',
    'نحتاج تطوير واجهة وتجربة مستخدم احترافية باللغتين.',
  ],
  en: [
    'We want to launch an MVP to validate our idea quickly.',
    'We have an existing product and want AI or workflow automation.',
    'We need a modern bilingual web or mobile experience.',
  ],
};

export const NEXT_STEPS = [
  {
    num: '01',
    titleAr: 'استلام وتوثيق الطلب',
    titleEn: 'Brief Received & Logged',
    descAr: 'يُسجّل طلبك مباشرةً مع تفاصيل المجال والهدف داخل نظام الفريق.',
    descEn: 'Your scope, sector, and goals are logged directly for our engineering team.',
  },
  {
    num: '02',
    titleAr: 'مراجعة تقنية مخصصة',
    titleEn: 'Tailored Technical Review',
    descAr: 'نقيّم المتطلبات والحلول التقنية الأنسب لمشروعك قبل الرد عليك.',
    descEn: 'We evaluate the right architecture, stack, and practical path for your goals.',
  },
  {
    num: '03',
    titleAr: 'رد بخطة واضحة خلال 48 ساعة',
    titleEn: 'Action Plan Within 48 Hours',
    descAr: 'نتواصل معك عبر البريد أو واتساب بخطوات البداية المقترحة وموعد الاستشارة.',
    descEn: 'We reply via email or WhatsApp with clear next steps and consultation timing.',
  },
];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}
