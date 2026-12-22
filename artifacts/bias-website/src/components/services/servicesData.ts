import type { TranslationKey } from '@/lib/i18n';

export type ServiceCategory = 'all' | 'ai-data' | 'web-mobile' | 'enterprise' | 'cloud-exp';

export type ServiceTone = 'cyan' | 'blue' | 'indigo' | 'teal' | 'sky';

export interface ServiceItem {
  id: string;
  num: string;
  category: Exclude<ServiceCategory, 'all'>;
  tone: ServiceTone;
  nameKey: TranslationKey;
  toolsKey: TranslationKey;
  pctKey: TranslationKey;
  pct: number; // e.g., 0.95 -> matches existing i18n svc*_pct
  filledSegments: number; // out of 5
  tags: string[];
  featured?: boolean;
  crossRoute: string;
  crossLabel: { ar: string; en: string };
  bestFit: { ar: string; en: string };
  deliverables: { ar: string[]; en: string[] };
}

export const SERVICE_CATEGORIES: Array<{
  id: ServiceCategory;
  label: { ar: string; en: string };
  short: { ar: string; en: string };
}> = [
  { id: 'all', label: { ar: 'جميع الخدمات', en: 'All Services' }, short: { ar: 'الكل', en: 'All' } },
  { id: 'ai-data', label: { ar: 'الذكاء الاصطناعي والبيانات', en: 'AI & Data' }, short: { ar: 'AI والبيانات', en: 'AI & Data' } },
  { id: 'web-mobile', label: { ar: 'الويب والجوال والتجارة', en: 'Web, Mobile & Commerce' }, short: { ar: 'ويب وجوال', en: 'Web & Mobile' } },
  { id: 'enterprise', label: { ar: 'الأنظمة والأتمتة', en: 'Systems & Automation' }, short: { ar: 'أنظمة وأتمتة', en: 'Systems' } },
  { id: 'cloud-exp', label: { ar: 'السحابة والأمان والتجربة', en: 'Cloud, Security & UX' }, short: { ar: 'سحابة وتجربة', en: 'Cloud & UX' } },
];

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: 'ai-solutions',
    num: '01',
    category: 'ai-data',
    tone: 'cyan',
    nameKey: 'svc1_name',
    toolsKey: 'svc1_tools',
    pctKey: 'svc1_pct',
    pct: 0.95,
    filledSegments: 5,
    tags: ['LLM', 'RAG', 'Computer Vision', 'NLP'],
    featured: true,
    crossRoute: '/ai-studio',
    crossLabel: { ar: 'زيارة Bias AI Studio', en: 'Visit Bias AI Studio' },
    bestFit: {
      ar: 'الشركات التي ترغب في توظيف بياناتها الداخلية لبناء ميزات ذكية أو نماذج مخصصة للإنتاج.',
      en: 'Teams ready to turn internal knowledge into production-grade AI capabilities and custom models.',
    },
    deliverables: {
      ar: [
        'تصميم وتجهيز مسار استرجاع RAG مرتبط بمستنداتك وبياناتك',
        'تخصيص ودمج نماذج LLM وNLP باللغتين العربية والإنجليزية',
        'طبقة تقييم ومراقبة جودة المخرجات قبل الإطلاق الرسمي',
      ],
      en: [
        'End-to-end RAG ingestion and retrieval architecture grounded in your docs',
        'Bilingual Arabic & English LLM / NLP model integration',
        'Evaluation guardrails and output quality checks before launch',
      ],
    },
  },
  {
    id: 'ai-agents',
    num: '02',
    category: 'ai-data',
    tone: 'teal',
    nameKey: 'svc2_name',
    toolsKey: 'svc2_tools',
    pctKey: 'svc2_pct',
    pct: 0.9,
    filledSegments: 5,
    tags: ['Agents', 'LangChain', 'AutoGPT', 'MCP'],
    crossRoute: '/ai-studio',
    crossLabel: { ar: 'تجربة وكلاء Bias AI', en: 'Try Bias AI Agents' },
    bestFit: {
      ar: 'الفرق التي تحتاج وكلاء مستقلين ينفذون مهاماً متعددة الخطوات ويتفاعلون مع أدوات الشركة.',
      en: 'Organizations automating multi-step operations with tool-calling AI agents.',
    },
    deliverables: {
      ar: [
        'وكلاء AI قادرون على استدعاء الأدوات والـ APIs وفق صلاحيات محددة',
        'ربط بروتوكولات MCP وتدفقات الذاكرة والسياق متعدد الجلسات',
        'سجلات متابعة واضحة وآليات مراجعة بشرية عند الحاجة',
      ],
      en: [
        'Scoped tool-calling AI agents integrated with internal APIs',
        'MCP tool bindings and multi-turn conversation memory',
        'Auditability logs and human-in-the-loop checkpoints',
      ],
    },
  },
  {
    id: 'web-apps',
    num: '03',
    category: 'web-mobile',
    tone: 'blue',
    nameKey: 'svc3_name',
    toolsKey: 'svc3_tools',
    pctKey: 'svc3_pct',
    pct: 0.95,
    filledSegments: 5,
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
    featured: true,
    crossRoute: '/work',
    crossLabel: { ar: 'مشاهدة مشاريع الويب', en: 'View Web Projects' },
    bestFit: {
      ar: 'المنتجات الرقمية والمنصات التفاعلية التي تحتاج أداءً عالياً وتجربة RTL/LTR متقنة.',
      en: 'Digital products and platforms demanding high speed, scalability, and native RTL/LTR polish.',
    },
    deliverables: {
      ar: [
        'واجهات React / Next.js سريعة ومتجاوبة مع الحاسوب والهاتف',
        'خلفية API منظمة وقاعدة بيانات PostgreSQL مهيأة للتوسع',
        'تهيئة SEO الأساسية وإعداد النشر السحابي الآمن',
      ],
      en: [
        'Responsive React / Next.js frontends tuned for performance',
        'Structured API layer and scalable PostgreSQL schema',
        'Foundational SEO and hardened cloud deployment setup',
      ],
    },
  },
  {
    id: 'mobile-apps',
    num: '04',
    category: 'web-mobile',
    tone: 'indigo',
    nameKey: 'svc4_name',
    toolsKey: 'svc4_tools',
    pctKey: 'svc4_pct',
    pct: 0.88,
    filledSegments: 4,
    tags: ['Flutter', 'React Native', 'iOS', 'Android'],
    crossRoute: '/work',
    crossLabel: { ar: 'مشاهدة تطبيقات الجوال', en: 'View Mobile Work' },
    bestFit: {
      ar: 'الخدمات التي تحتاج وجوداً سلساً وموحداً على متجري App Store وGoogle Play.',
      en: 'Consumer and business apps targeting both App Store and Google Play from a unified codebase.',
    },
    deliverables: {
      ar: [
        'تطبيق متعدد المنصات بواجهات سلسة ودعم كامل للعربية والإنجليزية',
        'إشعارات فورية ومصادقة آمنة وتكامل مع الخدمات الخلفية',
        'تجهيز ملفات البناء والنشر للمتاجر مع اختبار التوافق',
      ],
      en: [
        'Cross-platform iOS & Android app with smooth RTL/LTR UX',
        'Secure auth, push notifications, and backend API sync',
        'Store-ready builds with device compatibility QA',
      ],
    },
  },
  {
    id: 'data-analytics',
    num: '05',
    category: 'ai-data',
    tone: 'sky',
    nameKey: 'svc5_name',
    toolsKey: 'svc5_tools',
    pctKey: 'svc5_pct',
    pct: 0.92,
    filledSegments: 5,
    tags: ['Python', 'Pandas', 'Power BI', 'Tableau'],
    crossRoute: '/work',
    crossLabel: { ar: 'نماذج التحليلات والأعمال', en: 'Explore Analytics Work' },
    bestFit: {
      ar: 'الإدارات التي تعتمد على مصادر بيانات متفرقة وتحتاج رؤية تنفيذية واضحة وموحدة.',
      en: 'Leadership teams turning fragmented data sources into live executive visibility.',
    },
    deliverables: {
      ar: [
        'تنظيف وتوحيد مصادر البيانات وبناء نماذج تحليلية موثوقة',
        'لوحات Power BI أو Tableau تفاعلية مخصصة لمؤشرات عملك',
        'أتمتة تحديث التقارير الدورية وتوثيق تعريفات المؤشرات',
      ],
      en: [
        'Automated data cleaning, modeling, and source unification',
        'Interactive Power BI or Tableau KPI dashboards',
        'Scheduled reporting pipelines with documented metric definitions',
      ],
    },
  },
  {
    id: 'business-automation',
    num: '06',
    category: 'enterprise',
    tone: 'cyan',
    nameKey: 'svc6_name',
    toolsKey: 'svc6_tools',
    pctKey: 'svc6_pct',
    pct: 0.88,
    filledSegments: 4,
    tags: ['n8n', 'Zapier', 'RPA', 'APIs'],
    crossRoute: '/ai-studio',
    crossLabel: { ar: 'أتمتة مدعومة بالـ AI', en: 'AI-Powered Automation' },
    bestFit: {
      ar: 'العمليات المتكررة في المبيعات أو الدعم أو المحاسبة التي تستهلك وقت الفريق يومياً.',
      en: 'Operations teams removing manual copy-paste bottlenecks across sales, support, and back-office.',
    },
    deliverables: {
      ar: [
        'خريطة تدفقات عمل مؤتمتة عبر n8n أو Zapier أو APIs مخصصة',
        'ربط مباشر بين البريد، CRM، النماذج، وقواعد البيانات',
        'تنبيهات فورية عند الأخطاء لضمان استمرارية التشغيل',
      ],
      en: [
        'Automated workflows built with n8n, Zapier, or custom APIs',
        'Two-way sync across email, CRM, forms, and databases',
        'Error monitoring alerts for reliable unattended execution',
      ],
    },
  },
  {
    id: 'ui-ux-design',
    num: '07',
    category: 'cloud-exp',
    tone: 'indigo',
    nameKey: 'svc7_name',
    toolsKey: 'svc7_tools',
    pctKey: 'svc7_pct',
    pct: 0.85,
    filledSegments: 4,
    tags: ['Figma', 'Framer', 'Design Systems'],
    crossRoute: '/work',
    crossLabel: { ar: 'معاينة تجارب المستخدم', en: 'View Design Work' },
    bestFit: {
      ar: 'المنتجات الجديدة أو المنصات القائمة التي تسعى لرفع وضوح التجربة وتماسك الهوية البصرية.',
      en: 'New launches or existing products elevating usability, visual craft, and design consistency.',
    },
    deliverables: {
      ar: [
        'تصميم رحلات المستخدم ونماذج تفاعلية قابلة للاختبار في Figma',
        'نظام تصميم متكامل (ألوان، خطوط، مكونات) داعم للـ RTL/LTR',
        'ملفات تسليم هندسية منظمة تسرّع عملية البرمجة',
      ],
      en: [
        'User flows and interactive clickable prototypes in Figma',
        'Reusable bilingual RTL/LTR design system tokens & components',
        'Clean engineering handoff specs ready for implementation',
      ],
    },
  },
  {
    id: 'game-dev',
    num: '08',
    category: 'cloud-exp',
    tone: 'blue',
    nameKey: 'svc8_name',
    toolsKey: 'svc8_tools',
    pctKey: 'svc8_pct',
    pct: 0.8,
    filledSegments: 4,
    tags: ['Unity', 'Unreal', 'WebGL', 'Godot'],
    crossRoute: '/work',
    crossLabel: { ar: 'استعراض أعمالنا', en: 'Browse Our Work' },
    bestFit: {
      ar: 'المشاريع الترفيهية والتعليمية وتجارب الويب ثلاثية الأبعاد التفاعلية.',
      en: 'Interactive entertainment, serious educational titles, and browser-based 3D experiences.',
    },
    deliverables: {
      ar: [
        'نموذج أولي تفاعلي لاختبار ميكانيكيات اللعب والأداء مبكراً',
        'تطوير المشاهد والواجهات والفيزياء عبر المحرك الأنسب لمشروعك',
        'تحسين معدل الإطارات وتجهيز النسخ للمنصات المستهدفة',
      ],
      en: [
        'Playable prototype to validate core mechanics early',
        'Scene engineering, UI, and gameplay systems in the right engine',
        'Frame-rate optimization and target platform builds',
      ],
    },
  },
  {
    id: 'custom-saas',
    num: '09',
    category: 'enterprise',
    tone: 'cyan',
    nameKey: 'svc9_name',
    toolsKey: 'svc9_tools',
    pctKey: 'svc9_pct',
    pct: 0.9,
    filledSegments: 5,
    tags: ['Multi-tenant', 'Billing', 'Auth', 'APIs'],
    crossRoute: '/services',
    crossLabel: { ar: 'مقارنة الحلول الهندسية', en: 'Compare Tech Solutions' },
    bestFit: {
      ar: 'رواد الأعمال والشركات الساعية لإطلاق منتج اشتراكات (SaaS) قابل للنمو عالمياً.',
      en: 'Founders and enterprises launching subscription software built for multi-tenant scale.',
    },
    deliverables: {
      ar: [
        'معمارية Multi-tenant مع عزل بيانات العملاء وإدارة الصلاحيات',
        'نظام اشتراكات وفوترة ومصادقة مستخدمين آمنة',
        'لوحة إدارة متكاملة وتوثيق واضح لواجهات التكامل',
      ],
      en: [
        'Multi-tenant architecture with isolated workspaces and RBAC',
        'Subscription billing workflows and hardened authentication',
        'Admin operations console and documented API surface',
      ],
    },
  },
  {
    id: 'erp-crm',
    num: '10',
    category: 'enterprise',
    tone: 'teal',
    nameKey: 'svc10_name',
    toolsKey: 'svc10_tools',
    pctKey: 'svc10_pct',
    pct: 0.88,
    filledSegments: 4,
    tags: ['ERP', 'CRM', 'Odoo', 'SAP'],
    crossRoute: '/start-project',
    crossLabel: { ar: 'طلب دراسة نظام مؤسسي', en: 'Request Enterprise Discovery' },
    bestFit: {
      ar: 'المؤسسات المتنامية التي تحتاج ربط المبيعات والمخزون والموارد البشرية والمالية في نظام واحد.',
      en: 'Growing businesses unifying sales, inventory, HR, and finance under one operational core.',
    },
    deliverables: {
      ar: [
        'تحليل عمليات الأقسام وتخصيص وحدات Odoo / SAP أو أنظمة مخصصة',
        'نقل وتنظيف البيانات السابقة وربط الأنظمة المالية والتجارية',
        'تدريب الفريق الأساسي وتوثيق أدلة الاستخدام اليومي',
      ],
      en: [
        'Department workflow mapping and Odoo / SAP or custom module setup',
        'Legacy data migration and financial / commerce integration',
        'Core team onboarding and operational playbooks',
      ],
    },
  },
  {
    id: 'cloud-devops',
    num: '11',
    category: 'cloud-exp',
    tone: 'sky',
    nameKey: 'svc11_name',
    toolsKey: 'svc11_tools',
    pctKey: 'svc11_pct',
    pct: 0.9,
    filledSegments: 5,
    tags: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD'],
    crossRoute: '/start-project',
    crossLabel: { ar: 'تقييم البنية السحابية', en: 'Review Cloud Architecture' },
    bestFit: {
      ar: 'الفرق الهندسية التي تحتاج نشراً آلياً موثوقاً وبنية سحابية قابلة للتوسع دون توقف.',
      en: 'Engineering teams seeking automated CI/CD pipelines and resilient, auto-scaling cloud ops.',
    },
    deliverables: {
      ar: [
        'تجهيز الحاويات (Docker / Kubernetes) وبيئات التطوير والإنتاج',
        'خطوط CI/CD مؤتمتة للفحص والنشر والتراجع الآمن',
        'إعداد المراقبة والتنبيهات وإدارة الأسرار والنسخ الاحتياطي',
      ],
      en: [
        'Containerized Docker / Kubernetes staging and production stacks',
        'Automated CI/CD test, build, deploy, and rollback pipelines',
        'Observability, secret hygiene, and backup readiness',
      ],
    },
  },
  {
    id: 'cybersecurity',
    num: '12',
    category: 'cloud-exp',
    tone: 'teal',
    nameKey: 'svc12_name',
    toolsKey: 'svc12_tools',
    pctKey: 'svc12_pct',
    pct: 0.85,
    filledSegments: 4,
    tags: ['Pentesting', 'SIEM', 'Zero Trust', 'Encryption'],
    crossRoute: '/start-project',
    crossLabel: { ar: 'حجز مراجعة أمنية', en: 'Request Security Review' },
    bestFit: {
      ar: 'الأنظمة التي تعالج بيانات حساسة وتحتاج رفع جاهزيتها الأمنية وفق ممارسات موثقة.',
      en: 'Platforms handling sensitive data that require structured security hardening and audits.',
    },
    deliverables: {
      ar: [
        'مراجعة شاملة للثغرات وإعدادات المصادقة وحماية واجهات API',
        'تطبيق مبادئ Zero Trust وتشفير البيانات وأدوات المراقبة',
        'تقرير عملي مرتب حسب الأولوية مع خطوات المعالجة والتحقق',
      ],
      en: [
        'Structured vulnerability review across auth, APIs, and configs',
        'Zero Trust hardening, encryption policies, and monitoring setup',
        'Prioritized remediation report with verification checks',
      ],
    },
  },
  {
    id: 'api-development',
    num: '13',
    category: 'web-mobile',
    tone: 'sky',
    nameKey: 'svc13_name',
    toolsKey: 'svc13_tools',
    pctKey: 'svc13_pct',
    pct: 0.92,
    filledSegments: 5,
    tags: ['REST', 'GraphQL', 'gRPC', 'Webhooks'],
    crossRoute: '/work',
    crossLabel: { ar: 'شاهد تكاملاتنا', en: 'See Our Integrations' },
    bestFit: {
      ar: 'الشركات التي تحتاج طبقة ربط سريعة وموثوقة بين التطبيقات والخدمات الخارجية.',
      en: 'Products needing fast, well-documented integration layers connecting apps and partners.',
    },
    deliverables: {
      ar: [
        'تصميم عقود API نظيفة عبر REST أو GraphQL أو gRPC',
        'تحقق صارم من المدخلات، إدارة الصلاحيات، وحماية من الاستهلاك الزائد',
        'توثيق OpenAPI تفاعلي واختبارات تكامل واضحة',
      ],
      en: [
        'Clean, versioned REST, GraphQL, or gRPC API contracts',
        'Strict validation, authentication, and rate-limiting layers',
        'Interactive OpenAPI documentation and integration checks',
      ],
    },
  },
  {
    id: 'ecommerce',
    num: '14',
    category: 'web-mobile',
    tone: 'blue',
    nameKey: 'svc14_name',
    toolsKey: 'svc14_tools',
    pctKey: 'svc14_pct',
    pct: 0.9,
    filledSegments: 5,
    tags: ['Shopify', 'WooCommerce', 'Medusa', 'Payments'],
    crossRoute: '/marketing',
    crossLabel: { ar: 'تنمية المبيعات عبر Bias Marketing', en: 'Grow Sales with Bias Marketing' },
    bestFit: {
      ar: 'العلامات التجارية الراغبة في متجر إلكتروني سريع ومتكامل مع بوابات الدفع والشحن.',
      en: 'Brands launching fast online stores integrated with local payments, shipping, and analytics.',
    },
    deliverables: {
      ar: [
        'بناء أو تخصيص المتجر مع تجربة شراء سلسة على الهاتف',
        'تكامل بوابات الدفع، الشحن، إدارة المخزون، وتنبيهات الطلبات',
        'ربط تتبع التحويلات وتجهيز المتجر للتوسع التسويقي',
      ],
      en: [
        'Custom or headless storefront tuned for mobile checkout',
        'Payment gateways, shipping, inventory, and order notifications',
        'Analytics wiring ready for paid and organic growth campaigns',
      ],
    },
  },
  {
    id: 'custom-software',
    num: '15',
    category: 'enterprise',
    tone: 'indigo',
    nameKey: 'svc15_name',
    toolsKey: 'svc15_tools',
    pctKey: 'svc15_pct',
    pct: 0.93,
    filledSegments: 5,
    tags: ['Custom Software', 'Tailored Systems', 'Full-Stack'],
    featured: true,
    crossRoute: '/start-project',
    crossLabel: { ar: 'ناقش متطلباتك الخاصة', en: 'Discuss Your Custom Scope' },
    bestFit: {
      ar: 'المشاريع الفريدة التي لا تناسبها الحلول الجاهزة وتتطلب هندسة مصممة خصيصاً لها.',
      en: 'Unique business operations where off-the-shelf software falls short of your workflow.',
    },
    deliverables: {
      ar: [
        'ورشة تحليل لتحديد المتطلبات الدقيقة والمعمارية الأنسب',
        'تطوير مرحلي شفاف مع روابط معاينة حية ومراجعات مستمرة',
        'تسليم الكود والتوثيق الكامل وخطة الدعم والتوسع',
      ],
      en: [
        'Discovery architecture session to map exact operational needs',
        'Iterative sprints with live preview links and continuous feedback',
        'Full code handoff, documentation, and scaling roadmap',
      ],
    },
  },
];

export function splitServiceSummary(raw: string): string {
  const parts = raw.split('—');
  return parts.length > 1 ? parts.slice(1).join('—').trim() : raw;
}
