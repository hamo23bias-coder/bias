import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Compass,
  Cpu,
  Layers,
  MessageCircle,
  Rocket,
  Send,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  MagneticButton,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';
import {
  AI_METRICS,
  AI_STACK_GROUPS,
  AI_STARTER_PROMPTS,
  openBiasAssistant,
} from './aiStudioData';

export function AiLiveLaunchpad() {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="bai-section bai-section--launchpad">
      <div className="bai-container">
        <div className="bai-head-row">
          <div className="bai-head-copy">
            <div className="bai-eyebrow">
              <Sparkles size={13} />
              <span>{isAr ? 'تجربة فورية مع مستشار WBIAS AI الذكي' : 'Live WBIAS AI Advisor'}</span>
            </div>
            <h2 className="bai-section-title bai-title-grad">
              {isAr
                ? 'ابدأ محادثة تقنية حقيقية بضغطة واحدة'
                : 'Launch a Real Technical Briefing in One Click'}
            </h2>
            <p className="bai-section-sub">
              {isAr
                ? 'اختر أي سيناريو ليُفتح مستشار WBIAS AI الذكي مباشرةً بالسؤال جاهزاً ومساعدتك على تخطيط الحل الأنسب.'
                : 'Pick a starter scenario to open the live WBIAS AI Advisor with your question pre-loaded.'}
            </p>
          </div>
        </div>

        <div className="bai-prompts-grid">
          {AI_STARTER_PROMPTS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => openBiasAssistant(item.prompt[lang])}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_PREMIUM }}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              whileTap={{ scale: 0.985 }}
              className="bai-prompt-card"
            >
              <div className="bai-prompt-top">
                <span className="bai-prompt-tag">{item.tag[lang]}</span>
                <span className="bai-prompt-arrow" aria-hidden="true">
                  <ArrowIcon size={14} />
                </span>
              </div>
              <h3 className="bai-prompt-title">{item.title[lang]}</h3>
              <p className="bai-prompt-quote">“{item.prompt[lang]}”</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiStackMatrix() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const groupIcons = [
    <Cpu size={16} key="cpu" />,
    <Layers size={16} key="layers" />,
    <Bot size={16} key="bot" />,
    <Wrench size={16} key="wrench" />,
  ];

  return (
    <section className="bai-section bai-section--stack">
      <div className="bai-container">
        <div className="bai-head-copy" style={{ marginBottom: '2rem' }}>
          <div className="bai-eyebrow">
            <Cpu size={13} />
            <span>{isAr ? 'مكدّس تقنيات الذكاء الاصطناعي' : 'AI Technology Matrix'}</span>
          </div>
          <h2 className="bai-section-title bai-title-grad">
            {isAr
              ? 'أدوات حديثة مختارة للإنتاج والأداء والخصوصية'
              : 'Modern Stack Chosen for Accuracy, Speed & Privacy'}
          </h2>
        </div>

        <div className="bai-stack-grid">
          {AI_STACK_GROUPS.map((grp, idx) => (
            <motion.div
              key={grp.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.07, ease: EASE_PREMIUM }}
            >
              <SpotlightCard
                className="bai-stack-card"
                spotlightColor="rgba(0, 210, 255, 0.14)"
                maxTilt={3}
              >
                <div className="bai-stack-head">
                  <span className="bai-stack-icon" aria-hidden="true">
                    {groupIcons[idx]}
                  </span>
                  <h3>{grp.title[lang]}</h3>
                </div>

                <div className="bai-stack-items">
                  {grp.items.map((tech) => (
                    <div key={tech.name} className="bai-tech-row">
                      <strong dir="ltr">{tech.name}</strong>
                      <span>{tech.role[lang]}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Verified Metrics Readout Ribbon */}
        <motion.div
          className="bai-metrics-bar"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_PREMIUM }}
        >
          {AI_METRICS.map((m, idx) => (
            <div key={idx} className={`bai-metric-cell ${idx > 0 ? 'has-divider' : ''}`}>
              <div className="bai-metric-num" dir="ltr">
                <AnimatedCounter value={m.num} decimals={m.decimals} duration={1.3} />
                <span>{m.suffix}</span>
              </div>
              <div className="bai-metric-lbl">{m.label[lang]}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function AiDeliveryRail() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const stages = [
    {
      num: '01',
      icon: <Compass size={18} />,
      title: isAr ? 'تحليل الاحتياج والبيانات' : 'Analyze Needs & Data',
      desc: isAr
        ? 'نحدد الهدف التجاري ومصادر البيانات ومعايير النجاح قبل اختيار النموذج.'
        : 'Aligning on business goals, data sources, and evaluation criteria first.',
    },
    {
      num: '02',
      icon: <Layers size={18} />,
      title: isAr ? 'اختيار الأدوات والمعمارية' : 'Select Stack & Architecture',
      desc: isAr
        ? 'نختار النموذج الأنسب وقاعدة البيانات المتجهية أو الاستضافة المحلية عبر Ollama.'
        : 'Matching the right LLM, vector store, orchestration, or local Ollama hosting.',
    },
    {
      num: '03',
      icon: <Cpu size={18} />,
      title: isAr ? 'بناء النموذج والتقييم' : 'Build & Evaluate Model',
      desc: isAr
        ? 'نطوّر النظام ونختبر جودة المخرجات وسرعتها باللغتين العربية والإنجليزية.'
        : 'Engineering the pipeline and validating accuracy across Arabic & English.',
    },
    {
      num: '04',
      icon: <Rocket size={18} />,
      title: isAr ? 'الدمج والإطلاق السلس' : 'Seamless Integration',
      desc: isAr
        ? 'ندمج الحل داخل موقعك أو تطبيقك وأدوات شركتك عبر واجهات API آمنة.'
        : 'Embedding directly into your web apps, workflows, and APIs cleanly.',
    },
  ];

  return (
    <section className="bai-section bai-section--rail">
      <div className="bai-container">
        <div className="bai-head-copy" style={{ marginBottom: '2.1rem' }}>
          <div className="bai-eyebrow">
            <span className="bai-pulse-dot" />
            <span>{isAr ? 'رحلة بناء الذكاء الاصطناعي' : 'AI Delivery Blueprint'}</span>
          </div>
          <h2 className="bai-section-title bai-title-grad">
            {isAr
              ? 'من الفكرة إلى نموذج جاهز للإنتاج'
              : 'From Idea to Production-Ready Model'}
          </h2>
        </div>

        <div className="bai-rail-grid">
          {stages.map((st, idx) => (
            <motion.div
              key={st.num}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: EASE_PREMIUM }}
              className="bai-rail-card"
            >
              <div className="bai-rail-top">
                <span className="bai-rail-icon" aria-hidden="true">{st.icon}</span>
                <span className="bai-rail-num" dir="ltr">{st.num}</span>
              </div>
              <h3>{st.title}</h3>
              <p>{st.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiFinaleCTA({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  return (
    <section className="bai-cta-section">
      <div className="bai-cta-bg" aria-hidden="true">
        <div className="bai-cta-ring bai-cta-ring--1" />
        <div className="bai-cta-ring bai-cta-ring--2" />
        <div className="bai-cta-glow" />
      </div>

      <div className="bai-container">
        <motion.div
          className="bai-cta-card"
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
        >
          <div className="bai-eyebrow bai-eyebrow--center">
            <span className="bai-pulse-dot" />
            <span>{isAr ? 'ابدأ مع WBIAS Studio' : 'Build with WBIAS Studio'}</span>
          </div>
          <h2 className="bai-cta-title">
            {isAr ? 'ابدأ مشروع AI اليوم' : 'Start Your AI Project Today'}
          </h2>
          <p className="bai-cta-desc">
            {isAr
              ? 'تواصل معنا لنناقش مشروعكم ونضع خطة عمل واضحة خلال 48 ساعة.'
              : "Reach out and we'll discuss your project and put together a clear action plan within 48 hours."}
          </p>

          <div className="bai-cta-actions">
            <MagneticButton>
              <button
                type="button"
                className="bhx-btn bhx-btn--primary"
                onClick={() =>
                  openBiasAssistant(
                    isAr
                      ? 'أريد بناء حل ذكاء اصطناعي أو وكيل AI مخصص لشركتي، كيف نبدأ؟'
                      : 'I want to build a custom AI agent or RAG system for my business—where should we start?',
                  )
                }
              >
                <Sparkles size={16} />
                <span>{isAr ? 'جرّب مستشار WBIAS AI الذكي الآن' : 'Try Live WBIAS AI Advisor'}</span>
              </button>
            </MagneticButton>
            <motion.button
              type="button"
              className="bhx-btn bhx-btn--glass"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                onNavigate('/start-project');
                window.scrollTo({ top: 0 });
              }}
            >
              <Send size={15} className="bhx-btn-icon" />
              <span>{t('nav_cta')}</span>
            </motion.button>
            <motion.a
              href="https://wa.me/201134223595"
              target="_blank"
              rel="noreferrer"
              className="bhx-btn bhx-btn--glass"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
