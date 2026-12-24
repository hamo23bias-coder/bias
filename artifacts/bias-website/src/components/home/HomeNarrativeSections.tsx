import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bot,
  Check,
  Code2,
  CreditCard,
  Database,
  Globe,
  Headphones,
  Layers,
  MessageCircle,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  MagneticButton,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';

interface NavigateProps {
  onNavigate: (path: string) => void;
}

/* ── 4. Selected Projects Showcase (upgrades dated b-case-grid) ── */
const PROJECTS = [
  {
    id: 'legal-rag',
    tone: 'cyan',
    icon: <Bot size={20} strokeWidth={1.9} />,
    tags: ['Python', 'LLM', 'RAG'],
    nameKey: 'svc1_name' as const,
    categoryAr: 'ذكاء اصطناعي واسترجاع بيانات',
    categoryEn: 'AI & Knowledge Retrieval',
    descAr: 'نظام ذكاء اصطناعي يقرأ ويلخص ويجيب على أسئلة من أرشيف قانوني ضخم باللغتين العربية والإنجليزية بدقة 94.7%.',
    descEn: 'An AI system that reads, summarizes and answers questions from a large legal archive in Arabic & English with 94.7% accuracy.',
    visual: (
      <div className="bhs-case-wire bhs-case-wire--rag" dir="ltr" aria-hidden="true">
        <div className="bhs-wire-chip"><Database size={12} /><span>Docs</span></div>
        <span className="bhs-wire-connector" />
        <div className="bhs-wire-chip is-glow"><Sparkles size={12} /><span>RAG</span></div>
        <span className="bhs-wire-connector" />
        <div className="bhs-wire-chip"><Bot size={12} /><span>Answer</span></div>
      </div>
    ),
  },
  {
    id: 'marketplace',
    tone: 'blue',
    icon: <ShoppingBag size={20} strokeWidth={1.9} />,
    tags: ['React', 'Node.js', 'Stripe'],
    nameKey: 'svc3_name' as const,
    categoryAr: 'منصة تجارة إلكترونية B2C',
    categoryEn: 'B2C Commerce Platform',
    descAr: 'منصة B2C كاملة مع إدارة المخزون وتكامل بوابة الدفع وتطبيق موبايل — تتعامل مع أكثر من 10,000 معاملة شهرياً.',
    descEn: 'Full B2C marketplace with inventory management, payment gateway integration, and mobile app — handling 10K+ transactions monthly.',
    visual: (
      <div className="bhs-case-wire bhs-case-wire--web" aria-hidden="true">
        <div className="bhs-wire-window">
          <div className="bhs-wire-dots"><span /><span /><span /></div>
          <div className="bhs-wire-row">
            <span className="bhs-wire-block is-main" />
            <span className="bhs-wire-block" />
          </div>
          <div className="bhs-wire-bar" />
        </div>
      </div>
    ),
  },
  {
    id: 'fintech-mobile',
    tone: 'indigo',
    icon: <CreditCard size={20} strokeWidth={1.9} />,
    tags: ['Flutter', 'iOS', 'Android'],
    nameKey: 'svc4_name' as const,
    categoryAr: 'تطبيق مالي ذكي للجوال',
    categoryEn: 'Mobile Fintech App',
    descAr: 'تطبيق بنكي للجوال بمصادقة بيومترية وتحويلات فورية وتحليلات للإنفاق — تقييم 4.8 نجوم على متجري التطبيقات.',
    descEn: 'Mobile banking app with biometric auth, instant transfers, and spending analytics — 4.8 stars on both app stores.',
    visual: (
      <div className="bhs-case-wire bhs-case-wire--mobile" aria-hidden="true">
        <div className="bhs-wire-phone">
          <span className="bhs-wire-notch" />
          <span className="bhs-wire-card" />
          <div className="bhs-wire-mini-bars">
            <span style={{ height: '38%' }} />
            <span style={{ height: '58%' }} />
            <span style={{ height: '48%' }} />
            <span style={{ height: '84%' }} className="is-bright" />
          </div>
        </div>
        <div className="bhs-wire-float-badge" dir="ltr">
          <Smartphone size={12} />
          <span>iOS · Android</span>
        </div>
      </div>
    ),
  },
];

export function HomeSelectedWork({ onNavigate }: NavigateProps) {
  const { t, lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="bhs-section bhs-section--work">
      <div className="bhs-bg-glow bhs-bg-glow--end" aria-hidden="true" />
      <div className="bhs-container">
        <div className="bhs-head-row">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="bhs-head-copy"
          >
            <div className="bhs-eyebrow">
              <span className="bhs-eyebrow-dot" />
              <span>{t('case_eyebrow')}</span>
            </div>
            <h2 className="bhs-title bhs-title-grad">{t('case_title')}</h2>
            <p className="bhs-subtitle">{t('case_subtitle')}</p>
          </motion.div>

          <motion.button
            type="button"
            className="bhs-ghost-btn bhs-head-cta"
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              onNavigate('/work');
              window.scrollTo({ top: 0 });
            }}
          >
            <span>{isAr ? 'عرض جميع الأعمال' : 'View All Work'}</span>
            <ArrowIcon size={16} />
          </motion.button>
        </div>

        <div className="bhs-work-grid">
          {PROJECTS.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_PREMIUM }}
            >
              <SpotlightCard
                className={`bhs-work-card bhs-tone--${proj.tone}`}
                spotlightColor="rgba(0, 210, 255, 0.15)"
                maxTilt={3.2}
              >
                <div className="bhs-work-banner">
                  <div className="bhs-work-grid-bg" aria-hidden="true" />
                  <div className="bhs-work-banner-top">
                    <span className="bhs-work-badge-icon" aria-hidden="true">
                      {proj.icon}
                    </span>
                    <span className="bhs-work-cat">
                      {isAr ? proj.categoryAr : proj.categoryEn}
                    </span>
                  </div>
                  {proj.visual}
                </div>

                <div className="bhs-work-body">
                  <div className="bhs-work-tags">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="bhs-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="bhs-work-name">{t(proj.nameKey)}</h3>
                  <p className="bhs-work-desc">{isAr ? proj.descAr : proj.descEn}</p>

                  <div className="bhs-work-foot">
                    <button
                      type="button"
                      className="bhs-work-link is-primary"
                      onClick={() => {
                        onNavigate('/work');
                        window.scrollTo({ top: 0 });
                      }}
                    >
                      <span>{t('case_view')}</span>
                      <ArrowIcon size={14} />
                    </button>
                    <button
                      type="button"
                      className="bhs-work-link"
                      onClick={() => {
                        onNavigate('/services');
                        window.scrollTo({ top: 0 });
                      }}
                    >
                      <Code2 size={14} />
                      <span>{t('case_tech')}</span>
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 5. Company Identity & 2x2 Glass Values (upgrades flat b-company-strip) ── */
const VALUES = [
  {
    icon: <Target size={20} strokeWidth={1.9} />,
    titleKey: 'val_precision' as const,
    subKey: 'val_precision_sub' as const,
  },
  {
    icon: <Zap size={20} strokeWidth={1.9} />,
    titleKey: 'val_speed' as const,
    subKey: 'val_speed_sub' as const,
  },
  {
    icon: <ShieldCheck size={20} strokeWidth={1.9} />,
    titleKey: 'val_confidentiality' as const,
    subKey: 'val_confidentiality_sub' as const,
  },
  {
    icon: <Award size={20} strokeWidth={1.9} />,
    titleKey: 'val_quality' as const,
    subKey: 'val_quality_sub' as const,
  },
];

export function HomeCompanyManifesto() {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  return (
    <section className="bhs-section bhs-section--company">
      <div className="bhs-container">
        <div className="bhs-company-card">
          <motion.div
            className="bhs-company-lead"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          >
            <div className="bhs-eyebrow">
              <span className="bhs-eyebrow-dot" />
              <span>{isAr ? 'عن شركة بياس' : 'About Bias.tech'}</span>
            </div>
            <h2 className="bhs-company-heading">{t('company_heading')}</h2>
            <p className="bhs-company-p">{t('company_p1')}</p>
            <p className="bhs-company-p">{t('company_p2')}</p>
          </motion.div>

          <div className="bhs-values-grid">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.titleKey}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: EASE_PREMIUM }}
              >
                <SpotlightCard
                  className="bhs-value-card"
                  spotlightColor="rgba(0, 210, 255, 0.14)"
                  maxTilt={3.5}
                >
                  <span className="bhs-value-icon" aria-hidden="true">
                    {v.icon}
                  </span>
                  <h3 className="bhs-value-title">{t(v.titleKey)}</h3>
                  <p className="bhs-value-sub">{t(v.subKey)}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 6. Trust & Engineering Standards (de-duplicates old b-trust-grid) ── */
export function HomeTrustStandards() {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const metrics = [
    { num: 50, decimals: 0, suffix: '+', key: 'trust_projects' as const },
    { num: 35, decimals: 0, suffix: '+', key: 'trust_clients' as const },
    { num: 94.7, decimals: 1, suffix: '%', key: 'trust_accuracy' as const },
    { num: 98, decimals: 0, suffix: '%', key: 'trust_satisfaction' as const },
  ];

  const standards = [
    {
      icon: <ShieldCheck size={16} />,
      text: isAr ? 'بنية برمجية آمنة وتوثيق كامل للكود والـ API' : 'Security-first architecture with full documentation',
    },
    {
      icon: <Globe size={16} />,
      text: isAr ? 'دعم احترافي ثنائي اللغة (العربية RTL والإنجليزية LTR)' : 'Native bilingual AR (RTL) & EN (LTR) delivery',
    },
    {
      icon: <Layers size={16} />,
      text: isAr ? 'معاينات حية مستمرة عبر مراحل التطوير قبل الإطلاق' : 'Continuous live preview links at every sprint',
    },
    {
      icon: <Headphones size={16} />,
      text: isAr ? 'تواصل مباشر ودعم فني مرن بعد الإطلاق الرسمي' : 'Direct engineering contact & post-launch support',
    },
  ];

  return (
    <section className="bhs-section bhs-section--trust">
      <div className="bhs-container">
        <div className="bhs-trust-shell">
          <motion.div
            className="bhs-trust-intro"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          >
            <div className="bhs-eyebrow">
              <span className="bhs-eyebrow-dot" />
              <span>{t('trust_eyebrow')}</span>
            </div>
            <h2 className="bhs-title bhs-title-grad">{t('trust_title')}</h2>

            <ul className="bhs-standards-list">
              {standards.map((std, i) => (
                <li key={i}>
                  <span className="bhs-std-check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <span>{std.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="bhs-trust-numbers">
            {metrics.map((item, i) => (
              <motion.div
                key={item.key}
                className="bhs-trust-tile"
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: EASE_PREMIUM }}
              >
                <div className="bhs-trust-num" dir="ltr">
                  <AnimatedCounter value={item.num} decimals={item.decimals} duration={1.3} />
                  <span>{item.suffix}</span>
                </div>
                <div className="bhs-trust-lbl">{t(item.key)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 7. Bias Marketing Division Bridge (preserves #171717 + #FF6B35 identity) ── */
export function HomeMarketingBridge({ onNavigate }: NavigateProps) {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const tracks = isAr
    ? ['استراتيجية التسويق', 'الإعلانات الممولة', 'تحسين محركات البحث', 'التسويق بالـ AI والأتمتة']
    : ['Marketing Strategy', 'Paid Advertising', 'SEO & Search', 'AI Marketing Automation'];

  return (
    <section className="bhs-mkt-section bm-ambient-stage">
      <div className="bm-orb bm-orb--primary" aria-hidden="true" />
      <div className="bm-orb bm-orb--secondary" aria-hidden="true" />
      <div className="bhs-container">
        <SpotlightCard
          className="bhs-mkt-card"
          spotlightColor="rgba(255, 107, 53, 0.16)"
          maxTilt={1.6}
        >
          <div className="bhs-mkt-copy">
            <div className="bhs-mkt-kicker">
              <span className="bm-pulse-dot" />
              <span>BIAS / MARKETING</span>
            </div>
            <h2 className="bhs-mkt-title">
              {isAr
                ? 'قسم التسويق الرقمي المتكامل — من الاستراتيجية إلى الأتمتة بالذكاء الاصطناعي'
                : 'Digital Marketing Division — From Brand Strategy to AI Growth Automation'}
            </h2>
            <p className="bhs-mkt-desc">
              {isAr
                ? '12 خدمة تسويقية متخصصة تشمل إدارة التواصل الاجتماعي، الإعلانات الممولة، SEO، صناعة المحتوى، الفيديو والبودكاست، التحليلات، وربط الحملات بمساعدات Bias الذكية.'
                : '12 specialized marketing services spanning social media, paid acquisition, SEO, content & video production, podcasts, analytics, and AI workflow automation.'}
            </p>
          </div>

          <div className="bhs-mkt-panel">
            <div className="bhs-mkt-tracks">
              {tracks.map((item, idx) => (
                <div key={idx} className="bhs-mkt-track">
                  <span className="bhs-mkt-track-num">0{idx + 1}.</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="bhs-mkt-actions">
              <motion.button
                type="button"
                className="bhs-mkt-btn-primary"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onNavigate('/marketing');
                  window.scrollTo({ top: 0 });
                }}
              >
                <span>{isAr ? 'استكشف Bias Marketing' : 'Explore Bias Marketing'}</span>
                <ArrowIcon size={16} />
              </motion.button>
              <motion.button
                type="button"
                className="bhs-mkt-btn-ghost"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onNavigate('/marketing/ai-marketing-automation');
                  window.scrollTo({ top: 0 });
                }}
              >
                <span>{isAr ? 'أتمتة التسويق بالـ AI' : 'AI Marketing Track'}</span>
              </motion.button>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

/* ── 8. Cinematic Finale CTA Banner (bookends the Hero) ── */
export function HomeFinaleCTA({ onNavigate }: NavigateProps) {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  return (
    <section className="bhs-cta-section">
      <div className="bhs-cta-atmosphere" aria-hidden="true">
        <div className="bhs-cta-streak bhs-cta-streak--1" />
        <div className="bhs-cta-streak bhs-cta-streak--2" />
        <div className="bhs-cta-grid" />
        <div className="bhs-cta-aura" />
      </div>

      <div className="bhs-container">
        <motion.div
          className="bhs-cta-card"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
        >
          <div className="bhs-eyebrow bhs-eyebrow--center">
            <span className="bhs-eyebrow-dot" />
            <span>{t('contact_eyebrow')}</span>
          </div>
          <h2 className="bhs-cta-title">{t('contact_title')}</h2>
          <p className="bhs-cta-desc">{t('contact_intro')}</p>

          <div className="bhs-cta-actions">
            <MagneticButton>
              <button
                type="button"
                className="bhx-btn bhx-btn--primary"
                onClick={() => {
                  onNavigate('/start-project');
                  window.scrollTo({ top: 0 });
                }}
              >
                <Send size={16} strokeWidth={2.2} className="bhx-btn-icon" />
                <span>{t('nav_cta')}</span>
              </button>
            </MagneticButton>
            <motion.a
              href="https://wa.me/201134223595"
              target="_blank"
              rel="noreferrer"
              className="bhx-btn bhx-btn--glass"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle size={17} strokeWidth={2} />
              <span>{isAr ? 'تواصل عبر WhatsApp' : 'WhatsApp'}</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
