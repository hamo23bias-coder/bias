export type AiCapabilityId = 'agents' | 'rag' | 'llm' | 'nlp';

export interface AiPipelineStep {
  id: string;
  label: { ar: string; en: string };
  meta: { ar: string; en: string };
}

export interface AiCapability {
  id: AiCapabilityId;
  num: string;
  code: string;
  name: { ar: string; en: string };
  short: { ar: string; en: string };
  desc: { ar: string; en: string };
  pct: number;
  pctLabel: { ar: string; en: string };
  useCases: { ar: string[]; en: string[] };
  tools: string[];
  pipeline: AiPipelineStep[];
  assistantPrompt: { ar: string; en: string };
}

export const AI_CAPABILITIES: AiCapability[] = [
  {
    id: 'agents',
    num: '01',
    code: 'AGENT_OS',
    name: { ar: 'وكلاء AI المستقلون', en: 'Autonomous AI Agents' },
    short: { ar: 'وكلاء AI', en: 'AI Agents' },
    desc: {
      ar: 'وكلاء ذكاء اصطناعي يعملون بشكل مستقل — يؤدون مهام متعددة الخطوات ويتكاملون مع أدواتكم.',
      en: 'Autonomous AI agents that work independently — executing multi-step tasks and integrating with your tools.',
    },
    pct: 0.95,
    pctLabel: { ar: 'نضج الخدمة: 95%', en: 'Service Maturity: 95%' },
    useCases: {
      ar: [
        'وكلاء خدمة عملاء ومبيعات متصلون بـ CRM وواتساب',
        'تنفيذ مهام بحث وتلخيص وتصنيف متعددة الخطوات',
        'ربط مباشر مع أدوات الشركة عبر APIs وMCP',
      ],
      en: [
        'Support and sales agents wired to CRM and WhatsApp',
        'Multi-step research, triage, and summary execution',
        'Direct tool integration via APIs and MCP protocols',
      ],
    },
    tools: ['LangChain', 'GPT-4o', 'Claude 3.5', 'FastAPI'],
    pipeline: [
      { id: 'trigger', label: { ar: 'طلب المستخدم', en: 'User Goal' }, meta: { ar: 'Input', en: 'Input' } },
      { id: 'plan', label: { ar: 'تخطيط واستدلال', en: 'Reasoning' }, meta: { ar: 'LLM Core', en: 'LLM Core' } },
      { id: 'tools', label: { ar: 'استدعاء الأدوات', en: 'Tool Calls' }, meta: { ar: 'API / MCP', en: 'API / MCP' } },
      { id: 'guard', label: { ar: 'تحقق وأمان', en: 'Guardrails' }, meta: { ar: 'Verify', en: 'Verify' } },
      { id: 'act', label: { ar: 'تنفيذ النتيجة', en: 'Outcome' }, meta: { ar: 'Live Sync', en: 'Live Sync' } },
    ],
    assistantPrompt: {
      ar: 'أريد بناء وكيل AI مستقل يتكامل مع أدوات شركتي وينفذ مهام متعددة الخطوات. كيف نخطط له؟',
      en: 'I want to build an autonomous AI agent integrated with my company tools for multi-step tasks. How should we plan it?',
    },
  },
  {
    id: 'rag',
    num: '02',
    code: 'RAG_ENGINE',
    name: { ar: 'أنظمة RAG المتقدمة', en: 'Advanced RAG Systems' },
    short: { ar: 'أنظمة RAG', en: 'RAG Systems' },
    desc: {
      ar: 'استرجاع المعلومات من قواعد بياناتكم وملفاتكم بدقة عالية وسرعة فائقة باستخدام آخر تقنيات الذكاء الاصطناعي.',
      en: 'Retrieve information from your databases and files with high accuracy and speed using the latest AI technologies.',
    },
    pct: 0.92,
    pctLabel: { ar: 'نضج الخدمة: 92%', en: 'Service Maturity: 92%' },
    useCases: {
      ar: [
        'محركات بحث ومعرفة داخلية للأرشيفات والمستندات القانونية والإدارية',
        'إجابات موثّقة مرتبطة بالمصدر لتقليل الهلوسة في الردود',
        'فهرسة متجهية سريعة للملفات العربية والإنجليزية',
      ],
      en: [
        'Internal knowledge search across archives and legal/ops docs',
        'Source-grounded answers minimizing hallucinations',
        'Fast vector indexing for Arabic and English corpora',
      ],
    },
    tools: ['LlamaIndex', 'Pinecone', 'Weaviate', 'FastAPI'],
    pipeline: [
      { id: 'docs', label: { ar: 'ملفاتك وبياناتك', en: 'Source Docs' }, meta: { ar: 'PDF / DB', en: 'PDF / DB' } },
      { id: 'chunk', label: { ar: 'تقطيع وتضمين', en: 'Chunk & Embed' }, meta: { ar: 'Vectors', en: 'Vectors' } },
      { id: 'index', label: { ar: 'قاعدة متجهية', en: 'Vector Store' }, meta: { ar: 'Pinecone', en: 'Pinecone' } },
      { id: 'retrieve', label: { ar: 'استرجاع السياق', en: 'Retrieval' }, meta: { ar: 'Top-K', en: 'Top-K' } },
      { id: 'answer', label: { ar: 'إجابة موثّقة', en: 'Cited Answer' }, meta: { ar: 'Grounded', en: 'Grounded' } },
    ],
    assistantPrompt: {
      ar: 'لدينا مستندات وقواعد بيانات ونريد بناء نظام RAG للبحث والإجابة بدقة بالعربية والإنجليزية.',
      en: 'We have internal documents and databases and want to build an accurate bilingual RAG system.',
    },
  },
  {
    id: 'llm',
    num: '03',
    code: 'MODEL_LAB',
    name: { ar: 'نماذج لغوية مخصصة', en: 'Custom Language Models' },
    short: { ar: 'نماذج مخصصة', en: 'Custom LLMs' },
    desc: {
      ar: 'Fine-tuning وتخصيص النماذج اللغوية الكبيرة لتناسب احتياجات عملكم وبياناتكم بشكل دقيق.',
      en: 'Fine-tuning and customizing large language models to precisely fit your business needs and data.',
    },
    pct: 0.88,
    pctLabel: { ar: 'نضج الخدمة: 88%', en: 'Service Maturity: 88%' },
    useCases: {
      ar: [
        'تكييف النماذج مع مصطلحات قطاعك ونبرة علامتك التجارية',
        'تشغيل نماذج محلية خاصة عبر Ollama للحفاظ على خصوصية البيانات',
        'بناء معايير تقييم دقيقة لمقارنة الأداء قبل النشر',
      ],
      en: [
        'Adapting models to domain terminology and brand tone',
        'Private local model hosting via Ollama for sensitive data',
        'Structured eval benchmarks comparing quality pre-launch',
      ],
    },
    tools: ['GPT-4o', 'Claude 3.5', 'Ollama', 'FastAPI'],
    pipeline: [
      { id: 'data', label: { ar: 'تجهيز البيانات', en: 'Curated Data' }, meta: { ar: 'Pairs', en: 'Pairs' } },
      { id: 'tune', label: { ar: 'ضبط وتخصيص', en: 'Fine-Tuning' }, meta: { ar: 'Adapter', en: 'Adapter' } },
      { id: 'eval', label: { ar: 'تقييم الدقة', en: 'Evaluation' }, meta: { ar: 'Metrics', en: 'Metrics' } },
      { id: 'host', label: { ar: 'استضافة مرنة', en: 'Serving' }, meta: { ar: 'Cloud/Local', en: 'Cloud/Local' } },
      { id: 'api', label: { ar: 'تكامل API', en: 'Live API' }, meta: { ar: 'FastAPI', en: 'FastAPI' } },
    ],
    assistantPrompt: {
      ar: 'أفكر في تخصيص نموذج لغوي (Fine-tuning) أو تشغيل نموذج محلي خاص لشركتنا. ما الأنسب؟',
      en: 'I am considering fine-tuning a language model or hosting a private local model via Ollama. What fits best?',
    },
  },
  {
    id: 'nlp',
    num: '04',
    code: 'ARABIC_NLP',
    name: { ar: 'معالجة اللغة العربية', en: 'Arabic NLP Processing' },
    short: { ar: 'NLP العربية', en: 'Arabic NLP' },
    desc: {
      ar: 'حلول NLP متخصصة للغة العربية — تحليل النصوص، استخراج الكيانات، وفهم السياق بدقة عالية.',
      en: 'Specialized NLP solutions for the Arabic language — text analysis, entity extraction, and context understanding.',
    },
    pct: 0.9,
    pctLabel: { ar: 'نضج الخدمة: 90%', en: 'Service Maturity: 90%' },
    useCases: {
      ar: [
        'تحليل المشاعر والآراء وفهم اللهجات العربية في التفاعل مع العملاء',
        'استخراج الكيانات والأسماء والتواريخ من العقود والرسائل تلقائياً',
        'تلخيص المستندات والترجمة السياقية بين العربية والإنجليزية',
      ],
      en: [
        'Sentiment and feedback classification across Arabic text',
        'Automated entity extraction from contracts and messages',
        'Context-aware summarization across Arabic and English',
      ],
    },
    tools: ['GPT-4o', 'Claude 3.5', 'LangChain', 'LlamaIndex'],
    pipeline: [
      { id: 'raw', label: { ar: 'نصوص عربية', en: 'Arabic Text' }, meta: { ar: 'Input', en: 'Input' } },
      { id: 'norm', label: { ar: 'تنظيف وفهم', en: 'Normalize' }, meta: { ar: 'Morphology', en: 'Morphology' } },
      { id: 'ner', label: { ar: 'استخراج كيانات', en: 'Entity / NER' }, meta: { ar: 'Extract', en: 'Extract' } },
      { id: 'ctx', label: { ar: 'تحليل السياق', en: 'Context Core' }, meta: { ar: 'Classify', en: 'Classify' } },
      { id: 'json', label: { ar: 'مخرجات منظمة', en: 'Structured Out' }, meta: { ar: 'JSON / UI', en: 'JSON / UI' } },
    ],
    assistantPrompt: {
      ar: 'نحتاج حلول معالجة لغة عربية (NLP) لتحليل النصوص واستخراج الكيانات من بياناتنا.',
      en: 'We need Arabic NLP solutions for text analysis, entity extraction, and context understanding.',
    },
  },
];

export const AI_STACK_GROUPS = [
  {
    id: 'models',
    title: { ar: 'النماذج اللغوية', en: 'Language Models' },
    items: [
      { name: 'GPT-4o', role: { ar: 'نموذج لغوي', en: 'Language Model' } },
      { name: 'Claude 3.5', role: { ar: 'نموذج لغوي', en: 'Language Model' } },
    ],
  },
  {
    id: 'orchestration',
    title: { ar: 'أُطر العمل والـ RAG', en: 'Orchestration & RAG' },
    items: [
      { name: 'LangChain', role: { ar: 'إطار عمل', en: 'Framework' } },
      { name: 'LlamaIndex', role: { ar: 'RAG Framework', en: 'RAG Framework' } },
    ],
  },
  {
    id: 'memory',
    title: { ar: 'الذاكرة المتجهية', en: 'Vector Databases' },
    items: [
      { name: 'Pinecone', role: { ar: 'قاعدة بيانات متجهية', en: 'Vector DB' } },
      { name: 'Weaviate', role: { ar: 'قاعدة بيانات متجهية', en: 'Vector DB' } },
    ],
  },
  {
    id: 'runtime',
    title: { ar: 'التشغيل والخصوصية', en: 'Serving & Local Runtime' },
    items: [
      { name: 'FastAPI', role: { ar: 'خادم API', en: 'API Server' } },
      { name: 'Ollama', role: { ar: 'نماذج محلية', en: 'Local Models' } },
    ],
  },
];

export const AI_METRICS = [
  { num: 94.7, decimals: 1, suffix: '%', label: { ar: 'أعلى دقة نموذج', en: 'Top Model Accuracy' } },
  { num: 20, decimals: 0, suffix: '+', label: { ar: 'نموذج AI مُطوَّر', en: 'AI Models Built' } },
  { num: 5, decimals: 0, suffix: '+', label: { ar: 'لغات مدعومة', en: 'Languages Supported' } },
  { num: 100, decimals: 0, suffix: '%', label: { ar: 'مشاريع مُسلَّمة في وقتها', en: 'On-Time Delivery' } },
];

export const AI_STARTER_PROMPTS = [
  {
    id: 'p-rag',
    tag: { ar: 'نظام RAG', en: 'RAG System' },
    title: { ar: 'اربط مستنداتك بمساعد يجيب بدقة', en: 'Ground an assistant in your docs' },
    prompt: {
      ar: 'كيف يمكن بناء نظام RAG للبحث والإجابة من مستندات شركتنا باللغتين العربية والإنجليزية؟',
      en: 'How can we build a RAG system to search and answer from our Arabic and English company docs?',
    },
  },
  {
    id: 'p-agent',
    tag: { ar: 'وكيل AI', en: 'AI Agent' },
    title: { ar: 'أتمت خدمة العملاء والمهام اليومية', en: 'Automate support & multi-step ops' },
    prompt: {
      ar: 'أريد بناء وكيل AI مستقل يتعامل مع استفسارات العملاء ويتكامل مع أدوات شركتنا.',
      en: 'I want to build an autonomous AI agent for customer queries integrated with our internal tools.',
    },
  },
  {
    id: 'p-local',
    tag: { ar: 'خصوصية البيانات', en: 'Local Models' },
    title: { ar: 'شغّل نموذجاً محلياً خاصاً عبر Ollama', en: 'Host a private model with Ollama' },
    prompt: {
      ar: 'ما خيارات تشغيل نماذج ذكاء اصطناعي محلية خاصة للحفاظ على سرية بيانات مؤسستنا؟',
      en: 'What are our options for hosting private local AI models with Ollama to protect sensitive data?',
    },
  },
  {
    id: 'p-nlp',
    tag: { ar: 'NLP العربية', en: 'Arabic NLP' },
    title: { ar: 'استخرج البيانات وحلّل النصوص العربية', en: 'Extract entities from Arabic text' },
    prompt: {
      ar: 'نحتاج حل معالجة لغة عربية لتحليل النصوص واستخراج الكيانات وتلخيص التقارير تلقائياً.',
      en: 'We need an Arabic NLP pipeline to analyze text, extract entities, and summarize reports.',
    },
  },
];

export function openBiasAssistant(prompt: string) {
  window.dispatchEvent(
    new CustomEvent('bias:open-assistant', {
      detail: { prompt },
    }),
  );
}
