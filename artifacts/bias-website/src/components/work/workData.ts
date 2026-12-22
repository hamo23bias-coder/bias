export type ProjectTone = 'cyan' | 'sky' | 'blue' | 'teal' | 'indigo' | 'violet';

export interface WorkProject {
  id: string;
  code: string;
  title_ar: string;
  title_en: string;
  desc_ar: string;
  desc_en: string;
  category: string;
  tags: string[];
  year: number;
  featured: boolean;
  tone: ProjectTone;
  highlight: {
    value: string;
    label_ar: string;
    label_en: string;
  };
  capabilities: {
    ar: string[];
    en: string[];
  };
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: '1',
    code: 'CASE_01',
    title_ar: 'مساعد مبيعات بالذكاء الاصطناعي',
    title_en: 'AI Sales Assistant',
    desc_ar:
      'وكيل ذكاء اصطناعي يؤهل العملاء المحتملين، يجيب على أسئلة المنتج ويحجز الاجتماعات بشكل مستقل عبر WhatsApp والويب.',
    desc_en:
      'An intelligent AI agent that qualifies leads, answers product questions, and books meetings autonomously across WhatsApp and web chat.',
    category: 'AI Agents',
    tags: ['AI', 'LLM', 'Automation', 'Sales'],
    year: 2025,
    featured: true,
    tone: 'cyan',
    highlight: {
      value: '24/7',
      label_ar: 'WhatsApp والويب',
      label_en: 'WhatsApp & Web',
    },
    capabilities: {
      ar: ['تأهيل العملاء المحتملين تلقائياً', 'إجابات فورية عن المنتج', 'حجز الاجتماعات بشكل مستقل'],
      en: ['Autonomous lead qualification', 'Instant product Q&A', 'Automated meeting booking'],
    },
  },
  {
    id: '2',
    code: 'CASE_02',
    title_ar: 'لوحة تحليلات البيانات',
    title_en: 'Data Analytics Dashboard',
    desc_ar:
      'منصة ذكاء أعمال متكاملة مع تتبع KPI في الوقت الفعلي، توقعات تنبؤية وتقارير أسبوعية تلقائية لسلسلة تجزئة إقليمية.',
    desc_en:
      'End-to-end business intelligence platform with real-time KPI tracking, predictive forecasting, and automated weekly reports for a regional retail chain.',
    category: 'Data Analytics',
    tags: ['Power BI', 'Python', 'ETL', 'PostgreSQL'],
    year: 2025,
    featured: true,
    tone: 'sky',
    highlight: {
      value: 'Real-Time',
      label_ar: 'مؤشرات KPI وتوقعات',
      label_en: 'KPIs & Forecasting',
    },
    capabilities: {
      ar: ['تتبع مؤشرات الأداء في الوقت الفعلي', 'توقعات تنبؤية مبنية على البيانات', 'تقارير أسبوعية تلقائية'],
      en: ['Live KPI performance tracking', 'Predictive demand forecasting', 'Automated weekly reporting'],
    },
  },
  {
    id: '3',
    code: 'CASE_03',
    title_ar: 'منصة التجارة الإلكترونية',
    title_en: 'E-Commerce Platform',
    desc_ar:
      'سوق B2C كامل مع إدارة مخزون وتكامل بوابة دفع وتطبيق جوال — يتعامل مع أكثر من 10,000 معاملة شهرياً.',
    desc_en:
      'Full-stack B2C marketplace with inventory management, payment gateway integration, and mobile app — handling 10K+ transactions monthly.',
    category: 'Web Applications',
    tags: ['React', 'Node.js', 'Stripe', 'Mobile'],
    year: 2024,
    featured: true,
    tone: 'blue',
    highlight: {
      value: '10K+',
      label_ar: 'معاملة شهرياً',
      label_en: 'Monthly transactions',
    },
    capabilities: {
      ar: ['سوق B2C وإدارة مخزون متكاملة', 'تكامل بوابة الدفع Stripe', 'تطبيق جوال مرافق للمنصة'],
      en: ['Full B2C catalog & inventory', 'Stripe payment gateway sync', 'Companion mobile experience'],
    },
  },
  {
    id: '4',
    code: 'CASE_04',
    title_ar: 'نظام أتمتة الموارد البشرية',
    title_en: 'HR Automation System',
    desc_ar:
      'وحدة ERP مخصصة تؤتمت الإعداد الوظيفي، معالجة كشوف المرتبات، وإدارة الإجازات — تقليل عبء العمل بنسبة 60%.',
    desc_en:
      'Custom ERP module that automates onboarding, payroll processing, and leave management — reducing HR workload by 60%.',
    category: 'Business Automation',
    tags: ['Automation', 'ERP', 'Node.js', 'PostgreSQL'],
    year: 2024,
    featured: false,
    tone: 'teal',
    highlight: {
      value: '-60%',
      label_ar: 'تقليل عبء العمل',
      label_en: 'Workload reduced',
    },
    capabilities: {
      ar: ['أتمتة الإعداد الوظيفي للموظفين', 'معالجة كشوف المرتبات بدقة', 'إدارة الإجازات والموافقات'],
      en: ['Automated employee onboarding', 'Payroll workflow automation', 'Leave & approval management'],
    },
  },
  {
    id: '5',
    code: 'CASE_05',
    title_ar: 'وكيل ذكاء المستندات',
    title_en: 'Document Intelligence Agent',
    desc_ar:
      'نظام AI مدعوم بـ RAG يقرأ ويلخص ويجيب على أسئلة من أرشيف قانوني ضخم باللغتين العربية والإنجليزية.',
    desc_en:
      'RAG-powered AI system that reads, summarizes, and answers questions from a 50,000-document legal archive in Arabic and English.',
    category: 'AI Solutions',
    tags: ['RAG', 'LLM', 'Arabic NLP', 'Vector DB'],
    year: 2024,
    featured: false,
    tone: 'violet',
    highlight: {
      value: '50,000',
      label_ar: 'مستند قانوني (AR/EN)',
      label_en: 'Legal docs (AR/EN)',
    },
    capabilities: {
      ar: ['قراءة وتلخيص أرشيف قانوني ضخم', 'إجابات موثّقة بالعربية والإنجليزية', 'فهرسة متجهية عبر Vector DB'],
      en: ['Large legal archive summarization', 'Grounded AR & EN Q&A', 'Vector DB semantic indexing'],
    },
  },
  {
    id: '6',
    code: 'CASE_06',
    title_ar: 'تطبيق البنك الجوال',
    title_en: 'Mobile Banking App',
    desc_ar:
      'مصاحب بنكي لـ iOS وAndroid مع مصادقة بيومترية، تحويلات فورية وتحليلات إنفاق — 4.8 نجوم على متجري التطبيقات.',
    desc_en:
      'iOS & Android banking companion with biometric auth, instant transfers, and spending analytics — 4.8 stars on both app stores.',
    category: 'Mobile Applications',
    tags: ['Flutter', 'iOS', 'Android', 'FinTech'],
    year: 2023,
    featured: false,
    tone: 'indigo',
    highlight: {
      value: '4.8★',
      label_ar: 'تقييم متجري التطبيقات',
      label_en: 'App store rating',
    },
    capabilities: {
      ar: ['مصادقة بيومترية آمنة', 'تحويلات مالية فورية', 'تحليلات إنفاق تفاعلية'],
      en: ['Biometric authentication', 'Instant money transfers', 'Interactive spending analytics'],
    },
  },
];

export const WORK_CATEGORIES = [
  'All',
  'AI Agents',
  'AI Solutions',
  'Web Applications',
  'Mobile Applications',
  'Data Analytics',
  'Business Automation',
] as const;

export const WORK_CATEGORY_AR: Record<string, string> = {
  All: 'الكل',
  'AI Agents': 'وكلاء AI',
  'AI Solutions': 'حلول AI',
  'Web Applications': 'تطبيقات الويب',
  'Mobile Applications': 'تطبيقات الجوال',
  'Data Analytics': 'تحليل البيانات',
  'Business Automation': 'أتمتة الأعمال',
};

export const WORK_TIMELINE = [
  {
    year: '2023',
    title_ar: 'تطبيقات FinTech للجوال',
    title_en: 'Mobile FinTech Launch',
    desc_ar: 'بناء تطبيق بنكي متعدد المنصات بمصادقة بيومترية وتحليلات إنفاق.',
    desc_en: 'Cross-platform banking companion with biometric auth and analytics.',
  },
  {
    year: '2024',
    title_ar: 'منصات التجارة، ERP وذكاء المستندات',
    title_en: 'Commerce, ERP & Legal RAG',
    desc_ar: 'توسّع نحو أسواق B2C، أتمتة الموارد البشرية، وأنظمة RAG بالعربية والإنجليزية.',
    desc_en: 'Scaled across B2C marketplaces, HR ERP automation, and bilingual RAG.',
  },
  {
    year: '2025',
    title_ar: 'وكلاء المبيعات وذكاء الأعمال التنبؤي',
    title_en: 'Autonomous Agents & Predictive BI',
    desc_ar: 'دمج وكلاء AI المستقلين مع لوحات KPI وتوقعات فورية للمؤسسات.',
    desc_en: 'Shipping autonomous sales agents and live predictive KPI dashboards.',
  },
];
