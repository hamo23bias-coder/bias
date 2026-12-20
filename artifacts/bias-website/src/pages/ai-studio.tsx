import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';

const aiCapabilities = [
  {
    num: '01',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.1-.4 2.1-1.1 2.9L12 12l-2.9-3.1A4 4 0 0 1 12 2z"/><path d="M12 12l-2.9 3.1A4 4 0 0 0 12 22a4 4 0 0 0 2.9-6.9L12 12z"/></svg>,
    name_ar: 'وكلاء AI المستقلون',
    name_en: 'Autonomous AI Agents',
    desc_ar: 'وكلاء ذكاء اصطناعي يعملون بشكل مستقل — يؤدون مهام متعددة الخطوات ويتكاملون مع أدواتكم.',
    desc_en: 'Autonomous AI agents that work independently — executing multi-step tasks and integrating with your tools.',
    pct: 0.95,
    pct_ar: 'نضج الخدمة: 95%',
    pct_en: 'Service Maturity: 95%',
  },
  {
    num: '02',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    name_ar: 'أنظمة RAG المتقدمة',
    name_en: 'Advanced RAG Systems',
    desc_ar: 'استرجاع المعلومات من قواعد بياناتكم وملفاتكم بدقة عالية وسرعة فائقة باستخدام آخر تقنيات الذكاء الاصطناعي.',
    desc_en: 'Retrieve information from your databases and files with high accuracy and speed using the latest AI technologies.',
    pct: 0.92,
    pct_ar: 'نضج الخدمة: 92%',
    pct_en: 'Service Maturity: 92%',
  },
  {
    num: '03',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>,
    name_ar: 'نماذج لغوية مخصصة',
    name_en: 'Custom Language Models',
    desc_ar: 'Fine-tuning وتخصيص النماذج اللغوية الكبيرة لتناسب احتياجات عملكم وبياناتكم بشكل دقيق.',
    desc_en: 'Fine-tuning and customizing large language models to precisely fit your business needs and data.',
    pct: 0.88,
    pct_ar: 'نضج الخدمة: 88%',
    pct_en: 'Service Maturity: 88%',
  },
  {
    num: '04',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    name_ar: 'معالجة اللغة العربية',
    name_en: 'Arabic NLP Processing',
    desc_ar: 'حلول NLP متخصصة للغة العربية — تحليل النصوص، استخراج الكيانات، وفهم السياق بدقة عالية.',
    desc_en: 'Specialized NLP solutions for the Arabic language — text analysis, entity extraction, and context understanding.',
    pct: 0.90,
    pct_ar: 'نضج الخدمة: 90%',
    pct_en: 'Service Maturity: 90%',
  },
];

const techStack = [
  { name: 'GPT-4o', cat_ar: 'نموذج لغوي', cat_en: 'Language Model' },
  { name: 'Claude 3.5', cat_ar: 'نموذج لغوي', cat_en: 'Language Model' },
  { name: 'LangChain', cat_ar: 'إطار عمل', cat_en: 'Framework' },
  { name: 'LlamaIndex', cat_ar: 'RAG Framework', cat_en: 'RAG Framework' },
  { name: 'Pinecone', cat_ar: 'قاعدة بيانات متجهية', cat_en: 'Vector DB' },
  { name: 'Weaviate', cat_ar: 'قاعدة بيانات متجهية', cat_en: 'Vector DB' },
  { name: 'FastAPI', cat_ar: 'خادم API', cat_en: 'API Server' },
  { name: 'Ollama', cat_ar: 'نماذج محلية', cat_en: 'Local Models' },
];

export default function AiStudio() {
  const { t, lang } = useI18n();
  const [, navigate] = useLocation();
  const isAr = lang === 'ar';

  return (
    <Layout>
      {/* Hero */}
      <section className="b-section" style={{ background: 'var(--navy-900)', paddingTop: '10rem', minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="b-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          >
            <div className="b-sec-eyebrow">{t('ai_eyebrow')}</div>
            <h1 className="b-sec-title" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>
              <span className="b-grad-text">{t('ai_title')}</span>
            </h1>
            <p className="b-sec-subtitle" style={{ maxWidth: 620 }}>{t('ai_subtitle')}</p>
          </motion.div>

          {/* Big AI hero card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_PREMIUM }}
            style={{ marginTop: '3rem' }}
          >
            <SpotlightCard className="b-ai-hero-card" spotlightColor="rgba(0, 210, 255, 0.16)" maxTilt={2}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <div style={{ width: 64, height: 64, background: 'var(--glow-blue)', border: '1px solid rgba(56,102,255,0.2)', borderRadius: 'var(--radius-old-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg viewBox="0 0 24 24" style={{ width: 32, height: 32, stroke: 'var(--neon-cyan)', strokeWidth: 1.5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
                  <path d="M12 2a4 4 0 0 1 4 4c0 1.1-.4 2.1-1.1 2.9L12 12l-2.9-3.1A4 4 0 0 1 12 2z"/>
                  <path d="M12 12l-2.9 3.1A4 4 0 0 0 12 22a4 4 0 0 0 2.9-6.9L12 12z"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: '0.62rem', color: 'var(--neon-cyan)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.3rem' }}>
                  {isAr ? 'استوديو الذكاء الاصطناعي' : 'AI Studio'}
                </div>
                <div style={{ fontSize: 'clamp(1.4rem,2.5vw,2rem)', fontWeight: 900, color: 'var(--text-bright)', letterSpacing: '-0.03em', lineHeight: 1.2 }}>
                  {isAr ? 'من الفكرة إلى نموذج جاهز للإنتاج' : 'From Idea to Production-Ready Model'}
                </div>
              </div>
            </div>
            <p style={{ color: 'var(--muted-light)', fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '2rem', maxWidth: 700 }}>
              {isAr
                ? 'نبني حلول ذكاء اصطناعي مخصصة من الصفر — نحلل احتياجاتكم، نختار الأدوات المناسبة، نبني النموذج، وندمجه في أنظمتكم الحالية بسلاسة.'
                : 'We build custom AI solutions from scratch — analyzing your needs, selecting the right tools, building the model, and integrating it into your existing systems seamlessly.'}
            </p>
            {/* Tech pills */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {techStack.map(tech => (
                <div key={tech.name} style={{ padding: '0.35rem 0.9rem', background: 'rgba(56,102,255,0.08)', border: '1px solid rgba(56,102,255,0.15)', borderRadius: 'var(--radius-old-md)', fontSize: '0.72rem', fontWeight: 600, color: 'var(--neon-blue-light)' }}>
                  {tech.name} <span style={{ color: 'var(--muted-color)', fontWeight: 400 }}>· {isAr ? tech.cat_ar : tech.cat_en}</span>
                </div>
              ))}
            </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="b-section" style={{ background: 'var(--navy-800)' }}>
        <div className="b-container">
          <div className="b-sec-eyebrow">{isAr ? 'قدراتنا' : 'Our Capabilities'}</div>
          <h2 className="b-sec-title">{isAr ? 'ما نبنيه لكم' : 'What We Build for You'}</h2>
          <div className="b-svc-grid">
            {aiCapabilities.map((cap, i) => (
              <motion.div
                key={cap.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_PREMIUM }}
              >
                <SpotlightCard className="b-svc-card" spotlightColor="rgba(0, 210, 255, 0.18)" maxTilt={4}>
                  <div className="b-svc-num">{cap.num}</div>
                  <div className="b-svc-icon">{cap.icon}</div>
                  <div className="b-svc-name">{isAr ? cap.name_ar : cap.name_en}</div>
                  <div className="b-svc-tools">{isAr ? cap.desc_ar : cap.desc_en}</div>
                  <div className="b-svc-bar-track">
                    <motion.div
                      className="b-svc-bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${cap.pct * 100}%` }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.85, delay: 0.15, ease: EASE_PREMIUM }}
                    />
                  </div>
                  <div className="b-svc-pct">{isAr ? cap.pct_ar : cap.pct_en}</div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="b-section" style={{ background: 'var(--navy-900)' }}>
        <div className="b-container">
          <div className="b-sec-eyebrow">{isAr ? 'إنجازات AI' : 'AI Achievements'}</div>
          <h2 className="b-sec-title b-grad-text">{isAr ? 'أرقام تتكلم' : 'Numbers That Speak'}</h2>
          <div className="b-trust-grid">
            {[
              { num: 94.7, decimals: 1, suffix: '%', label: isAr ? 'أعلى دقة نموذج' : 'Top Model Accuracy' },
              { num: 20, decimals: 0, suffix: '+', label: isAr ? 'نموذج AI مُطوَّر' : 'AI Models Built' },
              { num: 5, decimals: 0, suffix: '+', label: isAr ? 'لغة مدعومة' : 'Languages Supported' },
              { num: 100, decimals: 0, suffix: '%', label: isAr ? 'مشاريع مُسلَّمة في وقتها' : 'On-Time Delivery' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="b-trust-item"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_PREMIUM }}
              >
                <div className="b-trust-num">
                  <AnimatedCounter value={item.num} decimals={item.decimals} duration={1.3} />
                  <span>{item.suffix}</span>
                </div>
                <div className="b-trust-label">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="b-section" style={{ background: 'var(--navy-800)', textAlign: 'center' }}>
        <div className="b-container">
          <h2 className="b-sec-title">{isAr ? 'ابدأ مشروع AI اليوم' : 'Start Your AI Project Today'}</h2>
          <p style={{ color: 'var(--muted-light)', fontSize: '1rem', lineHeight: 1.9, maxWidth: 520, margin: '0 auto 2.5rem' }}>
            {isAr
              ? 'تواصل معنا لنناقش مشروعكم ونضع خطة عمل واضحة خلال 48 ساعة.'
              : 'Reach out and we\'ll discuss your project and put together a clear action plan within 48 hours.'}
          </p>
          <div style={{ display: 'flex', gap: '0.9rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="b-btn-main"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('bias:open-assistant', {
                    detail: {
                      prompt: isAr
                        ? 'أريد بناء حل ذكاء اصطناعي أو وكيل AI مخصص لشركتي، كيف نبدأ؟'
                        : 'I want to build a custom AI agent or RAG system for my business—where should we start?',
                    },
                  }),
                )
              }
            >
              {isAr ? 'جرّب مستشار Bias الذكي الآن' : 'Try Live Bias AI Advisor'}
            </button>
            <button className="b-btn-ghost" onClick={() => navigate('/start-project')}>
              {t('nav_cta')}
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
