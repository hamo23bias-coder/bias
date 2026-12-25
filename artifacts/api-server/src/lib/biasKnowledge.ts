export interface KnowledgeChunk {
  id: string;
  division: "company" | "development" | "ai-studio" | "marketing" | "contact";
  route: string;
  titleAr: string;
  titleEn: string;
  content: string;
  keywords: string[];
}

export interface PortfolioSnapshot {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  clientName: string | null;
  year: number | null;
}

export const BIAS_VERIFIED_ROUTES: Record<string, { labelAr: string; labelEn: string }> = {
  "/": { labelAr: "الصفحة الرئيسية — WBIAS", labelEn: "WBIAS Home" },
  "/services": { labelAr: "خدمات WBIAS Development الهندسية (15 خدمة)", labelEn: "WBIAS Development Services" },
  "/ai-studio": { labelAr: "WBIAS Studio — استوديو الذكاء الاصطناعي", labelEn: "WBIAS Studio" },
  "/work": { labelAr: "معرض الأعمال التقنية", labelEn: "Engineering Portfolio" },
  "/start-project": { labelAr: "نموذج بدء مشروع تقني", labelEn: "Start a Tech Project" },
  "/marketing": { labelAr: "قسم WBIAS Digital للتسويق الرقمي", labelEn: "WBIAS Digital Division" },
  "/marketing/marketing-strategy": { labelAr: "استراتيجية التسويق", labelEn: "Marketing Strategy" },
  "/marketing/social-media-management": { labelAr: "إدارة منصات التواصل الاجتماعي", labelEn: "Social Media Management" },
  "/marketing/paid-advertising": { labelAr: "الإعلانات الممولة", labelEn: "Paid Advertising" },
  "/marketing/seo-optimization": { labelAr: "تحسين محركات البحث (SEO)", labelEn: "SEO Optimization" },
  "/marketing/content-creation": { labelAr: "صناعة المحتوى", labelEn: "Content Creation" },
  "/marketing/graphic-design-branding": { labelAr: "التصميم الجرافيكي والهوية البصرية", labelEn: "Graphic Design & Branding" },
  "/marketing/video-production-editing": { labelAr: "إنتاج ومونتاج الفيديو", labelEn: "Video Production & Editing" },
  "/marketing/media-production-podcasts": { labelAr: "الإنتاج الإعلامي والبودكاست", labelEn: "Media Production & Podcasts" },
  "/marketing/influencer-ugc-marketing": { labelAr: "التسويق عبر المؤثرين وUGC", labelEn: "Influencer & UGC Marketing" },
  "/marketing/digital-campaign-management": { labelAr: "إدارة الحملات الرقمية", labelEn: "Digital Campaign Management" },
  "/marketing/marketing-analytics-reporting": { labelAr: "تحليلات وتقارير الأداء التسويقي", labelEn: "Marketing Analytics & Reporting" },
  "/marketing/ai-marketing-automation": { labelAr: "التسويق بالذكاء الاصطناعي والأتمتة", labelEn: "AI Marketing & Automation" },
};

export const BIAS_KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "company-overview",
    division: "company",
    route: "/",
    titleAr: "نبذة عن شركة WBIAS",
    titleEn: "About WBIAS",
    content:
      "WBIAS شركة حلول تقنية ورقمية متكاملة تحول أفكار العملاء إلى منتجات ذكية ونظم نمو رقمية. تضم منظومة العمل: (1) WBIAS Development لتطوير الويب والموبايل وSaaS والأنظمة المؤسسية والألعاب، (2) WBIAS Cloud للبنية السحابية وDevOps والأمن السيبراني، (3) WBIAS AI لحلول الذكاء الاصطناعي والوكلاء المستقلين وأنظمة RAG ومعالجة العربية، (4) WBIAS Studio لاستوديو الذكاء الاصطناعي وبناء التجارب الذكية، (5) WBIAS Labs لمختبر البحث والتطوير والنماذج الابتكارية، (6) WBIAS Digital قسم التسويق الرقمي المتكامل (12 خدمة تسويقية وإبداعية وإعلانية). القيم الأساسية: الدقة، السرعة، السرية التامة وحماية بيانات العملاء، والجودة وفق معايير عالمية.",
    keywords: [
      "wbias", "bias", "بياس", "شركة", "من انتم", "about", "divisions", "اقسام", "قيم", "سرية", "جودة",
      "دقة", "سرعة", "platform", "منصة", "خدماتكم", "wbias ai", "wbias studio", "wbias digital",
      "wbias development", "wbias cloud", "wbias labs",
    ],
  },
  {
    id: "contact-sla-pricing",
    division: "contact",
    route: "/start-project",
    titleAr: "التواصل، الميزانيات الاسترشادية، ومواعيد الرد",
    titleEn: "Contact, Budget Brackets & Response SLA",
    content:
      "القنوات الرسمية الوحيدة لشركة WBIAS: البريد الإلكتروني للاستفسارات وطلبات المشاريع contact@wbias.com، وللتواصل السريع hello@wbias.com، وللمعلومات العامة info@wbias.com، وللدعم الفني support@wbias.com، وواتساب والمكالمات +20 113 422 3595 (https://wa.me/201134223595 / tel:+201134223595)، وحساب GitHub الرسمي github.com/hamo23bias-coder. زمن الاستجابة للطلبات والاستشارات: خلال 24 إلى 48 ساعة عمل مع خطة عمل مخصصة ومجانية. التسعير: لا توجد قائمة أسعار ثابتة معلنة لأن كل مشروع يعتمد على النطاق والتكاملات والجدول الزمني؛ نماذج الطلب تتيح نطاقات ميزانية استرشادية (أقل من $5,000، $5,000 - $15,000، $15,000 - $50,000، أكثر من $50,000، أو لم أحدد بعد).",
    keywords: [
      "تواصل", "contact", "email", "بريد", "ايميل", "whatsapp", "واتساب", "رقم", "هاتف",
      "سعر", "اسعار", "تكلفة", "ميزانية", "price", "pricing", "cost", "budget", "استشارة",
      "consultation", "48", "ساعة", "كم يكلف", "github",
    ],
  },
  {
    id: "dev-web-mobile-saas",
    division: "development",
    route: "/services",
    titleAr: "تطوير تطبيقات الويب والموبايل وأنظمة SaaS والمتاجر",
    titleEn: "Web, Mobile, SaaS & E-Commerce Engineering",
    content:
      "ضمن WBIAS Development (صفحة /services): نبني تطبيقات الويب القابلة للتوسع (React, Next.js, Node.js, PostgreSQL)، تطبيقات الجوال متعددة المنصات والأصلية (Flutter, React Native, iOS, Android)، أنظمة SaaS مخصصة (Multi-tenant, Billing, Auth, APIs)، حلول التجارة الإلكترونية وبوابات الدفع (Shopify, WooCommerce, Medusa, Payments)، وتطوير واجهات البرمجة APIs (REST, GraphQL, gRPC, Webhooks)، بالإضافة إلى الأنظمة المصممة خصيصاً حسب احتياج العميل (Custom Software).",
    keywords: [
      "ويب", "موقع", "تطبيق", "موبايل", "جوال", "متجر", "تجارة", "دفع", "saas", "api",
      "web", "website", "mobile", "app", "flutter", "react", "nextjs", "ecommerce", "shopify",
      "برمجة", "منصة", "نظام", "custom",
    ],
  },
  {
    id: "dev-enterprise-cloud-security-design",
    division: "development",
    route: "/services",
    titleAr: "الأنظمة المؤسسية، البيانات، السحابة، الأمن السيبراني، التصميم والألعاب",
    titleEn: "Enterprise ERP/CRM, Data, Cloud, Cybersecurity, UI/UX & Games",
    content:
      "تشمل الخدمات التقنية في /services أيضاً ضمن WBIAS Development وWBIAS Cloud: الأنظمة المؤسسية ERP/CRM (Odoo, SAP, CRM مخصص)، تحليل البيانات ولوحات القرار (Python, Pandas, Power BI, Tableau)، أتمتة الأعمال (n8n, Zapier, RPA, APIs)، الحوسبة السحابية وDevOps (AWS, Azure, Docker, Kubernetes, CI/CD)، الأمن السيبراني (Pentesting, SIEM, Zero Trust, Encryption)، تصميم UI/UX وأنظمة التصميم (Figma, Framer, Design Systems)، وتطوير الألعاب والتجارب التفاعلية (Unity, Unreal, WebGL, Godot).",
    keywords: [
      "erp", "crm", "odoo", "sap", "بيانات", "تحليل", "data", "analytics", "power bi",
      "أتمتة", "اتمتة", "automation", "n8n", "zapier", "rpa", "سحابة", "cloud", "aws",
      "devops", "docker", "kubernetes", "امن", "أمن", "سيبراني", "cybersecurity",
      "ui", "ux", "figma", "تصميم واجهات", "العاب", "ألعاب", "game", "unity", "webgl",
    ],
  },
  {
    id: "ai-studio-capabilities",
    division: "ai-studio",
    route: "/ai-studio",
    titleAr: "استوديو الذكاء الاصطناعي — WBIAS Studio",
    titleEn: "WBIAS Studio Capabilities",
    content:
      "قسم WBIAS Studio (/ai-studio) المدعوم بـ WBIAS AI ومختبر WBIAS Labs يبني حلول ذكاء اصطناعي مخصصة جاهزة للإنتاج من الصفر ويدمجها في أنظمة الشركة الحالية: (1) وكلاء AI المستقلون (Autonomous AI Agents) لأداء مهام متعددة الخطوات والربط مع الأدوات وMCP وLangChain، (2) أنظمة RAG المتقدمة لاسترجاع المعرفة من قواعد بيانات وملفات الشركة بدقة وسرعة باستخدام قواعد بيانات متجهية مثل Pinecone وWeaviate، (3) تخصيص النماذج اللغوية (Fine-tuning & Custom LLMs) بما في ذلك نماذج محلية مثل Ollama وFastAPI، (4) معالجة اللغة العربية (Arabic NLP) لتحليل النصوص واستخراج الكيانات وفهم السياق.",
    keywords: [
      "ذكاء اصطناعي", "ai", "ai studio", "استوديو", "وكيل", "وكلاء", "agent", "agents",
      "rag", "معرفة", "ملفات", "chatbot", "شات بوت", "مساعد ذكي", "llm", "nlp", "عربي",
      "langchain", "pinecone", "ollama", "fine-tuning", "أتمتة ذكية",
    ],
  },
  {
    id: "marketing-overview-pillars",
    division: "marketing",
    route: "/marketing",
    titleAr: "قسم WBIAS Digital — قسم التسويق الرقمي المتكامل",
    titleEn: "WBIAS Digital Division Overview & 4 Pillars",
    content:
      "WBIAS Digital (/marketing) هو قسم التسويق الرقمي المتخصص داخل WBIAS، ويضم 12 خدمة موزعة على 4 ركائز: (1) الاستراتيجية والنمو، (2) الإبداع والإنتاج الإعلامي، (3) الأداء والحملات المدفوعة والبحث، (4) البيانات والذكاء الاصطناعي للتسويق. ميزته الفريدة أنه مدعوم بفرق WBIAS Development وWBIAS AI مع تركيز على جودة العملاء المحتملين لا الأرقام الشكلية، وإتقان فعلي للعربية والإنجليزية، وملكية كاملة للعميل على حساباته الإعلانية وبياناته. مسار التنفيذ يبدأ بالتشخيص في الأيام 1-2 ثم هيكلة الرسالة والقنوات في 3-4 فالإنتاج وضبط القياس في 5-6 ثم الإطلاق والتحسين الأسبوعي من اليوم 7+.",
    keywords: [
      "تسويق", "ماركتنج", "marketing", "نمو", "مبيعات", "عملاء", "حملة", "حملات",
      "wbias digital", "bias marketing", "قسم التسويق", "استراتيجية", "ركائز", "ملكية",
    ],
  },
  {
    id: "marketing-strategy-social-content",
    division: "marketing",
    route: "/marketing/marketing-strategy",
    titleAr: "استراتيجية التسويق، السوشيال ميديا، صناعة المحتوى والهوية البصرية",
    titleEn: "Marketing Strategy, Social Media, Content & Branding Services",
    content:
      "ضمن ركيزتي الاستراتيجية والمحتوى في WBIAS Digital: (1) استراتيجية التسويق (/marketing/marketing-strategy): تشخيص السوق والمنافسين، تحديد ICP، هيكلة القمع Funnel، وخطة عمل 90 يوماً. (2) إدارة منصات التواصل الاجتماعي (/marketing/social-media-management): ضبط الصوت والهوية، تقويم شهري، إنتاج ونشر يومي، ومراجعة شهرية. (3) صناعة المحتوى (/marketing/content-creation): صياغة الرسائل التسويقية، المقالات والنسخ الإعلانية متعددة الصيغ بالعربية والإنجليزية. (4) التصميم الجرافيكي والهوية البصرية (/marketing/graphic-design-branding): التوجه البصري، استكشاف المفاهيم، بناء النظام البصري وتسليم ملفات الإنتاج.",
    keywords: [
      "استراتيجية", "strategy", "سوشيال", "social media", "تواصل اجتماعي", "انستقرام", "تيك توك",
      "محتوى", "كتابة", "copywriting", "content", "هوية", "لوغو", "شعار", "براند", "جرافيك",
      "branding", "graphic", "design",
    ],
  },
  {
    id: "marketing-video-podcast-influencer",
    division: "marketing",
    route: "/marketing/video-production-editing",
    titleAr: "إنتاج الفيديو، البودكاست، والمؤثرين وUGC",
    titleEn: "Video Production, Podcasts, Influencers & UGC Marketing",
    content:
      "خدمات الإنتاج والتأثير في WBIAS Digital: (1) إنتاج ومونتاج الفيديو (/marketing/video-production-editing): تصميم الـ Hook والسكربت، التصوير أو التجميع، المونتاج وتصحيح الألوان وهندسة الصوت مع نسخ إعلانية متعددة (Reels/Shorts/Ads). (2) الإنتاج الإعلامي والبودكاست (/marketing/media-production-podcasts): تصميم البرنامج، التحضير والتسجيل، الهندسة الصوتية والتقطيع إلى مقاطع قصيرة والتوزيع. (3) التسويق عبر المؤثرين وUGC (/marketing/influencer-ugc-marketing): اختيار المبدعين المناسبين، التوجيه الإبداعي، استلام المحتوى ومونتاجه للإعلانات وربط القياس والأداء.",
    keywords: [
      "فيديو", "مونتاج", "ريلز", "شورتس", "video", "editing", "reels", "بودكاست", "صوت",
      "اعلام", "إعلام", "podcast", "media", "مؤثرين", "مشهور", "ugc", "influencer", "creator",
    ],
  },
  {
    id: "marketing-paid-seo-campaigns-analytics-ai",
    division: "marketing",
    route: "/marketing/paid-advertising",
    titleAr: "الإعلانات الممولة، SEO، إدارة الحملات، تحليلات الأداء وأتمتة التسويق بالذكاء الاصطناعي",
    titleEn: "Paid Ads, SEO, Campaign Management, Marketing Analytics & AI Automation",
    content:
      "خدمات الأداء والبيانات والذكاء الاصطناعي في WBIAS Digital: (1) الإعلانات الممولة (/marketing/paid-advertising): Meta وGoogle وTikTok وLinkedIn مع ضبط Pixel وTracking واختبار A/B وربط صفحات الهبوط. (2) تحسين محركات البحث SEO (/marketing/seo-optimization): تدقيق تقني بالتعاون مع مهندسي الويب، بحث الكلمات المفتاحية بالعربية والإنجليزية، وتحسين صفحات الخدمات. (3) إدارة الحملات الرقمية (/marketing/digital-campaign-management): تخطيط وإطلاق وتنسيق الحملات المتكاملة. (4) تحليلات وتقارير الأداء (/marketing/marketing-analytics-reporting): خريطة أحداث، تتبع من جانب الخادم، ولوحات قياس Attribution. (5) التسويق بالذكاء الاصطناعي والأتمتة (/marketing/ai-marketing-automation): تأهيل العملاء المحتملين تلقائياً على مدار الساعة، أتمتة رحلة العميل وربط CRM.",
    keywords: [
      "اعلان", "إعلان", "اعلانات", "ممول", "ممولة", "ads", "paid", "meta", "google ads",
      "tiktok", "linkedin", "seo", "محركات البحث", "جوجل", "حملة", "حملات", "campaign",
      "تحليل", "تقارير", "pixel", "analytics", "attribution", "crm", "اتمتة التسويق", "ai marketing",
    ],
  },
];

const SYNONYMS: Array<[string, string[]]> = [
  ["موقع", ["web", "website", "ويب", "برمجة", "منصة", "saas"]],
  ["متجر", ["ecommerce", "تجارة", "shopify", "woocommerce", "دفع", "سلة"]],
  ["تطبيق", ["mobile", "app", "موبايل", "جوال", "flutter", "ios", "android"]],
  ["ذكاء", ["ai", "agent", "وكيل", "rag", "شات", "بوت", "automation", "أتمتة"]],
  ["تسويق", ["marketing", "اعلانات", "ممول", "سوشيال", "seo", "محتوى", "براند", "مبيعات"]],
  ["اعلان", ["paid", "ads", "meta", "google", "tiktok", "حملات", "ممول"]],
  ["فيديو", ["video", "reels", "مونتاج", "بودكاست", "ugc", "مؤثرين"]],
  ["سعر", ["pricing", "cost", "budget", "تكلفة", "ميزانية", "استشارة", "تواصل"]],
  ["تصميم", ["ui", "ux", "branding", "graphic", "هوية", "شعار", "figma"]],
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "") // Arabic diacritics
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s/-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(input: string): string[] {
  const norm = normalizeText(input);
  if (!norm) return [];
  const rawTokens = norm.split(" ").filter((t) => t.length >= 2);
  const expanded = new Set<string>(rawTokens);

  for (const token of rawTokens) {
    for (const [root, related] of SYNONYMS) {
      const normRoot = normalizeText(root);
      if (token.includes(normRoot) || related.some((r) => token.includes(normalizeText(r)))) {
        expanded.add(normRoot);
        for (const r of related) expanded.add(normalizeText(r));
      }
    }
  }
  return Array.from(expanded);
}

export function retrieveKnowledgeContext(options: {
  query: string;
  currentPath?: string;
  portfolioItems?: PortfolioSnapshot[];
  maxChunks?: number;
}): {
  chunksText: string;
  portfolioText: string;
  matchedRoutes: string[];
} {
  const { query, currentPath = "/", portfolioItems = [], maxChunks = 5 } = options;
  const tokens = tokenize(query);
  const isMarketingContext = currentPath.startsWith("/marketing");
  const isAiContext = currentPath.startsWith("/ai-studio");

  const scored = BIAS_KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;

    // Always keep high prior for company overview & contact/pricing policy on general queries
    if (chunk.id === "company-overview") score += 2;
    if (chunk.id === "contact-sla-pricing") score += 1.5;

    // Context boost from current route
    if (isMarketingContext && chunk.division === "marketing") score += 2.5;
    if (isAiContext && chunk.division === "ai-studio") score += 2.5;

    const searchable = normalizeText(
      `${chunk.titleAr} ${chunk.titleEn} ${chunk.content} ${chunk.keywords.join(" ")}`,
    );

    for (const tok of tokens) {
      if (chunk.keywords.some((kw) => normalizeText(kw) === tok)) {
        score += 4;
      } else if (searchable.includes(tok)) {
        score += 2;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const selected = scored.slice(0, maxChunks).map((s) => s.chunk);

  const chunksText = selected
    .map(
      (c) =>
        `[${c.division.toUpperCase()} | route: ${c.route}] ${c.titleAr} / ${c.titleEn}:\n${c.content}`,
    )
    .join("\n\n");

  const safePortfolio = portfolioItems.slice(0, 8);
  const portfolioText =
    safePortfolio.length > 0
      ? safePortfolio
          .map(
            (p) =>
              `- ${p.title} (${p.category}${p.year ? `, ${p.year}` : ""}): ${p.description.slice(0, 180)}${p.tags.length ? ` [Tags: ${p.tags.slice(0, 5).join(", ")}]` : ""}`,
          )
          .join("\n")
      : "No published portfolio rows are currently populated in the database (do NOT invent past projects or client case numbers).";

  return {
    chunksText,
    portfolioText,
    matchedRoutes: Array.from(new Set(selected.map((c) => c.route))),
  };
}
