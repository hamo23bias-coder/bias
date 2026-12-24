export type MarketingPillarId = 'strategy' | 'content' | 'performance' | 'ai-tech';

export type MarketingIconName =
  | 'Compass'
  | 'Share2'
  | 'Megaphone'
  | 'Search'
  | 'PenTool'
  | 'Palette'
  | 'Clapperboard'
  | 'Mic'
  | 'Users'
  | 'Target'
  | 'BarChart3'
  | 'Bot';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface MarketingWorkflowStep {
  step: string;
  title: BilingualText;
  description: BilingualText;
}

export interface MarketingFaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface MarketingService {
  id: string;
  slug: string;
  index: string;
  pillar: MarketingPillarId;
  icon: MarketingIconName;
  image: string;
  title: BilingualText;
  tagline: BilingualText;
  shortDesc: BilingualText;
  idealFor: BilingualText;
  problemSolved: BilingualText;
  deliverables: {
    ar: string[];
    en: string[];
  };
  workflow: MarketingWorkflowStep[];
  benefits: {
    ar: string[];
    en: string[];
  };
  faq: MarketingFaqItem[];
}

export interface MarketingPillarMeta {
  id: MarketingPillarId;
  index: string;
  label: BilingualText;
  summary: BilingualText;
}

export interface CampaignTrackPreset {
  id: string;
  hashes: string[];
  defaultServiceSlug: string;
  eyebrow: BilingualText;
  headline: BilingualText;
  subheadline: BilingualText;
  chipLabel: BilingualText;
}

export interface ShowcaseSlide {
  id: string;
  index: string;
  serviceSlug: string;
  image: string;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  deliverables: {
    ar: string[];
    en: string[];
  };
  cadence: BilingualText;
}

export const MARKETING_CONTACT = {
  whatsappRaw: '201134223595',
  whatsappDisplay: '+20 113 422 3595',
  whatsappUrl: 'https://wa.me/201134223595',
  phoneUrl: 'tel:+201134223595',
  email: 'hello@wbias.com',
} as const;

export const MARKETING_PILLARS: MarketingPillarMeta[] = [
  {
    id: 'strategy',
    index: '01',
    label: { ar: 'الاستراتيجية والنمو', en: 'Strategy & Positioning' },
    summary: {
      ar: 'خارطة طريق تجارية تحدد الجمهور والرسالة وقنوات الاستحواذ ذات الأولوية.',
      en: 'Commercial roadmaps defining audience, positioning, and highest-leverage channels.',
    },
  },
  {
    id: 'content',
    index: '02',
    label: { ar: 'الإبداع والإنتاج الإعلامي', en: 'Creative, Content & Media' },
    summary: {
      ar: 'من الهوية البصرية وصناعة المحتوى حتى الفيديو والبودكاست وإدارة الحسابات.',
      en: 'From brand identity and editorial copy to short-form video, podcasts, and daily social presence.',
    },
  },
  {
    id: 'performance',
    index: '03',
    label: { ar: 'الأداء والحملات المدفوعة والبحث', en: 'Performance, SEO & Campaigns' },
    summary: {
      ar: 'جلب عملاء مؤهلين عبر الإعلانات الممولة، محركات البحث، والمؤثرين وإدارة الحملات.',
      en: 'Qualified demand generation across paid media, organic search, creators, and integrated campaigns.',
    },
  },
  {
    id: 'ai-tech',
    index: '04',
    label: { ar: 'البيانات والذكاء الاصطناعي للتسويق', en: 'Marketing Analytics & AI' },
    summary: {
      ar: 'ربط التسويق مباشرة ببنية Bias.tech الهندسية عبر القياس الدقيق والأتمتة الذكية.',
      en: 'Direct integration with Bias.tech engineering for clean attribution and AI workflow automation.',
    },
  },
];

export const CAMPAIGN_TRACKS: CampaignTrackPreset[] = [
  {
    id: 'growth',
    hashes: ['', 'growth', 'strategy'],
    defaultServiceSlug: 'marketing-strategy',
    chipLabel: { ar: 'نمو شامل', en: 'Full Growth' },
    eyebrow: {
      ar: 'قسم التسويق الرقمي في Bias.tech',
      en: 'The Digital Marketing Division of Bias.tech',
    },
    headline: {
      ar: 'نحوّل ميزانيتك التسويقية إلى نظام استحواذ ونمو قابل للقياس.',
      en: 'Turn Your Marketing Spend Into a Measurable Acquisition System.',
    },
    subheadline: {
      ar: 'نجمع بين الاستراتيجية، الإبداع الإنتاجي، الحملات الممولة، وأتمتة الذكاء الاصطناعي من Bias.tech لنبني لعلامتك مسار عملاء واضح من الانطباع الأول حتى الإغلاق.',
      en: 'We unite strategy, creative production, paid acquisition, and Bias.tech AI automation to build a clear customer journey from first impression to closed revenue.',
    },
  },
  {
    id: 'social',
    hashes: ['ar-social', 'social'],
    defaultServiceSlug: 'social-media-management',
    chipLabel: { ar: 'السوشيال ميديا والمحتوى', en: 'Social & Content' },
    eyebrow: {
      ar: 'مسار السوشيال ميديا والإنتاج الإبداعي',
      en: 'Social Presence & Creative Production Track',
    },
    headline: {
      ar: 'حضور رقمي متسق يحوّل المتابعين إلى استفسارات ومبيعات فعلية.',
      en: 'Consistent Social Presence Built to Turn Attention Into Real Inquiries.',
    },
    subheadline: {
      ar: 'إدارة تحريرية يومية، تصميم بصري متكامل، وفيديوهات قصيرة مبنية على خطة محتوى واضحة تخدم أهداف البيع وليس التفاعل الشكلي فقط.',
      en: 'Structured editorial calendars, cohesive art direction, and short-form video designed around commercial pipeline rather than vanity likes.',
    },
  },
  {
    id: 'ads',
    hashes: ['ar-ads', 'ads', 'paid'],
    defaultServiceSlug: 'paid-advertising',
    chipLabel: { ar: 'الإعلانات الممولة', en: 'Paid Ads' },
    eyebrow: {
      ar: 'مسار الاستحواذ السريع والإعلانات الممولة',
      en: 'Performance Media & Paid Acquisition Track',
    },
    headline: {
      ar: 'حملات ممولة بدقة استهداف عالية وربط مباشر بصفحات هبوط مخصصة.',
      en: 'Precision Paid Media Paired With Conversion-Engineered Landing Pages.',
    },
    subheadline: {
      ar: 'نُصمّم هيكل الحملات على Meta وGoogle وTikTok وLinkedIn مع اختبار مستمر للرسائل الإعلانية وتتبع تحويلات نظيف يوضّح تكلفة كل عميل محتمل.',
      en: 'Structured campaign architecture across Meta, Google, TikTok, and LinkedIn with continuous creative testing and clean conversion tracking.',
    },
  },
  {
    id: 'seo',
    hashes: ['ar-seo', 'seo'],
    defaultServiceSlug: 'seo-optimization',
    chipLabel: { ar: 'تحسين محركات البحث', en: 'SEO' },
    eyebrow: {
      ar: 'مسار النمو العضوي ومحركات البحث',
      en: 'Technical SEO & Organic Demand Track',
    },
    headline: {
      ar: 'تصدر نتائج البحث عندما يبحث عميلك عن خدمتك بقصد شراء حقيقي.',
      en: 'Capture High-Intent Search Demand With Technical SEO & Authority Content.',
    },
    subheadline: {
      ar: 'تدقيق تقني كامل لموقعك، هيكلة صفحات الخدمات، وبناء محتوى عربي وإنجليزي متوافق مع محركات البحث بمشاركة فريق هندسة الويب في Bias.tech.',
      en: 'Technical site audits, commercial service-page architecture, and bilingual search content built alongside Bias.tech web engineers.',
    },
  },
  {
    id: 'ai',
    hashes: ['ar-ai', 'ai', 'automation'],
    defaultServiceSlug: 'ai-marketing-automation',
    chipLabel: { ar: 'تسويق الذكاء الاصطناعي', en: 'AI Marketing' },
    eyebrow: {
      ar: 'ميزة Bias الفريدة — التسويق المدعوم بالذكاء الاصطناعي',
      en: 'The Bias Advantage — AI Marketing & Automation',
    },
    headline: {
      ar: 'أتمتة رحلة العميل وتأهيل الطلبات بالذكاء الاصطناعي على مدار الساعة.',
      en: 'Automate Lead Qualification & Customer Journeys With Custom AI.',
    },
    subheadline: {
      ar: 'بصفتنا ذراع التسويق داخل شركة تقنية وذكاء اصطناعي، نربط حملاتك مباشرة بمساعدات تأهيل ذكية، وتدفقات CRM، ولوحات متابعة فورية.',
      en: 'As the marketing arm inside a software and AI firm, we connect your campaigns directly to AI lead qualification, CRM routing, and live reporting.',
    },
  },
];

export const MARKETING_SERVICES: MarketingService[] = [
  {
    id: 'srv-01',
    slug: 'marketing-strategy',
    index: '01',
    pillar: 'strategy',
    icon: 'Compass',
    image: 'marketing/hero-studio.webp',
    title: { ar: 'استراتيجية التسويق', en: 'Marketing Strategy' },
    tagline: {
      ar: 'خطة واضحة تربط تموضع العلامة بميزانية القنوات وأهداف المبيعات',
      en: 'A clear commercial blueprint linking brand positioning, channel mix, and sales targets',
    },
    shortDesc: {
      ar: 'تشخيص السوق والمنافسين، تعريف شرائح العملاء المثالية، وبناء خطة تنفيذ رباعية متكاملة.',
      en: 'Market and competitor diagnostics, ideal customer profiling, and an actionable quarterly execution roadmap.',
    },
    idealFor: {
      ar: 'الشركات الناشئة والمتوسطة التي تطلق منتجاً جديداً أو تعيد تنظيم إنفاقها التسويقي.',
      en: 'Growth-stage startups and mid-market firms launching new offers or restructuring marketing spend.',
    },
    problemSolved: {
      ar: 'تشتت الإنفاق على قنوات غير مترابطة وغياب رسالة تسويقية واضحة تميّز الشركة عن المنافسين.',
      en: 'Eliminates fragmented ad spend and unclear messaging by aligning every channel behind one commercial thesis.',
    },
    deliverables: {
      ar: [
        'وثيقة تحليل السوق والمنافسين ونقاط التمايز التنافسية',
        'تحديد شخصيات المشترين (ICP) ورسائل الإقناع لكل شريحة',
        'هيكلة قمع الاستحواذ (Funnel Architecture) وتوزيع الميزانية',
        'خطة عمل تشغيلية لـ 90 يوماً مع مؤشرات قياس واضحة',
      ],
      en: [
        'Market, competitor, and positioning gap assessment',
        'Ideal Customer Profiles (ICP) and tailored messaging matrix',
        'Full-funnel channel architecture and budget allocation model',
        '90-day execution roadmap with clear KPI definitions',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'التشخيص والمراجعة', en: 'Discovery & Audit' },
        description: { ar: 'تحليل المنتج، هوامش الربح، البيانات المتاحة، وحضور المنافسين.', en: 'Review unit economics, existing analytics, and competitive landscape.' },
      },
      {
        step: '02',
        title: { ar: 'صياغة التموضع', en: 'Positioning & Messaging' },
        description: { ar: 'تحديد العرض القيمي والزوايا البيعية لكل فئة مستهدفة.', en: 'Define core value propositions and conversion angles per segment.' },
      },
      {
        step: '03',
        title: { ar: 'هيكلة القنوات', en: 'Channel & Funnel Blueprint' },
        description: { ar: 'اختيار القنوات الأنسب وتحديد مسار التحويل والقياس.', en: 'Select priority acquisition channels and map conversion tracking.' },
      },
      {
        step: '04',
        title: { ar: 'التسليم والتفعيل', en: 'Roadmap Handover' },
        description: { ar: 'تسليم الخطة جاهزة للتنفيذ عبر فريقك أو عبر فريق Bias Marketing.', en: 'Deliver execution-ready playbook for internal teams or Bias execution.' },
      },
    ],
    benefits: {
      ar: [
        'توجيه الميزانية نحو القنوات الأقرب لتحقيق عائد فعلي',
        'توحيد نبرة الخطاب بين المبيعات والتسويق والموقع الإلكتروني',
        'تقليل التجارب العشوائية قبل إطلاق الحملات المدفوعة',
      ],
      en: [
        'Concentrates spend on channels aligned with buyer behavior',
        'Unifies messaging across sales teams, campaigns, and landing pages',
        'Prevents costly trial-and-error before scaling paid media',
      ],
    },
    faq: [
      {
        question: { ar: 'كم يستغرق إعداد استراتيجية التسويق؟', en: 'How long does a marketing strategy take?' },
        answer: { ar: 'عادةً من 10 إلى 14 يوم عمل من جلسة الانطلاق حتى تسليم خارطة الـ 90 يوماً.', en: 'Typically 10 to 14 business days from kickoff to the full 90-day roadmap delivery.' },
      },
      {
        question: { ar: 'هل يمكن تنفيذ الخطة معكم مباشرة بعد انتهائها؟', en: 'Can Bias Marketing execute the strategy afterward?' },
        answer: { ar: 'نعم، تُصمم الخطة لتعمل بسلاسة مع باقاتنا الشهرية في المحتوى والإعلانات والـ SEO.', en: 'Yes. The blueprint transitions directly into our monthly creative, paid media, SEO, and AI retainers.' },
      },
      {
        question: { ar: 'هل تشمل الاستراتيجية السوقين العربي والإنجليزي؟', en: 'Does it cover both Arabic and English markets?' },
        answer: { ar: 'بكل تأكيد، نبني استراتيجيات مخصصة لأسواق الخليج ومصر والسودان والأسواق العالمية.', en: 'Yes, we build tailored strategies for GCC, Egypt, Sudan, and international markets.' },
      },
    ],
  },
  {
    id: 'srv-02',
    slug: 'social-media-management',
    index: '02',
    pillar: 'content',
    icon: 'Share2',
    image: 'marketing/social-studio.webp',
    title: { ar: 'إدارة منصات التواصل الاجتماعي', en: 'Social Media Management' },
    tagline: {
      ar: 'إدارة تحريرية وبصرية متسقة تحوّل الحسابات إلى واجهة ثقة وطلب مستمر',
      en: 'Structured editorial and visual management that builds trust and inbound demand',
    },
    shortDesc: {
      ar: 'تخطيط المحتوى الشهري، كتابة النصوص، التصميم، النشر المجدول، وإدارة التفاعل عبر المنصات الأساسية.',
      en: 'Monthly content calendars, copywriting, visual production, scheduling, and community moderation.',
    },
    idealFor: {
      ar: 'العلامات التجارية والشركات الخدمية التي تحتاج حضوراً احترافياً يومياً دون بناء فريق داخلي كامل.',
      en: 'Brands and service firms seeking consistent daily presence without hiring an entire in-house media desk.',
    },
    problemSolved: {
      ar: 'انقطاع النشر أو عشوائية المنشورات التي تُضعف الثقة بالعلامة أمام العملاء المحتملين.',
      en: 'Solves inconsistent posting and disjointed visuals that erode credibility with prospective buyers.',
    },
    deliverables: {
      ar: [
        'تقويم محتوى شهري موزع حسب ركائز العلامة وأهداف التحويل',
        'تصاميم منشورات ثابتة وكاروسيل ومقاطع قصيرة متوافقة مع الهوية',
        'نصوص تسويقية بالعربية أو الإنجليزية مع دعوات إجراء واضحة',
        'تقرير أداء شهري يلخص نمو الوصول، التفاعل، والنقرات نحو الاستشارة',
      ],
      en: [
        'Monthly content calendar structured across core brand pillars',
        'On-brand static posts, carousels, and short-form social reels',
        'Bilingual Arabic/English captions with clear conversion prompts',
        'Monthly performance report covering reach, engagement, and link clicks',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'ضبط الصوت والهوية', en: 'Tone & Grid Alignment' },
        description: { ar: 'مراجعة الحسابات الحالية وتوحيد القوالب البصرية ونبرة الكتابة.', en: 'Audit current profiles and establish consistent visual templates and voice.' },
      },
      {
        step: '02',
        title: { ar: 'التقويم الشهري', en: 'Monthly Calendar' },
        description: { ar: 'إعداد خطة المواضيع والزوايا والموافقة المسبقة قبل الإنتاج.', en: 'Build topic angles and obtain approval prior to full production.' },
      },
      {
        step: '03',
        title: { ar: 'الإنتاج والنشر', en: 'Production & Publishing' },
        description: { ar: 'تنفيذ التصاميم والمونتاج والجدولة في أوقات الذروة المستهدفة.', en: 'Design, edit, and publish across Instagram, LinkedIn, X, and TikTok.' },
      },
      {
        step: '04',
        title: { ar: 'المراجعة والتحسين', en: 'Monthly Optimization' },
        description: { ar: 'قراءة بيانات كل صيغة محتوى لتعزيز الأنواع الأعلى استجابة.', en: 'Analyze format-level performance to double down on what converts.' },
      },
    ],
    benefits: {
      ar: [
        'حضور بصري متماسك يرفع قيمة العلامة عند زيارة العميل للملف الشخصي',
        'توفير وقت الإدارة عبر دورة اعتماد شهرية منظمة',
        'ربط المحتوى العضوي مباشرة بحملات الإعلانات وإعادة الاستهداف',
      ],
      en: [
        'Cohesive visual presence that validates your brand when prospects inspect profiles',
        'Saves founder and team hours through one organized monthly approval cycle',
        'Feeds high-performing organic posts directly into retargeting ad pools',
      ],
    },
    faq: [
      {
        question: { ar: 'ما المنصات التي تشملها الإدارة؟', en: 'Which platforms do you manage?' },
        answer: { ar: 'ندير Instagram وLinkedIn وTikTok وX وFacebook وYouTube Shorts حسب تمركز جمهورك.', en: 'We manage Instagram, LinkedIn, TikTok, X, Facebook, and YouTube Shorts based on audience fit.' },
      },
      {
        question: { ar: 'هل نراجع المحتوى قبل نشره؟', en: 'Do we approve content before publishing?' },
        answer: { ar: 'نعم، تُرفع الخطة والتصاميم للاعتماد المسبق قبل النشر لضمان التطابق الكامل مع علامتك.', en: 'Yes, every monthly batch goes through client sign-off before scheduling.' },
      },
      {
        question: { ar: 'هل يشمل ذلك الرد على الرسائل والتعليقات؟', en: 'Is community management included?' },
        answer: { ar: 'نعم، نغطي التفاعل الأساسي وتوجيه استفسارات المبيعات، ويمكن دمج ردود آلية ذكية عند الطلب.', en: 'Yes, we handle standard moderation and lead routing, with optional AI instant-response integration.' },
      },
    ],
  },
  {
    id: 'srv-03',
    slug: 'paid-advertising',
    index: '03',
    pillar: 'performance',
    icon: 'Megaphone',
    image: 'marketing/paid-ads.webp',
    title: { ar: 'الإعلانات الممولة', en: 'Paid Advertising' },
    tagline: {
      ar: 'حملات أداء عبر Meta وGoogle وTikTok وLinkedIn مبنية على تتبع تحويلات نظيف',
      en: 'Performance campaigns across Meta, Google, TikTok & LinkedIn built on clean conversion tracking',
    },
    shortDesc: {
      ar: 'بناء وهيكلة الحملات الإعلانية، اختبار التصاميم والرسائل، وإدارة الميزانية لتقليل تكلفة الاستحواذ.',
      en: 'Campaign architecture, creative variation testing, and bid management focused on qualified leads and sales.',
    },
    idealFor: {
      ar: 'الأعمال الجاهزة لاستقبال عملاء جدد فوراً عبر استمارات الطلب، الواتساب، أو المتاجر الإلكترونية.',
      en: 'Businesses ready for immediate qualified lead flow via forms, WhatsApp funnels, or e-commerce checkout.',
    },
    problemSolved: {
      ar: 'هدر الميزانيات في حملات تعزيز منشورات عشوائية بدون بكسل صحيح أو صفحات هبوط مهيأة للتحويل.',
      en: 'Stops wasted budget from unstructured boost posts lacking pixel accuracy or conversion-ready landing flows.',
    },
    deliverables: {
      ar: [
        'مراجعة أو تأسيس حسابات الإعلانات والبكسل وGoogle Tag Manager',
        'تقسيم الحملات إلى مراحل (استكشاف، إعادة استهداف، تحويل مباشر)',
        'نصوص وإبداعات إعلانية متعددة الزوايا لاختبار الأفضل أداءً',
        'متابعة أسبوعية وتقرير واضح لتكلفة العميل المحتمل (CPL/CPA)',
      ],
      en: [
        'Ad account audit/setup with Meta Pixel, CAPI, Google Tag Manager & GA4',
        'Structured funnel tiers covering prospecting, retargeting, and conversion',
        'Multi-angle ad copy and creative test matrices',
        'Weekly pacing optimizations and transparent CPL/CPA reporting',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'ضبط التتبع والقياس', en: 'Tracking & Pixel Audit' },
        description: { ar: 'التأكد من قياس كل طلب أو مكالمة أو عملية شراء بدقة قبل إطلاق الصرف.', en: 'Verify every form, WhatsApp click, and purchase event fires cleanly before launch.' },
      },
      {
        step: '02',
        title: { ar: 'بناء الإبداع والجمهور', en: 'Creative & Audience Matrix' },
        description: { ar: 'تجهيز الرسائل الإعلانية وشرائح الاستهداف على المنصات المختارة.', en: 'Prepare modular hooks, visuals, and segmented audiences per platform.' },
      },
      {
        step: '03',
        title: { ar: 'الإطلاق والاختبار', en: 'Launch & A/B Testing' },
        description: { ar: 'تشغيل اختبارات منظمة للعناوين والتصاميم خلال الأسبوعين الأولين.', en: 'Run disciplined split tests across hooks, visuals, and landing destinations.' },
      },
      {
        step: '04',
        title: { ar: 'التحسين والتوسع', en: 'Efficiency Scaling' },
        description: { ar: 'إعادة توزيع الميزانية على المجموعات الأعلى جودة في العملاء والمبيعات.', en: 'Reallocate budget toward proven ad sets with the highest lead quality.' },
      },
    ],
    benefits: {
      ar: [
        'تدفق أسرع للعملاء المحتملين منذ الأسابيع الأولى للتشغيل',
        'شفافية كاملة في الأرقام لأن الحساب الإعلاني يبقى مملوكاً لك',
        'إمكانية بناء صفحات هبوط سريعة بواسطة فريق هندسة الويب في Bias',
      ],
      en: [
        'Faster pipeline velocity from the first weeks of active flight',
        'Full transparency—you retain 100% ownership of ad accounts and historical data',
        'Seamless pairing with high-speed landing pages built by Bias engineers',
      ],
    },
    faq: [
      {
        question: { ar: 'هل الميزانية الإعلانية مشمولة في رسوم الإدارة؟', en: 'Is ad spend included in the management fee?' },
        answer: { ar: 'تُدفع الميزانية الإعلانية مباشرة من بطاقتك للمنصات (Meta/Google)، بينما تُحسب رسومنا مقابل الإدارة والإبداع.', en: 'Media spend is billed directly by the ad platforms to your card; our fee covers strategy, setup, creative, and optimization.' },
      },
      {
        question: { ar: 'ما الحد الأدنى الموصى به للبدء؟', en: 'What starting ad budget do you recommend?' },
        answer: { ar: 'يعتمد على السوق والمنافسة، ونوضح لك في جلسة التشخيص الحد الواقعي الذي يكفي للاختبار والتعلم.', en: 'It depends on industry competition; during discovery we model a realistic test budget before you commit.' },
      },
      {
        question: { ar: 'هل تصممون الإعلانات والصفحات الهبوطية أيضاً؟', en: 'Do you also produce the ad creatives and landing pages?' },
        answer: { ar: 'نعم، نوفر التصميم والمونتاج الإعلاني، كما نبني صفحات هبوط مخصصة عند الحاجة.', en: 'Yes, we produce the ad visuals/videos and can build dedicated conversion landing pages.' },
      },
    ],
  },
  {
    id: 'srv-04',
    slug: 'seo-optimization',
    index: '04',
    pillar: 'performance',
    icon: 'Search',
    image: 'marketing/seo-growth.webp',
    title: { ar: 'تحسين محركات البحث (SEO)', en: 'Search Engine Optimization (SEO)' },
    tagline: {
      ar: 'بناء حضور عضوي مستدام في نتائج بحث Google يجمع الدقة التقنية وقوة المحتوى',
      en: 'Sustainable organic visibility combining technical architecture and search-intent content',
    },
    shortDesc: {
      ar: 'التدقيق التقني، دراسة الكلمات المفتاحية التجارية، تحسين صفحات الموقع، وبناء محتوى يجلب زيارات عالية القصد.',
      en: 'Technical site audits, commercial keyword mapping, on-page optimization, and authoritative search content.',
    },
    idealFor: {
      ar: 'الشركات التي ترغب في تقليل الاعتماد الكلي على الإعلانات الممولة وبناء أصل تسويقي طويل الأمد.',
      en: 'Businesses aiming to reduce long-term CAC by building an evergreen organic search asset.',
    },
    problemSolved: {
      ar: 'مواقع جميلة شكلياً لكنها غائبة عن نتائج البحث أو تعاني من مشاكل سرعة وفهرسة وضعف هيكلة المحتوى.',
      en: 'Fixes slow, poorly indexed websites missing high-intent buyer searches.',
    },
    deliverables: {
      ar: [
        'تدقيق SEO تقني شامل (Core Web Vitals، الفهرسة، الخرائط، والبيانات المنظمة)',
        'خريطة كلمات مفتاحية مقسمة حسب نية البحث (تجاري ومعلوماتي)',
        'تحسين صفحات الخدمات والعناوين والوصف التعريفي والروابط الداخلية',
        'خطة مقالات وصفحات مستهدفة باللغتين العربية والإنجليزية',
      ],
      en: [
        'Full technical audit (Core Web Vitals, crawlability, schema markup, sitemaps)',
        'Intent-mapped keyword strategy covering commercial and informational queries',
        'On-page optimization of service pages, headings, metadata, and internal links',
        'Editorial search content briefs and optimization in Arabic and English',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'التدقيق التقني', en: 'Technical Crawl & Audit' },
        description: { ar: 'فحص البنية البرمجية وسرعة التحميل وأخطاء الأرشفة عبر Search Console.', en: 'Inspect crawl health, speed bottlenecks, and indexation gaps via Search Console.' },
      },
      {
        step: '02',
        title: { ar: 'بحث الكلمات المفتاحية', en: 'Keyword & Intent Mapping' },
        description: { ar: 'تحديد الكلمات التي يبحث بها عملاؤك في الأسواق المستهدفة.', en: 'Map commercial queries your buyers actually type across target regions.' },
      },
      {
        step: '03',
        title: { ar: 'التنفيذ على الصفحات', en: 'On-Page & Content Sprint' },
        description: { ar: 'تحديث الصفحات الأساسية وإضافة صفحات ومقالات متخصصة.', en: 'Refine key landing pages and publish structured authority content.' },
      },
      {
        step: '04',
        title: { ar: 'القياس والتوسع', en: 'Rank & Conversion Tracking' },
        description: { ar: 'متابعة تطور الظهور والنقرات وتأثيرها على الاستفسارات شهرياً.', en: 'Monitor impressions, rankings, and organic lead conversions monthly.' },
      },
    ],
    benefits: {
      ar: [
        'تنفيذ التعديلات التقنية بسلاسة بفضل تكاملنا مع مطوري Bias.tech',
        'زيارات عضوية مستمرة لا تتوقف بمجرد إيقاف ميزانية الإعلان اليومية',
        'رفع جودة وسرعة تجربة المستخدم على الجوال وسطح المكتب',
      ],
      en: [
        'Technical fixes shipped directly without friction thanks to Bias.tech engineering synergy',
        'Compounding organic traffic that keeps working beyond daily ad budgets',
        'Better mobile speed and clarity for every visitor landing on your site',
      ],
    },
    faq: [
      {
        question: { ar: 'متى تبدأ نتائج الـ SEO بالظهور؟', en: 'How soon do SEO improvements show results?' },
        answer: { ar: 'تظهر التحسينات التقنية وفهرسة الصفحات خلال أسابيع، بينما يتصاعد النمو العضوي عادةً خلال 3 إلى 6 أشهر.', en: 'Technical fixes reflect within weeks; meaningful organic ranking growth typically compounds over 3 to 6 months.' },
      },
      {
        question: { ar: 'هل تعملون على SEO العربي والإنجليزي؟', en: 'Do you optimize Arabic and English websites?' },
        answer: { ar: 'نعم، مع ضبط إعدادات اللغة والاتجاه (hreflang وRTL) لضمان أرشفة سليمة للنسختين.', en: 'Yes, including proper bilingual hreflang and RTL technical markup.' },
      },
      {
        question: { ar: 'هل تديرون أيضاً صفحات الهبوط البطيئة على مواقع قديمة؟', en: 'Can you help if our current website is slow?' },
        answer: { ar: 'نعم، فريق الويب في Bias يستطيع تسريع موقعك الحالي أو إعادة بناء صفحات الأداء الأساسية.', en: 'Yes—our Bias engineering team can optimize your existing stack or rebuild bottleneck templates.' },
      },
    ],
  },
  {
    id: 'srv-05',
    slug: 'content-creation',
    index: '05',
    pillar: 'content',
    icon: 'PenTool',
    image: 'marketing/brand-identity.webp',
    title: { ar: 'صناعة المحتوى', en: 'Content Creation' },
    tagline: {
      ar: 'محتوى تحريري وتسويقي يفسّر قيمة منتجك بلغة عميلك دون حشو أو عبارات مكررة',
      en: 'Editorial and conversion copy that articulates product value clearly without generic filler',
    },
    shortDesc: {
      ar: 'كتابة نصوص المواقع، صفحات الهبوط، سكريبتات الفيديو، المقالات المتخصصة، ورسائل البريد.',
      en: 'Website messaging, landing page copy, video scripts, thought-leadership articles, and email sequences.',
    },
    idealFor: {
      ar: 'الشركات التقنية والخدمية التي تمتلك منتجاً قوياً وتواجه صعوبة في تبسيط شرحه للعملاء.',
      en: 'Tech, SaaS, and B2B/B2C companies whose product strength isn’t reflected clearly in their copy.',
    },
    problemSolved: {
      ar: 'نصوص عامة ومبهمة تجعل الزائر يغادر الصفحة خلال ثوانٍ دون أن يفهم ماذا تقدم ولماذا يختارك.',
      en: 'Replaces vague boilerplate text with specific, persuasive messaging that guides buyer action.',
    },
    deliverables: {
      ar: [
        'دليل نبرة الخطاب (Brand Voice Guide) بالعربية والإنجليزية',
        'نصوص صفحات الموقع وصفحات الهبوط البيعية',
        'سيناريوهات ريلز وإعلانات فيديو مصممة لجذب الانتباه في أول 3 ثوانٍ',
        'محتوى نشرات بريدية أو مقالات متخصصة لبناء الثقة',
      ],
      en: [
        'Bilingual Brand Voice & Messaging Playbook',
        'Website and conversion landing page copywriting',
        'Hook-driven short-form video and commercial ad scripts',
        'Email lifecycle sequences and authority articles',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'مقابلة الاستخلاص', en: 'Messaging Extraction' },
        description: { ar: 'فهم المنتج، اعتراضات العملاء المتكررة، وأسلوب حديث فريق المبيعات.', en: 'Interview stakeholders to uncover real customer objections and differentiators.' },
      },
      {
        step: '02',
        title: { ar: 'بناء الإطار', en: 'Messaging Framework' },
        description: { ar: 'صياغة العناوين الرئيسية والرسائل المساندة وأساليب الإقناع.', en: 'Draft headline hierarchies, value pillars, and objection-handling copy.' },
      },
      {
        step: '03',
        title: { ar: 'الكتابة والمراجعة', en: 'Drafting & Refinement' },
        description: { ar: 'كتابة النسخ النهائية مع مراجعتها لغوياً وتسويقياً.', en: 'Write polished Arabic/English copy calibrated to your target dialect and market.' },
      },
      {
        step: '04',
        title: { ar: 'الجاهزية للنشر', en: 'Multi-Format Delivery' },
        description: { ar: 'تسليم النصوص مهيأة للتصميم والموقع وحملات الإعلانات.', en: 'Deliver structured copy ready for design layouts, web builds, and media buying.' },
      },
    ],
    benefits: {
      ar: [
        'نصوص عربية طبيعية واحترافية غير مترجمة آلياً',
        'رفع وضوح العرض القيمي وتحسين معدل التحويل في صفحات الهبوط',
        'تزويد فرق التصميم والفيديو بنصوص واضحة ومختصرة',
      ],
      en: [
        'Native-quality Arabic and English writing—never stiff machine translation',
        'Sharper value clarity that lifts landing page comprehension',
        'Gives designers and video editors concise, structured creative scripts',
      ],
    },
    faq: [
      {
        question: { ar: 'هل تكتبون باللهجات المحلية أم بالفصحى البيضاء؟', en: 'Do you write in Modern Standard Arabic or regional dialects?' },
        answer: { ar: 'نختار الأسلوب الأنسب لجمهورك — فصحى عصرية واضحة للشركات والمواقع، أو لهجة خليجية/مصرية طبيعية عند الحاجة في الحملات الاجتماعية.', en: 'We tailor register to your audience: crisp modern Arabic for corporate/web, and natural regional tone for social reels where appropriate.' },
      },
      {
        question: { ar: 'هل يمكنكم إعادة كتابة محتوى موقعنا الحالي؟', en: 'Can you rewrite our existing website copy?' },
        answer: { ar: 'نعم، ونقترح أيضاً تعديلات هيكلية على الصفحة لتحسين تدفق القراءة والتحويل.', en: 'Yes, along with page-flow recommendations to improve conversion readability.' },
      },
      {
        question: { ar: 'كيف تتأكدون من دقة المصطلحات التقنية أو المتخصصة؟', en: 'How do you handle technical or specialized B2B industries?' },
        answer: { ar: 'يعمل كتابنا جنباً إلى جنب مع مهندسي ومحللي Bias لضمان دقة كل مصطلح.', en: 'Our writers collaborate directly with Bias domain engineers and strategists for technical accuracy.' },
      },
    ],
  },
  {
    id: 'srv-06',
    slug: 'graphic-design-branding',
    index: '06',
    pillar: 'content',
    icon: 'Palette',
    image: 'marketing/brand-identity.webp',
    title: { ar: 'التصميم الجرافيكي والهوية البصرية', en: 'Graphic Design & Branding' },
    tagline: {
      ar: 'أنظمة بصرية حديثة تجعل علامتك مألوفة ومميزة عبر كل شاشة ومطبوعة',
      en: 'Modern visual identity systems built to stay distinctive across every screen and touchpoint',
    },
    shortDesc: {
      ar: 'تصميم الشعارات، أنظمة الهوية البصرية الكاملة، قوالب السوشيال ميديا، والملفات التعريفية للشركات.',
      en: 'Logo architecture, complete visual brand guidelines, social design systems, and company decks.',
    },
    idealFor: {
      ar: 'الشركات الجديدة أو العلامات القائمة التي لم تعد هويتها البصرية تعبّر عن مستواها الفعلي.',
      en: 'New ventures or growing brands whose visuals no longer reflect the caliber of their service.',
    },
    problemSolved: {
      ar: 'مظهر بصري قديم أو غير موحد يجعل العلامة تبدو أقل احترافية مقارنة بمنافسيها في السوق.',
      en: 'Eliminates inconsistent, dated visuals that make strong businesses look amateur online.',
    },
    deliverables: {
      ar: [
        'تصميم الشعار الأساسي ونسخه المتجاوبة (أفقي، أيقونة، أحادي اللون)',
        'دليل الهوية البصرية (Brand Book): الألوان، الخطوط، والشبكة التصميمية',
        'حزمة قوالب جاهزة للسوشيال ميديا والإعلانات',
        'تصميم ملف تعريفي للشركة (Company Profile / Pitch Deck)',
      ],
      en: [
        'Primary logo suite and responsive mark variations',
        'Comprehensive Brand Guidelines covering color tokens, typography & grids',
        'Modular social media and paid ad creative templates',
        'Corporate Company Profile or Investor Pitch Deck design',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'التوجه البصري', en: 'Creative Direction' },
        description: { ar: 'دراسة الشخصية البصرية والمزاج العام والمرجعيات قبل الرسم.', en: 'Define visual territories, moodboards, and brand attributes prior to sketching.' },
      },
      {
        step: '02',
        title: { ar: 'استكشاف المفاهيم', en: 'Concept Exploration' },
        description: { ar: 'تقديم اتجاهات تصميمية مدروسة مع تطبيقاتها الواقعية.', en: 'Present distinct conceptual directions shown in real-world mockups.' },
      },
      {
        step: '03',
        title: { ar: 'بناء النظام البصري', en: 'System Expansion' },
        description: { ar: 'تطوير الألوان، الخطوط العربية والإنجليزية، والرموز المساعدة.', en: 'Expand chosen direction into color, Arabic/English typography, and pattern rules.' },
      },
      {
        step: '04',
        title: { ar: 'تسليم الملفات', en: 'Production Handoff' },
        description: { ar: 'تسليم ملفات المصدر (Vector / Figma) ودليل الاستخدام الكامل.', en: 'Deliver full vector source files, Figma library, and usage guidelines.' },
      },
    ],
    benefits: {
      ar: [
        'هوية مصممة للبيئات الرقمية والخطوط العربية واللاتينية معاً',
        'تسريع إنتاج الإعلانات لاحقاً عبر قوالب ونظام بصري واضح',
        'رفع ثقة الشركاء والعملاء منذ أول نظرة على العرض أو الموقع',
      ],
      en: [
        'Built natively for digital screens and bilingual Arabic/Latin typography',
        'Speeds up future campaign design with reusable modular design tokens',
        'Elevates perceived trust immediately across pitch decks, websites, and ads',
      ],
    },
    faq: [
      {
        question: { ar: 'هل أحصل على ملفات المصدر الكاملة؟', en: 'Do we receive all editable source files?' },
        answer: { ar: 'نعم، نسلم جميع الملفات المفتوحة (SVG وAI/PDF وFigma) للاستخدام الحر الكامل.', en: 'Yes, you receive full editable vector source assets (SVG, AI/PDF, Figma).' },
      },
      {
        question: { ar: 'هل يمكن تصميم نظام إعلانات وموشن بناءً على هويتنا الحالية؟', en: 'Can you design ad kits using our existing brand guidelines?' },
        answer: { ar: 'بالتأكيد، نحدّث التطبيقات التسويقية دون تغيير الشعار إذا كانت هويتكم الأساسية قائمة.', en: 'Absolutely—we can build modular campaign kits directly around your existing brand.' },
      },
      {
        question: { ar: 'كم تستغرق حزمة الهوية البصرية الكاملة؟', en: 'What is the timeline for a full brand identity?' },
        answer: { ar: 'تستغرق الهوية المتكاملة عادةً من أسبوعين إلى 4 أسابيع حسب عدد التطبيقات المطلوبة.', en: 'A full identity system usually takes 2 to 4 weeks depending on collateral scope.' },
      },
    ],
  },
  {
    id: 'srv-07',
    slug: 'video-production-editing',
    index: '07',
    pillar: 'content',
    icon: 'Clapperboard',
    image: 'marketing/video-podcast.webp',
    title: { ar: 'إنتاج ومونتاج الفيديو', en: 'Video Production & Editing' },
    tagline: {
      ar: 'مقاطع فيديو قصيرة وإعلانات مرئية مصممة لالتقاط الانتباه وتوضيح المنتج',
      en: 'Short-form social video and commercial edits built to hook attention and explain value',
    },
    shortDesc: {
      ar: 'مونتاج احترافي للريلز والتيك توك، فيديوهات شرح المنتجات، الموشن جرافيك، وإعلانات الفيديو الأفقية والعمودية.',
      en: 'High-retention Reels/TikTok editing, product explainers, motion graphics, and paid video ad variations.',
    },
    idealFor: {
      ar: 'العلامات التجارية والمؤسسين وصناع المحتوى الذين يريدون تحويل اللقطات إلى فيديوهات عالية الجودة.',
      en: 'Brands, founders, and commerce teams turning raw footage or product demos into sharp video ads.',
    },
    problemSolved: {
      ar: 'مقاطع طويلة بطيئة الإيقاع تفقد المشاهد في أول ثانيتين ولا توصل الرسالة البيعية.',
      en: 'Fixes slow, unengaging video cuts that lose viewers in the first two seconds.',
    },
    deliverables: {
      ar: [
        'فيديوهات قصيرة (Reels / TikTok / Shorts) بإيقاع مونتاج سريع ومؤثرات بصرية نظيفة',
        'إضافة نصوص توضيحية متحركة (Captions) باللغتين العربية والإنجليزية',
        'تعديلات موشن جرافيك لشرح واجهات التطبيقات أو الخدمات',
        'تصدير نسخ متعددة المقاسات (9:16 و1:1 و16:9) مع أكثر من مقدمة (Hook) للاختبار',
      ],
      en: [
        'Retention-paced vertical Reels, TikToks, and Shorts with clean typography',
        'Synced Arabic and English motion captions and visual callouts',
        'UI/product motion graphics explaining software or service flows',
        'Multi-aspect exports (9:16, 1:1, 16:9) plus hook variations for ad split-testing',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'تحديد المفهوم والـ Hook', en: 'Script & Hook Design' },
        description: { ar: 'صياغة الجمل الافتتاحية وتحديد الإيقاع المناسب للهدف الإعلاني.', en: 'Structure opening visual hooks and pacing tailored to platform habits.' },
      },
      {
        step: '02',
        title: { ar: 'التصوير أو التجميع', en: 'Capture or Footage Ingest' },
        description: { ar: 'توجيه التصوير الميداني أو استلام المواد المصورة وتنظيمها.', en: 'Direct studio capture or ingest client raw clips and screen recordings.' },
      },
      {
        step: '03',
        title: { ar: 'المونتاج وهندسة الصوت', en: 'Edit, Color & Sound' },
        description: { ar: 'القص، تصحيح الألوان، دمج الموشن جرافيك، وتنقية الصوت والمؤثرات.', en: 'Dynamic cutting, color grading, motion overlays, and crisp audio mixing.' },
      },
      {
        step: '04',
        title: { ar: 'المراجعة والنسخ', en: 'Review & Variations' },
        description: { ar: 'اعتماد النسخة الأساسية وتصدير المقاسات والمقدمات البديلة.', en: 'Incorporate revisions and export multi-ratio formats ready to publish.' },
      },
    ],
    benefits: {
      ar: [
        'تحسين الاحتفاظ بالمشاهد خلال الثواني الأولى الحاسمة في الإعلانات',
        'قدرة على إنتاج عدة مقدمات مختلفة من نفس جلسة التصوير لرفع كفاءة الاختبار',
        'توحيد الخطوط والألوان مع الهوية البصرية للشركة',
      ],
      en: [
        'Stronger first-3-second thumbstop hold across social and paid placements',
        'Generates multiple testable ad hooks from a single shoot or footage batch',
        'Brand-matched typography and color language on every frame',
      ],
    },
    faq: [
      {
        question: { ar: 'هل تعملون بمونتاج مواد مصورة عن بُعد؟', en: 'Can you edit raw footage we record ourselves?' },
        answer: { ar: 'نعم، نوفر لكم إرشادات تصوير بسيطة ثم نستلم اللقطات وننتج النسخ النهائية كاملة عن بُعد.', en: 'Yes—we provide a clear framing/audio checklist and handle full post-production remotely.' },
      },
      {
        question: { ar: 'هل تصممون فيديوهات موشن جرافيك بدون تصوير كاميرا؟', en: 'Do you produce motion-only explainers without live filming?' },
        answer: { ar: 'نعم، خاصة للمنتجات البرمجية والتطبيقات وخدمات B2B.', en: 'Yes, especially effective for SaaS products, mobile apps, and B2B platforms.' },
      },
      {
        question: { ar: 'كم يستغرق مونتاج الفيديو الواحد؟', en: 'What is the typical editing turnaround?' },
        answer: { ar: 'من 48 إلى 72 ساعة عمل لمقاطع الريلز القصيرة بعد استلام المواد والسيناريو.', en: 'Typically 48 to 72 business hours per short-form cut once footage and script are finalized.' },
      },
    ],
  },
  {
    id: 'srv-08',
    slug: 'media-production-podcasts',
    index: '08',
    pillar: 'content',
    icon: 'Mic',
    image: 'marketing/video-podcast.webp',
    title: { ar: 'الإنتاج الإعلامي والبودكاست', en: 'Media Production & Podcasts' },
    tagline: {
      ar: 'تحويل خبرة المؤسسين والقيادات إلى حلقات صوتية ومرئية ومقاطع انتشار متواصلة',
      en: 'Turn founder and executive expertise into flagship podcasts and multi-channel micro-content',
    },
    shortDesc: {
      ar: 'تأسيس وهندسة البودكاست المرئي والصوتي، إدارة الجلسات، وتحويل كل حلقة إلى حزمة محتوى لشهر كامل.',
      en: 'Podcast concepting, video/audio production workflows, episode packaging, and high-yield clip repurposing.',
    },
    idealFor: {
      ar: 'المؤسسين وقيادات الشركات الاستشارية والتقنية الباحثين عن بناء سلطة معرفية وثقة طويلة المدى.',
      en: 'Founders, B2B executives, and industry leaders building authority through long-form dialogue.',
    },
    problemSolved: {
      ar: 'صعوبة استمرار القادة في صناعة المحتوى أسبوعياً بسبب ضيق الوقت وتعقيد الإنتاج التقني.',
      en: 'Removes production friction so busy executives can record once a month and fuel an entire content engine.',
    },
    deliverables: {
      ar: [
        'تصميم هوية البودكاست البصرية (غلاف، شارة بداية، قوالب الحلقات)',
        'إعداد محاور الحلقات والأسئلة وأبحاث الضيوف',
        'مونتاج الحلقة الكاملة (صوت وفيديو) بجودة بث احترافية',
        'استخراج 6 إلى 10 مقاطع قصيرة عمودية من كل حلقة للنشر عبر المنصات',
      ],
      en: [
        'Show identity package (cover art, intro motion sting, lower-thirds)',
        'Episode structuring, guest prep notes, and interview prompts',
        'Full-length audio/video mastering ready for YouTube, Spotify & Apple Podcasts',
        '6 to 10 vertical micro-clips extracted per episode for daily distribution',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'تصميم البرنامج', en: 'Show Architecture' },
        description: { ar: 'تحديد اسم البرنامج، صيغته، وتنسيق الحلقات بما يخدم جمهورك.', en: 'Define show format, cadence, and thematic pillars aligned with your market.' },
      },
      {
        step: '02',
        title: { ar: 'التحضير والتسجيل', en: 'Prep & Recording' },
        description: { ar: 'إعداد الأسئلة وضبط جودة الصوت والصورة سواء حضورياً أو عن بُعد.', en: 'Prepare episode talking points and oversee local or remote multi-cam capture.' },
      },
      {
        step: '03',
        title: { ar: 'الهندسة والتقطيع', en: 'Mastering & Clipping' },
        description: { ar: 'معالجة الصوت، المونتاج متعدد الكاميرات، واستخراج أبرز المقاطع.', en: 'Clean audio leveling, multi-cam cut, and isolate standout vertical clips.' },
      },
      {
        step: '04',
        title: { ar: 'التوزيع والانتشار', en: 'Distribution & Packaging' },
        description: { ar: 'نشر الحلقات بعنوان ووصف محسن للبحث مع جدولة المقاطع القصيرة.', en: 'Publish with search-friendly titles and schedule clips across social feeds.' },
      },
    ],
    benefits: {
      ar: [
        'جلسة تسجيل واحدة شهرياً تنتج محتوى يغطي أسابيع من النشر المتواصل',
        'بناء ثقة حقيقية مع عملاء B2B والشركاء عبر صوت ووجه حقيقي للشركة',
        'تحويل المعرفة التقنية والتجارية إلى أرشيف قابل للاكتشاف على يوتيوب ومنصات البودكاست',
      ],
      en: [
        'One monthly recording session powers weeks of multi-platform publishing',
        'Builds genuine human trust with B2B buyers through authentic leadership voice',
        'Creates a searchable library on YouTube and audio platforms',
      ],
    },
    faq: [
      {
        question: { ar: 'هل نحتاج استوديو خاص بنا لتسجيل البودكاست؟', en: 'Do we need our own studio to launch a podcast?' },
        answer: { ar: 'لا، يمكننا التسجيل عبر استوديوهات شريكة أو تجهيز نظام تسجيل احترافي مبسط في مكتبكم أو عن بُعد.', en: 'No—we coordinate partner studios or guide a streamlined office/remote setup.' },
      },
      {
        question: { ar: 'هل يشمل العمل تصميم مقاطع الترويج القصيرة؟', en: 'Are promotional short clips included?' },
        answer: { ar: 'نعم، استخراج المقاطع القصيرة المصممة للانتشار جزء أساسي من كل حلقة.', en: 'Yes, repurposing each episode into vertical clips is core to every production package.' },
      },
      {
        question: { ar: 'كم حلقة ينصح بالبدء بها؟', en: 'How many episodes should a season start with?' },
        answer: { ar: 'ننصح بالبدء بموسم تمهيدي من 4 إلى 6 حلقات لقياس استجابة الجمهور وتثبيت الإيقاع.', en: 'We recommend a 4-to-6 episode pilot arc to establish rhythm and evaluate audience response.' },
      },
    ],
  },
  {
    id: 'srv-09',
    slug: 'influencer-ugc-marketing',
    index: '09',
    pillar: 'performance',
    icon: 'Users',
    image: 'marketing/ugc-studio.webp',
    title: { ar: 'التسويق عبر المؤثرين وUGC', en: 'Influencer & UGC Marketing' },
    tagline: {
      ar: 'محتوى أصيل يصنعه مستخدمون ومؤثرون حقيقيون لرفع الثقة وتخفيض كلفة الإعلانات',
      en: 'Authentic creator and UGC storytelling engineered to boost ad trust and creative variety',
    },
    shortDesc: {
      ar: 'اختيار المؤثرين وصناع محتوى UGC المناسبين، كتابة ملخصات التصوير، مراجعة الجودة، وترخيص المحتوى للإعلانات.',
      en: 'Creator vetting, UGC briefing, script direction, usage-rights management, and whitelisting coordination.',
    },
    idealFor: {
      ar: 'المتاجر الإلكترونية، التطبيقات الاستهلاكية، والخدمات التي تعتمد على التجربة الواقعية والبرهان الاجتماعي.',
      en: 'E-commerce brands, consumer apps, and lifestyle services driven by relatable social proof.',
    },
    problemSolved: {
      ar: 'تجاهل الجمهور للإعلانات المصقولة التقليدية والحاجة لوجوه وتجارب حقيقية تقنع المشتري.',
      en: 'Overcomes ad fatigue from overly corporate creatives by deploying relatable human product reviews.',
    },
    deliverables: {
      ar: [
        'ترشيح قائمة من صناع المحتوى والمؤثرين وفق جودة التفاعل الفعلي وليس عدد المتابعين فقط',
        'كتابة ملخص التصوير (Creative Brief) والرسائل الإلزامية والنقاط الإبداعية',
        'إدارة التنسيق، المراجعة، والتعديلات حتى استلام مقاطع جاهزة',
        'تجهيز نسخ UGC مخصصة للاستخدام في الحملات الممولة (Spark Ads / Whitelisting)',
      ],
      en: [
        'Vetted creator/UGC shortlist filtered by audience quality, not vanity follower counts',
        'Structured creative briefs with talking points, do’s/don’ts, and visual shot lists',
        'End-to-end outreach, coordination, and deliverable QC',
        'Ad-ready UGC packages cleared for paid media amplification',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'تحديد المعايير والبحث', en: 'Creator Sourcing & Vetting' },
        description: { ar: 'فرز الصناع المتوافقين مع شريحة عملائك وأسلوب منتجك.', en: 'Identify and vet creators matching your demographic and product tone.' },
      },
      {
        step: '02',
        title: { ar: 'التوجيه الإبداعي', en: 'Scripting & Briefing' },
        description: { ar: 'إرسال التعليمات وأبرز نقاط القوة دون قتل عفوية الصانع.', en: 'Supply clear product hooks while preserving natural, unscripted delivery.' },
      },
      {
        step: '03',
        title: { ar: 'الاستلام والمونتاج', en: 'Review & Ad Polishing' },
        description: { ar: 'مراجعة الفيديوهات وتدعيمها بنصوص ومؤثرات إعلانية عند الحاجة.', en: 'Review deliverables and add optional ad captions and split-tested hooks.' },
      },
      {
        step: '04',
        title: { ar: 'القياس والربط', en: 'Attribution & Scaling' },
        description: { ar: 'تتبع الأداء عبر روابط مخصصة أو أكواد أو دمجها بالحملات الممولة.', en: 'Track outcomes via UTM links, promo codes, or paid campaign conversion rates.' },
      },
    ],
    benefits: {
      ar: [
        'توفير مكتبة إعلانية متجددة من وجوه وزوايا متعددة تمنع تشبع الجمهور',
        'تفادي التعامل مع حسابات ذات متابعين وهميين عبر فحص يدوي دقيق',
        'اندماج مباشر بين مقاطع الـ UGC وفريق شراء الإعلانات لدينا',
      ],
      en: [
        'Supplies a fresh pipeline of varied faces and angles to prevent ad fatigue',
        'Avoids fake engagement through manual audience and comment auditing',
        'Links UGC outputs directly into paid acquisition campaigns',
      ],
    },
    faq: [
      {
        question: { ar: 'ما الفرق بين التسويق عبر المؤثرين ومحتوى UGC؟', en: 'What is the difference between influencer posts and UGC?' },
        answer: { ar: 'المؤثر ينشر لجمهوره مقابل رسوم نشر، بينما UGC هي فيديوهات يصنعها مبدعون لتستخدمها أنت في إعلاناتك وصفحاتك بتكلفة أقل وتحكم أكبر.', en: 'Influencers distribute to their own followers; UGC creators produce authentic videos specifically for your brand to run in paid ads and landing pages.' },
      },
      {
        question: { ar: 'هل نحتفظ بحقوق استخدام الفيديوهات إعلانياً؟', en: 'Do we get usage rights for paid ads?' },
        answer: { ar: 'نعم، ننظم الاتفاقيات بحيث تتضمن حقوق الاستخدام الرقمي والإعلاني بوضوح مسبق.', en: 'Yes, we structure creator agreements upfront to include explicit paid media usage rights.' },
      },
      {
        question: { ar: 'هل تناسب هذه الخدمة شركات B2B أيضاً؟', en: 'Does UGC or creator marketing work for B2B?' },
        answer: { ar: 'نعم، عبر صناع محتوى تقنيين أو متخصصين في الأعمال على LinkedIn وYouTube.', en: 'Yes—via domain practitioners, tech reviewers, and LinkedIn subject-matter creators.' },
      },
    ],
  },
  {
    id: 'srv-10',
    slug: 'digital-campaign-management',
    index: '10',
    pillar: 'performance',
    icon: 'Target',
    image: 'marketing/paid-ads.webp',
    title: { ar: 'إدارة الحملات الرقمية', en: 'Digital Campaign Management' },
    tagline: {
      ar: 'قيادة موحدة لحملات الإطلاق والمواسم والعروض الكبرى عبر كل نقطة اتصال رقمية',
      en: 'Orchestrated cross-channel execution for launches, seasonal peaks, and flagship promotions',
    },
    shortDesc: {
      ar: 'تخطيط وإدارة الحملات المتكاملة من الفكرة والمفهوم الإبداعي إلى صفحات الهبوط والتنفيذ والمتابعة اليومية.',
      en: 'End-to-end campaign orchestration uniting concept, landing pages, multi-channel rollout, and daily pacing.',
    },
    idealFor: {
      ar: 'الشركات التي تستعد لإطلاق منتج أو خدمة جديدة أو موسم مبيعات رئيسي وتريد جهة واحدة تقود التنفيذ.',
      en: 'Organizations preparing for a major product launch, event, or peak commercial season needing single-point execution.',
    },
    problemSolved: {
      ar: 'تفكك العمل بين مصمم ومعلن ومطور ويب يؤدي لتأخر الإطلاق واختلاف الرسالة بين الإعلان والموقع.',
      en: 'Eliminates coordination bottlenecks between creative, media buyers, and web developers during critical launches.',
    },
    deliverables: {
      ar: [
        'الفكرة الإبداعية للحملة (Campaign Big Idea) وتفريعها لكل قناة',
        'صفحة هبوط مخصصة للحملة متصلة بنماذج الحجز والـ CRM',
        'حزمة الأصول الإعلانية والبريدية والاجتماعية المتكاملة',
        'غرفة متابعة يومية خلال فترة الحملة مع ملخص إغلاق وتحليل للدروس المستفادة',
      ],
      en: [
        'Overarching campaign concept adapted consistently across every channel',
        'Dedicated campaign landing page wired to lead capture and CRM tracking',
        'Synchronized social, paid media, email, and PR creative asset suite',
        'Daily live launch pacing and post-campaign debrief report',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'خطة الإطلاق', en: 'Campaign Blueprint' },
        description: { ar: 'تحديد المواعيد، الأهداف الرقمية، والرسالة المحورية للحملة.', en: 'Lock launch timeline, targets, and unified campaign narrative.' },
      },
      {
        step: '02',
        title: { ar: 'التجهيز المتوازي', en: 'Parallel Production' },
        description: { ar: 'بناء صفحة الهبوط، الإعلانات، والتتبع في مسار متزامن.', en: 'Build landing experience, creative suite, and attribution concurrently.' },
      },
      {
        step: '03',
        title: { ar: 'الإطلاق والتنسيق', en: 'Live Orchestration' },
        description: { ar: 'تشغيل القنوات معاً ومراقبة الاستجابة وسرعة معالجة الطلبات.', en: 'Activate channels simultaneously and monitor funnel health in real time.' },
      },
      {
        step: '04',
        title: { ar: 'التقييم الختامي', en: 'Post-Campaign Debrief' },
        description: { ar: 'تقرير ختامي يقارن أداء كل قناة ويحدد ما يُنقل للنشاط الدائم.', en: 'Comprehensive channel breakdown capturing winning angles for evergreen growth.' },
      },
    ],
    benefits: {
      ar: [
        'نقطة تواصل واحدة تدير الإبداع والتقنية والميديا في توقيت منضبط',
        'تطابق كامل بين وعد الإعلان وتجربة صفحة الهبوط',
        'سرعة استجابة فورية أثناء فترة الحملة لتعظيم النتائج ضمن الإطار الزمني',
      ],
      en: [
        'One accountable squad aligning creative, engineering, and media buying',
        '100% message match between ad promise and landing page experience',
        'Rapid mid-flight adjustments to capture maximum momentum during launch windows',
      ],
    },
    faq: [
      {
        question: { ar: 'كم قبل موعد الإطلاق يجب أن نبدأ التحضير؟', en: 'How early should we start before a launch date?' },
        answer: { ar: 'يفضل البدء قبل 3 إلى 4 أسابيع للحملات المتكاملة، ويمكن تنفيذ حملات مكثفة خلال 10 إلى 14 يوماً.', en: 'Ideally 3–4 weeks prior for full multi-channel campaigns, or 10–14 days for focused sprint launches.' },
      },
      {
        question: { ar: 'هل تشمل الخدمة بناء صفحة هبوط مخصصة للحملة؟', en: 'Is a campaign landing page included?' },
        answer: { ar: 'نعم، يمكننا تصميم وبناء صفحة الهبوط السريعة وربطها بنظام الطلبات مباشرة.', en: 'Yes—we design, build, and instrument fast campaign landing pages directly.' },
      },
      {
        question: { ar: 'هل تعملون بنظام مشروع واحد للحملة أم بعقد شهري فقط؟', en: 'Can we book a single campaign project without a long retainer?' },
        answer: { ar: 'نعم، تتوفر إدارة الحملات كمشروع محدد المدة (إطلاق أو موسم) أو كجزء من شراكة شهرية.', en: 'Yes, Campaign Management is available as a dedicated project sprint or ongoing retainer.' },
      },
    ],
  },
  {
    id: 'srv-11',
    slug: 'marketing-analytics-reporting',
    index: '11',
    pillar: 'ai-tech',
    icon: 'BarChart3',
    image: 'marketing/ai-growth-lab.webp',
    title: { ar: 'تحليلات وتقارير الأداء التسويقي', en: 'Marketing Analytics & Reporting' },
    tagline: {
      ar: 'قياس حقيقي يربط النقرات والزيارات بمصادر العملاء المحتملين في لوحة واضحة',
      en: 'Clean measurement connecting clicks, UTMs, and funnel stages in one clear dashboard',
    },
    shortDesc: {
      ar: 'إعداد GA4 وTag Manager، توحيد روابط UTM، تتبع مصادر العملاء المحتملين، وبناء لوحات تقارير تنفيذية واضحة.',
      en: 'GA4 and Tag Manager architecture, UTM governance, funnel attribution, and clear executive dashboards.',
    },
    idealFor: {
      ar: 'الشركات التي تنفق على أكثر من قناة تسويقية ولا تملك رؤية دقيقة حول أيها يجلب عملاء فعليين.',
      en: 'Teams running multiple channels without clarity on which sources actually generate qualified pipeline.',
    },
    problemSolved: {
      ar: 'اتخاذ قرارات تسويقية بالحدس أو بناءً على تقارير منصات الإعلان التي تبالغ أحياناً في احتساب التحويلات.',
      en: 'Eliminates guesswork and inflated platform self-reporting by establishing one clean source of truth.',
    },
    deliverables: {
      ar: [
        'تدقيق وإعداد Google Analytics 4 وGoogle Tag Manager وأحداث التحويل',
        'دليل ومعيار تسمية روابط UTM عبر جميع الحملات والقنوات',
        'ربط نماذج الموقع وأحداث الواتساب والمكالمات بسجل التحليلات',
        'لوحة متابعة تنفيذية واضحة (Dashboard) تعرض القمع بالكامل',
      ],
      en: [
        'GA4, Google Tag Manager, and conversion event instrumentation',
        'Standardized UTM naming conventions across paid, social, and email links',
        'Form, WhatsApp, and call tracking connected into clean analytics records',
        'Executive KPI dashboard surfacing cost, conversion rates, and channel contribution',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'خريطة الأحداث', en: 'Measurement Plan' },
        description: { ar: 'تحديد نقاط التحويل الجوهرية في الموقع أو التطبيق أو الواتساب.', en: 'Define every critical conversion milestone across web, app, and messaging.' },
      },
      {
        step: '02',
        title: { ar: 'التثبيت الهندسي', en: 'Tag & Server Setup' },
        description: { ar: 'ضبط GTM وأحداث التحويل والتحقق منها فنياً.', en: 'Implement GTM triggers, server/API events, and QA debug verification.' },
      },
      {
        step: '03',
        title: { ar: 'بناء اللوحة', en: 'Dashboard Design' },
        description: { ar: 'تجميع بيانات القنوات في لوحة قراءة واحدة مفهومة لصاحب القرار.', en: 'Consolidate acquisition and conversion metrics into one clean decision view.' },
      },
      {
        step: '04',
        title: { ar: 'المراجعة الدورية', en: 'Insight Cadence' },
        description: { ar: 'ترجمة الأرقام إلى توصيات عملية شهرية لتقليل الهدر ورفع الكفاءة.', en: 'Turn telemetry into concrete budget and funnel optimization actions.' },
      },
    ],
    benefits: {
      ar: [
        'معرفة دقيقة لمصدر كل عميل محتمل قبل قرار زيادة الميزانية',
        'استفادة مباشرة من خبرة Bias في هندسة البيانات والتحليلات',
        'تقارير واضحة خالية من المصطلحات المعقدة أو التجميل الشكلي',
      ],
      en: [
        'Know exactly which campaigns generate qualified requests before scaling budget',
        'Backed directly by Bias data engineering and analytics expertise',
        'Clear executive reporting free of inflated vanity metrics',
      ],
    },
    faq: [
      {
        question: { ar: 'هل يمكنكم ربط البيانات مع نظام CRM أو لوحة تحكم لدينا؟', en: 'Can you connect analytics directly to our CRM or admin dashboard?' },
        answer: { ar: 'نعم، فريق التطوير في Bias يربط حقول الـ UTM والمصادر مباشرة مع الـ CRM وقاعدة البيانات.', en: 'Yes—our engineering team pipes UTM and campaign attribution straight into your CRM or database.' },
      },
      {
        question: { ar: 'لماذا لا تكفي تقارير Meta أو Google Ads وحدها؟', en: 'Why aren’t native Meta or Google ad reports enough?' },
        answer: { ar: 'لأن كل منصة تنسب الفضل لنفسها أحياناً، ولا ترى مرحلة إغلاق المبيعات بعد إرسال الطلب.', en: 'Platforms often overlap in credit attribution and cannot see downstream lead qualification after form submit.' },
      },
      {
        question: { ar: 'هل تقدمون هذه الخدمة كإعداد لمرة واحدة أم كمتابعة مستمرة؟', en: 'Is analytics available as a one-time setup or ongoing service?' },
        answer: { ar: 'كلاهما متاح؛ يمكننا تنفيذ التأسيس والتدقيق كمشروع مستقل أو ضمن باقة الأداء الشهرية.', en: 'Both—available as a standalone tracking implementation sprint or part of a monthly growth retainer.' },
      },
    ],
  },
  {
    id: 'srv-12',
    slug: 'ai-marketing-automation',
    index: '12',
    pillar: 'ai-tech',
    icon: 'Bot',
    image: 'marketing/ai-growth-lab.webp',
    title: { ar: 'التسويق بالذكاء الاصطناعي والأتمتة', en: 'AI Marketing & Automation' },
    tagline: {
      ar: 'ميزة Bias الحصرية: ربط حملاتك بوكلاء ذكاء اصطناعي وتدفقات أتمتة ترد وتؤهل العملاء فوراً',
      en: 'Exclusive Bias Advantage: Wire campaigns to AI qualification agents and instant workflow automation',
    },
    shortDesc: {
      ar: 'أتمتة استقبال العملاء وتأهيلهم عبر الواتساب والويب، ربط النماذج بـ CRM، وتوليد مسارات متابعة وتقارير ذكية.',
      en: 'Automated WhatsApp/web lead qualification, CRM syncing, AI-assisted nurture flows, and automated reporting.',
    },
    idealFor: {
      ar: 'الشركات التي تستقبل عشرات الاستفسارات أسبوعياً وتفقد فرصاً بسبب تأخر الرد أو العمل اليدوي المتكرر.',
      en: 'Teams receiving steady inbound leads who lose conversions to slow manual follow-ups.',
    },
    problemSolved: {
      ar: 'ضياع قيمة الإعلانات المدفوعة عندما يتأخر الرد على العميل لساعات أو تضيع بياناته بين الإكسيل والواتساب.',
      en: 'Prevents paid ad leakage caused by slow manual replies and disconnected spreadsheets.',
    },
    deliverables: {
      ar: [
        'تطوير وربط تدفقات أتمتة (n8n / APIs / Webhooks) لنقل الطلبات فورياً للـ CRM والـ Slack/البريد',
        'مساعد محادثة ذكي مخصص (AI Agent) للإجابة الأولية وتأهيل العميل قبل التحويل للمبيعات',
        'تسلسلات متابعة تلقائية (Follow-up Sequences) بالبريد أو رسائل التنبيه',
        'لوحة إشراف وتحكم تضمن بقاء المراجعة البشرية والخصوصية في صميم النظام',
      ],
      en: [
        'Production n8n/API workflow automation syncing leads instantly to CRM and notifications',
        'Custom AI qualification assistant answering initial questions and gathering project scope',
        'Automated multi-step follow-up routing so zero inquiries go cold',
        'Human-in-the-loop governance preserving accuracy and client data privacy',
      ],
    },
    workflow: [
      {
        step: '01',
        title: { ar: 'تحليل رحلة الطلب', en: 'Lead Flow Mapping' },
        description: { ar: 'تتبع نقاط التأخير الحالية من لحظة إرسال الطلب حتى مكالمة المبيعات.', en: 'Identify handoff delays between ad click, form submission, and sales outreach.' },
      },
      {
        step: '02',
        title: { ar: 'تصميم الأتمتة والوكيل', en: 'Agent & Workflow Build' },
        description: { ar: 'بناء تدفقات الأتمتة وقواعد التأهيل بواسطة مهندسي الذكاء الاصطناعي في Bias.', en: 'Build custom n8n pipelines and AI prompt guardrails with Bias AI engineers.' },
      },
      {
        step: '03',
        title: { ar: 'الربط والاختبار', en: 'CRM & Safety QA' },
        description: { ar: 'اختبار كافة السيناريوهات والتأكد من دقة الردود وأمان البيانات.', en: 'Test edge cases, fallback routing, and data security before production traffic.' },
      },
      {
        step: '04',
        title: { ar: 'المراقبة والتحسين', en: 'Tuning & Expansion' },
        description: { ar: 'تحسين أسئلة التأهيل بناءً على جودة الصفقات الفعلية.', en: 'Refine qualification prompts based on real closed-deal feedback.' },
      },
    ],
    benefits: {
      ar: [
        'استجابة فورية للعميل المحتمل خلال ثوانٍ بدلاً من ساعات',
        'توفير وقت فريق المبيعات عبر استلام عملاء مؤهلين بمعلومات كاملة',
        'ميزة هندسية حقيقية يقدمها نفس فريق الذكاء الاصطناعي في Bias.tech',
      ],
      en: [
        'Instant response to incoming prospects in seconds instead of hours',
        'Frees sales teams to focus on qualified conversations with full context',
        'Delivered natively by the core AI engineering team at Bias.tech',
      ],
    },
    faq: [
      {
        question: { ar: 'هل يستبدل وكيل الذكاء الاصطناعي فريق المبيعات؟', en: 'Does AI automation replace our sales team?' },
        answer: { ar: 'لا، دوره الترحيب الفوري، الإجابة على الأسئلة الأساسية، وجمع متطلبات العميل ليبدأ فريقك المكالمة وهو جاهز تماماً.', en: 'No—it handles instant greeting, baseline Q&A, and scope capture so your sales team steps into informed calls.' },
      },
      {
        question: { ar: 'ما الأدوات التي تبنون عليها الأتمتة؟', en: 'What stack do you use for marketing automation?' },
        answer: { ar: 'نبني على n8n وواجهات API مخصصة وواجهات نماذج LLM الآمنة وربطها بأي CRM أو قاعدة بيانات لديكم.', en: 'We build with n8n, custom REST/Webhook APIs, and guarded LLM workflows integrated into your CRM.' },
      },
      {
        question: { ar: 'كيف تضمنون عدم إرسال ردود غير دقيقة للعملاء؟', en: 'How do you keep AI responses accurate and on-brand?' },
        answer: { ar: 'نعتمد على قواعد معرفية مقيدة (RAG) بمعلومات شركتكم الموثقة مع مسار تحويل فوري للإنسان في الأسئلة الحساسة.', en: 'We ground responses strictly in verified company docs (RAG) with instant human escalation rules.' },
      },
    ],
  },
];

export const CREATIVE_SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'brand-arch',
    index: '01',
    serviceSlug: 'graphic-design-branding',
    image: 'marketing/brand-identity.webp',
    category: { ar: 'الهوية البصرية والتموضع', en: 'Brand Systems & Identity' },
    title: {
      ar: 'هوية بصرية وهندسة رسالة ترفع قيمة العرض من الانطباع الأول',
      en: 'Cohesive Visual Identity & Positioning Engineered for Immediate Trust',
    },
    summary: {
      ar: 'نصمّم أنظمة بصرية متكاملة تعمل بسلاسة باللغتين العربية والإنجليزية — من الشعار ودليل العلامة إلى العروض التقديمية وقوالب الحملات.',
      en: 'Bilingual Arabic/English brand systems built from logo geometry and typography tokens down to decks and campaign kits.',
    },
    deliverables: {
      ar: ['نظام ألوان وخطوط عربي/إنجليزي', 'دليل استخدام العلامة', 'قوالب حملات وسوشيال قابلة للتوسع'],
      en: ['Bilingual type & color tokens', 'Brand usage book', 'Modular campaign creative templates'],
    },
    cadence: { ar: 'تسليم خلال 2–4 أسابيع', en: 'Delivered in 2–4 weeks' },
  },
  {
    id: 'social-video',
    index: '02',
    serviceSlug: 'video-production-editing',
    image: 'marketing/video-podcast.webp',
    category: { ar: 'الفيديو والبودكاست والمحتوى', en: 'Video, Podcasts & Social' },
    title: {
      ar: 'إنتاج مرئي وبودكاست ومحتوى قصير مصمم لجذب الانتباه وشرح الخدمة',
      en: 'Short-Form Video, Podcasts & Social Feeds Built to Retain Attention',
    },
    summary: {
      ar: 'نحوّل جلسات التصوير والخبرة المؤسسية إلى سلسلة من المقاطع القصيرة والحلقات الاحترافية التي تغذي حساباتك وإعلاناتك باستمرار.',
      en: 'Turn studio sessions and founder insights into sharp vertical Reels, explainers, and podcast clips powering daily feeds.',
    },
    deliverables: {
      ar: ['ريلز ومقاطع قصيرة سريعة الإيقاع', 'إنتاج حلقات بودكاست وتقطيعها', 'مكتبة UGC موجهة للاختبار الإعلاني'],
      en: ['Retention-paced vertical Reels', 'Podcast mastering & micro-clips', 'Ad-ready UGC test assets'],
    },
    cadence: { ar: 'إنتاج أسبوعي منتظم', en: 'Weekly production cadence' },
  },
  {
    id: 'paid-funnel',
    index: '03',
    serviceSlug: 'paid-advertising',
    image: 'marketing/paid-ads.webp',
    category: { ar: 'الحملات الممولة ومسارات التحويل', en: 'Paid Media & Conversion Funnels' },
    title: {
      ar: 'ربط الإعلانات الممولة بصفحات هبوط سريعة ومسارات واتساب منظمة',
      en: 'Precision Paid Media Paired With Conversion-Engineered Landing Flows',
    },
    summary: {
      ar: 'بدلاً من توجيه الإعلانات إلى صفحات عامة، نبني مساراً واضحاً يقيس كل نقرة، يختبر الرسائل الإعلانية، ويربط كل طلب بفريق المبيعات.',
      en: 'Instead of sending paid clicks to generic homepages, we align ad hooks, dedicated landing forms, and sales follow-up.',
    },
    deliverables: {
      ar: ['حملات Meta وGoogle وTikTok وLinkedIn', 'اختبار A/B للعناوين والمقدمات', 'تتبع أحداث التحويل وUTM نظيف'],
      en: ['Meta, Google, TikTok & LinkedIn buying', 'Structured A/B hook testing', 'Clean pixel, CAPI & UTM governance'],
    },
    cadence: { ar: 'مراجعة وتحسين أسبوعي', en: 'Weekly pacing & optimization' },
  },
  {
    id: 'ai-synergy',
    index: '04',
    serviceSlug: 'ai-marketing-automation',
    image: 'marketing/ai-growth-lab.webp',
    category: { ar: 'التكامل الهندسي وأتمتة AI', en: 'Bias Tech & AI Marketing Synergy' },
    title: {
      ar: 'حين يلتقي الإبداع التسويقي ببنية الذكاء الاصطناعي والبرمجة في Bias.tech',
      en: 'Where Marketing Execution Meets Bias.tech Software & AI Engineering',
    },
    summary: {
      ar: 'نربط حملاتك مباشرة بصفحات عالية السرعة، مساعدي تأهيل بالذكاء الاصطناعي، وأتمتة CRM بحيث لا تضيع أي فرصة عميل محتمل.',
      en: 'Connect acquisition campaigns directly to high-speed web builds, AI lead qualification, and automated CRM routing.',
    },
    deliverables: {
      ar: ['وكلاء تأهيل طلبات بالذكاء الاصطناعي', 'ربط أتمتة n8n وWebhooks', 'لوحات تحليلات موحدة بين التسويق والمبيعات'],
      en: ['AI lead-qualification assistants', 'n8n & CRM webhook pipelines', 'Unified marketing-to-sales dashboards'],
    },
    cadence: { ar: 'بنية مصممة حسب نظامك', en: 'Custom-built to your stack' },
  },
];

export const LAUNCH_WORKFLOW_STEPS: MarketingWorkflowStep[] = [
  {
    step: '01',
    title: { ar: 'الأيام 1–2 · التشخيص وتدقيق الفرص', en: 'Days 1–2 · Discovery & Audit' },
    description: {
      ar: 'نراجع عرضك التجاري، صفحاتك الحالية، حسابات التواصل والإعلانات، ونحدد الفجوات الأسرع تأثيراً على الطلب.',
      en: 'We audit your current positioning, web funnel, ad accounts, and analytics to pinpoint immediate conversion leaks.',
    },
  },
  {
    step: '02',
    title: { ar: 'الأيام 3–4 · هيكلة الرسالة والقنوات', en: 'Days 3–4 · Strategy & Funnel Map' },
    description: {
      ar: 'نعتمد خطة الرسائل، القنوات ذات الأولوية، هيكل الحملة أو المحتوى، ومؤشرات القياس المتفق عليها.',
      en: 'Align on core messaging angles, priority channel mix, creative brief, and target KPI definitions.',
    },
  },
  {
    step: '03',
    title: { ar: 'الأيام 5–6 · الإنتاج وضبط القياس', en: 'Days 5–6 · Production & Tracking' },
    description: {
      ar: 'تجهيز التصاميم والمونتاج، ضبط صفحات الهبوط أو النماذج، والتحقق من عمل البكسل وروابط UTM قبل التشغيل.',
      en: 'Produce initial creative batch, configure landing page flows, and QA pixel/UTM conversion triggers.',
    },
  },
  {
    step: '04',
    title: { ar: 'اليوم 7 وما بعده · الإطلاق والتحسين المستمر', en: 'Day 7+ · Launch & Weekly Iteration' },
    description: {
      ar: 'بدء التشغيل الفعلي مع متابعة لصيقة لجودة الطلبات، وتقارير دورية تحول البيانات إلى قرارات تطوير.',
      en: 'Go live with close lead-quality checks, weekly creative iteration, and clear performance reporting.',
    },
  },
];

export const WHY_BIAS_MARKETING = [
  {
    index: '01',
    title: { ar: 'تسويق مدعوم بفريق هندسة وAI', en: 'Backed by In-House Software & AI Engineers' },
    description: {
      ar: 'لا تتوقف مهمتنا عند تصميم إعلان؛ بل نملك القدرة داخل Bias.tech على بناء صفحات الهبوط السريعة، ربط الـ CRM، وتنفيذ الأتمتة بالذكاء الاصطناعي.',
      en: 'We do not stop at ad graphics—our Bias.tech engineers can ship fast landing pages, CRM routing, and AI lead automation in one team.',
    },
  },
  {
    index: '02',
    title: { ar: 'تركيز على جودة العميل لا الأرقام الشكلية', en: 'Pipeline Quality Over Vanity Metrics' },
    description: {
      ar: 'نقيس نجاح الحملات بعدد الاستفسارات المؤهلة وتكلفة الفرصة البيعية ووضوح التحويل، وليس بعدد الإعجابات العشوائية.',
      en: 'Success is measured by qualified inquiries, conversion clarity, and acquisition cost—never hollow impressions alone.',
    },
  },
  {
    index: '03',
    title: { ar: 'إتقان فعلي للغتين العربية والإنجليزية', en: 'Native Arabic & English Execution' },
    description: {
      ar: 'صياغة وتصميم وهيكلة RTL/LTR أصلية تناسب أسواق الخليج ومصر والسودان والأسواق العالمية دون ترجمة حرفية.',
      en: 'True bilingual strategy, copywriting, and RTL/LTR creative execution crafted for GCC, Egypt, Sudan, and global buyers.',
    },
  },
  {
    index: '04',
    title: { ar: 'ملكية كاملة لحساباتك وبياناتك', en: '100% Ownership of Accounts & Data' },
    description: {
      ar: 'تُدار جميع الحسابات الإعلانية، البكسل، والتحليلات باسم شركتك مع شفافية تامة في الإنفاق والأصول الإنتاجية.',
      en: 'Every ad account, pixel, analytics property, and source creative belongs strictly to your business from day one.',
    },
  },
];

export const MARKETING_HUB_FAQ: MarketingFaqItem[] = [
  {
    question: {
      ar: 'ما علاقة Bias Marketing بشركة Bias.tech الرئيسية؟',
      en: 'How does Bias Marketing relate to Bias.tech?',
    },
    answer: {
      ar: 'Bias Marketing هو قسم التسويق الرقمي المتخصص داخل Bias.tech. يعمل بتكامل مباشر مع فرق تطوير الويب والذكاء الاصطناعي والأتمتة، ما يتيح لك الجمع بين الحملات الإبداعية والتنفيذ التقني تحت سقف واحد.',
      en: 'Bias Marketing is the specialized digital marketing division within Bias.tech. It collaborates directly with our software, data, and AI teams so strategy, creative, landing pages, and automation live under one roof.',
    },
  },
  {
    question: {
      ar: 'هل يمكننا طلب خدمة واحدة فقط مثل SEO أو إدارة الإعلانات أم يجب باقة كاملة؟',
      en: 'Can we start with a single service like SEO or Paid Ads instead of a full bundle?',
    },
    answer: {
      ar: 'نعم، يمكنك البدء بخدمة محددة كمشروع استراتيجية أو تحسين محركات البحث أو حملة ممولة واحدة، أو التوسع لباقة نمو متكاملة حسب أولويات مرحلتك الحالية.',
      en: 'Yes. You can engage us for a single focused track—such as Marketing Strategy, Paid Ads, Video, or SEO—or combine disciplines into an integrated growth retainer.',
    },
  },
  {
    question: {
      ar: 'كيف تحددون الخدمة الأنسب لمشروعنا قبل التعاقد؟',
      en: 'How do we determine the right service mix before committing?',
    },
    answer: {
      ar: 'عبر استشارة تشخيصية أولية نراجع فيها منتجك، وضع الموقع والحسابات الحالية، وميزانيتك الشهرية، ثم نقترح المسار الواقعي الأنسب دون مبالغة.',
      en: 'During an initial consultation, we review your offer, existing web/social footprint, and target budget, then recommend the most practical starting scope.',
    },
  },
  {
    question: {
      ar: 'هل تعملون مع الشركات خارج مصر والسودان؟',
      en: 'Which markets and regions do you serve?',
    },
    answer: {
      ar: 'نعم، نخدم العملاء في السعودية والإمارات ومصر والسودان وبقية دول الشرق الأوسط، إضافة إلى الشركات الناشئة التي تستهدف أسواقاً ناطقة بالإنجليزية.',
      en: 'We work across Saudi Arabia, the UAE, Egypt, Sudan, the wider MENA region, and international English-speaking markets.',
    },
  },
  {
    question: {
      ar: 'كيف يتم قياس الأداء ومتابعة تقدم العمل؟',
      en: 'How is performance tracked and reported?',
    },
    answer: {
      ar: 'نبدأ بضبط تتبع التحويلات (GA4 وUTM والنماذج) قبل الصرف، ونوفر مراجعات أسبوعية أو نصف شهرية مع تقارير شهرية واضحة توضح ما تحقق وما نعدّله تالياً.',
      en: 'We configure clean tracking before launch and provide regular sprint check-ins plus clear monthly reports covering outcomes and next optimizations.',
    },
  },
  {
    question: {
      ar: 'كم تستغرق الاستجابة بعد إرسال طلب الاستشارة؟',
      en: 'How quickly will your team respond after I submit the consultation form?',
    },
    answer: {
      ar: 'يتواصل معك فريقنا عبر الواتساب أو الهاتف أو البريد خلال 24 إلى 48 ساعة عمل لتحديد موعد جلسة التشخيص.',
      en: 'Our team responds via WhatsApp, phone, or email within 24 to 48 business hours to schedule your discovery call.',
    },
  },
];

export const MARKETING_BUDGET_OPTIONS = {
  ar: [
    'أقل من $1,500 / شهرياً',
    '$1,500 – $3,500 / شهرياً',
    '$3,500 – $8,000 / شهرياً',
    'أكثر من $8,000 / شهرياً',
    'مشروع محدد / لم أحدد بعد',
  ],
  en: [
    'Under $1,500 / month',
    '$1,500 – $3,500 / month',
    '$3,500 – $8,000 / month',
    'Over $8,000 / month',
    'One-time project / Not decided yet',
  ],
} as const;

export function getServiceBySlug(slug: string | undefined): MarketingService | undefined {
  if (!slug) return undefined;
  return MARKETING_SERVICES.find((s) => s.slug === slug);
}

export function resolveCampaignTrack(hashValue: string, searchQuery: string): CampaignTrackPreset {
  const cleanHash = hashValue.replace(/^#/, '').trim().toLowerCase();
  const params = new URLSearchParams(searchQuery);
  const trackParam = (params.get('track') || params.get('campaign') || '').trim().toLowerCase();
  const candidate = trackParam || cleanHash;

  if (candidate) {
    const matched = CAMPAIGN_TRACKS.find(
      (t) => t.id === candidate || t.hashes.includes(candidate),
    );
    if (matched) return matched;
  }
  return CAMPAIGN_TRACKS[0];
}
