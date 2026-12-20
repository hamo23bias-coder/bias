import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';
import {
  AnimatedCounter,
  KineticTicker,
  MagneticButton,
  MaskedRevealText,
  ParallaxFrame,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';
import { TechBentoEcosystem } from '@/components/home/TechBentoEcosystem';
import { ProjectPathFinder } from '@/components/home/ProjectPathFinder';
import { StickyEngineeringProcess } from '@/components/home/StickyEngineeringProcess';

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

const techTickerItems = [
  'React', 'TypeScript', 'Node.js', 'Python', 'LLM / RAG', 'AI Agents',
  'Flutter', 'Next.js', 'PostgreSQL', 'FastAPI', 'Power BI', 'n8n Automation',
];

const kpiData = [
  {
    icon: (
      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
    ),
    value: 50, decimals: 0, suffix: '+', labelKey: 'stat_projects' as const, trend: '+12%', trendType: 'up',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    ),
    value: 35, decimals: 0, suffix: '+', labelKey: 'stat_clients' as const, trend: '+8%', trendType: 'up',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
    ),
    value: 94.7, decimals: 1, suffix: '%', labelKey: 'trust_accuracy' as const, trend: '+2.3%', trendType: 'up',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    ),
    value: 98, decimals: 0, suffix: '%', labelKey: 'stat_satisfaction' as const, trend: 'Stable', trendType: 'neutral',
  },
];

const services4 = [
  {
    num: '01',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    nameKey: 'svc1_name' as const, toolsKey: 'svc1_tools' as const, pctKey: 'svc1_pct' as const, pct: 0.95,
  },
  {
    num: '02',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    nameKey: 'svc3_name' as const, toolsKey: 'svc3_tools' as const, pctKey: 'svc3_pct' as const, pct: 0.95,
  },
  {
    num: '03',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
    nameKey: 'svc4_name' as const, toolsKey: 'svc4_tools' as const, pctKey: 'svc4_pct' as const, pct: 0.88,
  },
  {
    num: '04',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>,
    nameKey: 'svc6_name' as const, toolsKey: 'svc6_tools' as const, pctKey: 'svc6_pct' as const, pct: 0.88,
  },
];

const caseStudies = [
  {
    tags: ['Python', 'LLM', 'RAG'],
    nameKey: 'svc1_name' as const,
    desc_ar: 'نظام ذكاء اصطناعي يقرأ ويلخص ويجيب على أسئلة من أرشيف قانوني ضخم باللغتين العربية والإنجليزية بدقة 94.7%.',
    desc_en: 'An AI system that reads, summarizes and answers questions from a large legal archive in Arabic & English with 94.7% accuracy.',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.1-.4 2.1-1.1 2.9L12 12l-2.9-3.1A4 4 0 0 1 12 2z"/><path d="M12 12l-2.9 3.1A4 4 0 0 0 12 22a4 4 0 0 0 2.9-6.9L12 12z"/><line x1="12" y1="12" x2="12" y2="22"/></svg>,
  },
  {
    tags: ['React', 'Node.js', 'Stripe'],
    nameKey: 'svc3_name' as const,
    desc_ar: 'منصة B2C كاملة مع إدارة المخزون وتكامل بوابة الدفع وتطبيق موبايل — تتعامل مع أكثر من 10,000 معاملة شهرياً.',
    desc_en: 'Full B2C marketplace with inventory management, payment gateway integration, and mobile app — handling 10K+ transactions monthly.',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>,
  },
  {
    tags: ['Flutter', 'iOS', 'Android'],
    nameKey: 'svc4_name' as const,
    desc_ar: 'تطبيق بنكي للجوال بمصادقة بيومترية وتحويلات فورية وتحليلات للإنفاق — تقييم 4.8 نجوم على متجري التطبيقات.',
    desc_en: 'Mobile banking app with biometric auth, instant transfers, and spending analytics — 4.8 stars on both app stores.',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  },
];

const companyValues = [
  {
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
    titleKey: 'val_precision' as const,
    subKey: 'val_precision_sub' as const,
  },
  {
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    titleKey: 'val_speed' as const,
    subKey: 'val_speed_sub' as const,
  },
  {
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    titleKey: 'val_confidentiality' as const,
    subKey: 'val_confidentiality_sub' as const,
  },
  {
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    titleKey: 'val_quality' as const,
    subKey: 'val_quality_sub' as const,
  },
];

export default function Home() {
  const { t, lang, isRTL } = useI18n();
  const [, navigate] = useLocation();
  const arrow = isRTL ? '←' : '→';

  return (
    <Layout>
      {/* ── HERO ── */}
      <section className="b-hero bh-hero-grain">
        <div className="bh-hero-grain-layer" aria-hidden="true" />
        <motion.div
          className="b-hero-left"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_SMOOTH }}
        >
          <motion.div
            className="b-eyebrow"
            initial={{ opacity: 0, x: isRTL ? 14 : -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_SMOOTH }}
          >
            <span className="b-eyebrow-dot" />
            <span>{t('hero_eyebrow')}</span>
          </motion.div>

          <h1 className="b-hero-h1">
            <MaskedRevealText as="span" delay={0.05}>{t('hero_t1')}</MaskedRevealText><br />
            <MaskedRevealText as="span" delay={0.14}>
              <span className="b-grad-text">{t('hero_t2')}</span>
            </MaskedRevealText><br />
            <MaskedRevealText as="span" delay={0.22}>
              <span>{t('hero_t3')} </span>
              <span className="b-stroke-text">{t('hero_t4')}</span>
            </MaskedRevealText>
          </h1>

          <p className="b-hero-body">{t('hero_body')}</p>

          <div className="b-hero-actions">
            <MagneticButton>
              <button
                type="button"
                className="b-btn-main"
                onClick={() => navigate('/services')}
              >
                {t('hero_btn1')}
              </button>
            </MagneticButton>
            <motion.button
              type="button"
              className="b-btn-ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/start-project')}
            >
              {t('hero_btn2')}
            </motion.button>
          </div>

          <div className="b-hero-stats">
            <div className="b-stat-item">
              <div className="b-stat-n"><AnimatedCounter value={50} duration={1.2} /><span>+</span></div>
              <div className="b-stat-l">{t('stat_projects')}</div>
            </div>
            <div className="b-stat-item">
              <div className="b-stat-n"><AnimatedCounter value={35} duration={1.25} /><span>+</span></div>
              <div className="b-stat-l">{t('stat_clients')}</div>
            </div>
            <div className="b-stat-item">
              <div className="b-stat-n"><AnimatedCounter value={98} duration={1.35} /><span>%</span></div>
              <div className="b-stat-l">{t('stat_satisfaction')}</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="b-hero-right"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: EASE_SMOOTH }}
        >
          <ParallaxFrame offset={24}>
            <div className="b-dashboard-wrapper">
            <img
              src={`${import.meta.env.BASE_URL}dashboard.webp`}
              alt={lang === 'ar' ? 'معاينة لوحة تحليلات بياس' : 'Bias Analytics Dashboard Preview'}
              width={1400}
              height={778}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="b-dashboard-img"
            />
            <motion.div
              className="b-metric-badge b-badge-top"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="b-badge-label">{lang === 'ar' ? 'نمو الإيرادات' : 'Revenue Growth'}</div>
              <div className="b-badge-value">+25%</div>
              <div className="b-badge-trend">{lang === 'ar' ? 'سنوياً' : 'YoY'}</div>
            </motion.div>
            <motion.div
              className="b-metric-badge b-badge-bottom"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="b-badge-label">{lang === 'ar' ? 'رؤى AI' : 'AI Insights'}</div>
              <div className="b-badge-value">98.2%</div>
              <div className="b-badge-trend">{lang === 'ar' ? 'الدقة' : 'Accuracy'}</div>
            </motion.div>
            <motion.div
              className="b-metric-badge b-badge-side"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.8, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="b-badge-label">{lang === 'ar' ? 'أداء النموذج' : 'Performance'}</div>
              <div className="b-badge-value">94.7%</div>
              <div className="b-badge-trend">{lang === 'ar' ? 'نموذج AI' : 'Model'}</div>
            </motion.div>
            </div>
          </ParallaxFrame>
        </motion.div>
      </section>

      {/* ── KINETIC TECH TICKER ── */}
      <KineticTicker items={techTickerItems} variant="tech" speedSeconds={30} />

      {/* ── KPI BAR ── */}
      <section className="b-section" style={{ paddingBottom: 0, background: 'var(--navy-800)' }}>
        <div className="b-container">
          <div className="b-kpi-bar">
            {kpiData.map((k, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_SMOOTH }}
              >
                <SpotlightCard className="b-kpi-card" spotlightColor="rgba(0, 210, 255, 0.16)" maxTilt={4}>
                  <div className="b-kpi-icon">{k.icon}</div>
                  <div className="b-kpi-value">
                    <AnimatedCounter value={k.value} decimals={k.decimals} duration={1.3} />
                    <span>{k.suffix}</span>
                  </div>
                  <div className="b-kpi-label">{t(k.labelKey)}</div>
                  <span className={`b-kpi-trend ${k.trendType}`}>{k.trend}</span>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="b-section" style={{ background: 'var(--navy-800)', paddingTop: 0 }}>
        <div className="b-container">
          <div className="b-sec-eyebrow">{t('svc_eyebrow')}</div>
          <h2 className="b-sec-title b-grad-text">{t('svc_title')}</h2>
          <p className="b-sec-subtitle">{t('svc_subtitle')}</p>
          <div className="b-svc-grid">
            {services4.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_SMOOTH }}
              >
                <SpotlightCard className="b-svc-card" spotlightColor="rgba(56, 102, 255, 0.18)" maxTilt={4.5}>
                  <div className="b-svc-num">{svc.num}</div>
                  <div className="b-svc-icon">{svc.icon}</div>
                  <div className="b-svc-name">{t(svc.nameKey)}</div>
                  <div className="b-svc-tools">{t(svc.toolsKey)}</div>
                  <div className="b-svc-bar-track">
                    <motion.div
                      className="b-svc-bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${svc.pct * 100}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.85, delay: 0.15 + i * 0.08, ease: EASE_SMOOTH }}
                    />
                  </div>
                  <div className="b-svc-pct">{t(svc.pctKey)}</div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <motion.button
              type="button"
              className="b-btn-ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/services')}
            >
              {lang === 'ar' ? 'عرض جميع الخدمات' : 'View All Services'} {arrow}
            </motion.button>
          </div>
        </div>
      </section>

      {/* ── CHART SECTION ── */}
      <div className="b-chart-section">
        <div className="b-chart-grid">
          <motion.div
            className="b-chart-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_SMOOTH }}
          >
            <div className="b-chart-header">
              <div className="b-chart-title">{t('chart_revenue')}</div>
              <div className="b-chart-badge">+18.4%</div>
            </div>
            <div className="b-chart-area">
              {[35,45,40,55,50,60,52,65,72,80,88,95].map((h, i) => (
                <motion.div
                  key={i}
                  className={`b-chart-col ${i < 8 ? 'alt' : 'cur'}`}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: i * 0.04, ease: EASE_SMOOTH }}
                />
              ))}
            </div>
            <div className="b-chart-x">
              <span>{t('m_jan')}</span>
              <span>{t('m_mar')}</span>
              <span>{t('m_may')}</span>
              <span>{t('m_jun')}</span>
            </div>
          </motion.div>
          <div className="b-side-metrics">
            {[
              { label: t('metric_growth'), value: '+31%', sub: t('metric_growth_sub'), bars: [30,45,35,55,50,70,65,85,80,100] },
              { label: t('metric_accuracy'), value: '94.7%', sub: t('metric_accuracy_sub'), bars: [60,65,70,68,75,78,82,88,92,100] },
              { label: t('metric_delivery'), value: '100%', sub: t('metric_delivery_sub'), bars: [90,95,100,95,100,90,100,95,100,100] },
            ].map((m, i) => (
              <motion.div
                key={i}
                className="b-metric-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: i * 0.09, ease: EASE_SMOOTH }}
              >
                <div className="b-metric-label">{m.label}</div>
                <div className="b-metric-value">{m.value}</div>
                <div className="b-metric-sub">{m.sub}</div>
                <div className="b-sparkline">
                  {m.bars.map((b, j) => <div key={j} className="b-spark-bar" style={{ height: `${b}%` }} />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ENGINEERING BENTO ECOSYSTEM ── */}
      <section className="b-section" style={{ background: 'var(--navy-900)' }}>
        <div className="b-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            style={{ maxWidth: 720, marginBottom: '2.5rem' }}
          >
            <div className="b-sec-eyebrow">
              {lang === 'ar' ? 'منظومة Bias.tech الهندسية' : 'The Bias.tech Ecosystem'}
            </div>
            <h2 className="b-sec-title b-grad-text">
              {lang === 'ar'
                ? 'هندسة برمجية وذكاء اصطناعي يعملان كمنظومة واحدة'
                : 'Engineering, Data & AI Built as One Connected System'}
            </h2>
            <p className="b-sec-subtitle" style={{ marginBottom: 0 }}>
              {lang === 'ar'
                ? 'من وكلاء الذكاء الاصطناعي ولوحات التحليلات إلى منصات الويب وتطبيقات الجوال الجاهزة للتوسع.'
                : 'From production AI agents and analytics dashboards to scalable web and mobile software.'}
            </p>
          </motion.div>

          <TechBentoEcosystem
            onOpenAiStudio={() => {
              navigate('/ai-studio');
              window.scrollTo({ top: 0 });
            }}
            onOpenServices={() => {
              navigate('/services');
              window.scrollTo({ top: 0 });
            }}
            onStartProject={() => {
              navigate('/start-project');
              window.scrollTo({ top: 0 });
            }}
          />
        </div>
      </section>

      {/* ── INTERACTIVE PROJECT PATH FINDER ── */}
      <section className="b-section" style={{ background: 'var(--navy-800)' }}>
        <div className="b-container">
          <ProjectPathFinder onNavigate={(path) => navigate(path)} />
        </div>
      </section>

      {/* ── STICKY SCROLL ENGINEERING PROCESS ── */}
      <section className="b-section" style={{ background: 'var(--navy-900)' }}>
        <div className="b-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            style={{ maxWidth: 680, marginBottom: '2.75rem' }}
          >
            <div className="b-sec-eyebrow">
              {lang === 'ar' ? 'منهجية التنفيذ' : 'How We Build'}
            </div>
            <h2 className="b-sec-title">
              {lang === 'ar'
                ? 'من الفكرة إلى الإطلاق الرسمي في 4 مراحل واضحة'
                : 'From First Discovery Call to Production Launch in 4 Phases'}
            </h2>
          </motion.div>

          <StickyEngineeringProcess />
        </div>
      </section>

      {/* ── CASE STUDIES ── */}
      <section className="b-section" style={{ background: 'var(--navy-900)' }}>
        <div className="b-container">
          <div className="b-sec-eyebrow">{t('case_eyebrow')}</div>
          <h2 className="b-sec-title">{t('case_title')}</h2>
          <p className="b-sec-subtitle">{t('case_subtitle')}</p>
          <div className="b-case-grid">
            {caseStudies.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: EASE_SMOOTH }}
              >
                <SpotlightCard className="b-case-card" spotlightColor="rgba(0, 210, 255, 0.15)" maxTilt={4}>
                  <div className="b-case-thumb">
                    <div className="b-thumb-pattern" />
                    <div className="b-thumb-glow" />
                    {c.icon}
                  </div>
                  <div className="b-case-body">
                    <div className="b-case-tags">
                      {c.tags.map(tag => <span key={tag} className="b-case-tag">{tag}</span>)}
                    </div>
                    <div className="b-case-name">{t(c.nameKey)}</div>
                    <div className="b-case-desc">{lang === 'ar' ? c.desc_ar : c.desc_en}</div>
                    <div className="b-case-footer">
                      <span className="b-case-link" onClick={() => navigate('/work')}>{t('case_view')}</span>
                      <span className="b-case-link" onClick={() => navigate('/services')}>{t('case_tech')}</span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <motion.button
              type="button"
              className="b-btn-ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/work')}
            >
              {lang === 'ar' ? 'عرض جميع الأعمال' : 'View All Work'} {arrow}
            </motion.button>
          </div>
        </div>
      </section>

      {/* ── COMPANY STRIP ── */}
      <div className="b-company-strip">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_SMOOTH }}
        >
          <h2>{t('company_heading')}</h2>
        </motion.div>
        <div>
          <p>{t('company_p1')}</p>
          <p style={{ marginTop: '0.8rem' }}>{t('company_p2')}</p>
          <div className="b-company-values">
            {companyValues.map((v, i) => (
              <motion.div
                key={i}
                className="b-value-item"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: EASE_SMOOTH }}
              >
                <div className="b-value-icon">{v.icon}</div>
                <div className="b-value-text">
                  {t(v.titleKey)}
                  <small>{t(v.subKey)}</small>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TRUST ── */}
      <section className="b-section" style={{ background: 'var(--navy-800)' }}>
        <div className="b-container">
          <div className="b-sec-eyebrow">{t('trust_eyebrow')}</div>
          <h2 className="b-sec-title b-grad-text">{t('trust_title')}</h2>
          <div className="b-trust-grid">
            {[
              { num: 50, decimals: 0, suffix: '+', key: 'trust_projects' as const },
              { num: 35, decimals: 0, suffix: '+', key: 'trust_clients' as const },
              { num: 94.7, decimals: 1, suffix: '%', key: 'trust_accuracy' as const },
              { num: 98, decimals: 0, suffix: '%', key: 'trust_satisfaction' as const },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="b-trust-item"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_SMOOTH }}
              >
                <div className="b-trust-num">
                  <AnimatedCounter value={item.num} decimals={item.decimals} duration={1.35} />
                  <span>{item.suffix}</span>
                </div>
                <div className="b-trust-label">{t(item.key)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BIAS MARKETING DIVISION HIGHLIGHT ── */}
      <section
        className="b-section bm-ambient-stage"
        style={{
          background: '#171717',
          borderTop: '1px solid rgba(255,107,53,0.28)',
          borderBottom: '1px solid rgba(255,107,53,0.28)',
        }}
      >
        <div className="bm-orb bm-orb--primary" aria-hidden="true" />
        <div className="bm-orb bm-orb--secondary" aria-hidden="true" />
        <div className="b-container">
          <SpotlightCard
            spotlightColor="rgba(255, 107, 53, 0.16)"
            maxTilt={1.8}
            style={{
              background: '#292929',
              border: '1px solid rgba(255,107,53,0.38)',
              borderRadius: 20,
              padding: 'clamp(1.75rem, 4vw, 3rem)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
              alignItems: 'center',
              boxShadow: '0 24px 64px rgba(0,0,0,0.42)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#FF6B35',
                  marginBottom: '0.7rem',
                }}
              >
                <span className="bm-pulse-dot" />
                <span>BIAS / MARKETING</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(1.55rem, 3vw, 2.35rem)',
                  fontWeight: 900,
                  color: '#F5F5F5',
                  lineHeight: 1.2,
                  marginBottom: '0.9rem',
                }}
              >
                {lang === 'ar'
                  ? 'قسم التسويق الرقمي المتكامل — من الاستراتيجية إلى الأتمتة بالذكاء الاصطناعي'
                  : 'Digital Marketing Division — From Brand Strategy to AI Growth Automation'}
              </h2>
              <p style={{ color: '#D4D4D4', fontSize: '0.95rem', lineHeight: 1.85, maxWidth: 560 }}>
                {lang === 'ar'
                  ? '12 خدمة تسويقية متخصصة تشمل إدارة التواصل الاجتماعي، الإعلانات الممولة، SEO، صناعة المحتوى، الفيديو والبودكاست، التحليلات، وربط الحملات بمساعدات Bias الذكية.'
                  : '12 specialized marketing services spanning social media, paid acquisition, SEO, content & video production, podcasts, analytics, and AI workflow automation.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                {(lang === 'ar'
                  ? ['استراتيجية التسويق', 'الإعلانات الممولة', 'تحسين محركات البحث', 'التسويق بالـ AI والأتمتة']
                  : ['Marketing Strategy', 'Paid Advertising', 'SEO & Search', 'AI Marketing Automation']
                ).map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#171717',
                      border: '1px solid rgba(245,245,245,0.1)',
                      borderRadius: 10,
                      padding: '0.7rem 0.9rem',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#F5F5F5',
                    }}
                  >
                    <span style={{ color: '#FF6B35', marginInlineEnd: '0.4rem' }}>0{idx + 1}.</span>
                    {item}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.4rem' }}>
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    navigate('/marketing');
                    window.scrollTo({ top: 0 });
                  }}
                  style={{
                    backgroundColor: '#FF6B35',
                    color: '#171717',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    padding: '0.8rem 1.5rem',
                    borderRadius: 10,
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {lang === 'ar' ? 'استكشف Bias Marketing' : 'Explore Bias Marketing'}
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    navigate('/marketing/ai-marketing-automation');
                    window.scrollTo({ top: 0 });
                  }}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#F5F5F5',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    padding: '0.8rem 1.3rem',
                    borderRadius: 10,
                    border: '1px solid rgba(245,245,245,0.22)',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {lang === 'ar' ? 'أتمتة التسويق بالـ AI' : 'AI Marketing Track'}
                </motion.button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="b-section" style={{ background: 'var(--navy-900)', textAlign: 'center' }}>
        <motion.div
          className="b-container"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE_SMOOTH }}
        >
          <div className="b-sec-eyebrow" style={{ justifyContent: 'center' }}>{t('contact_eyebrow')}</div>
          <h2 className="b-sec-title">{t('contact_title')}</h2>
          <p style={{ color: 'var(--muted-light)', fontSize: '1rem', lineHeight: 1.9, maxWidth: 520, margin: '0 auto 2.5rem' }}>
            {t('contact_intro')}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
            <MagneticButton>
              <button
                type="button"
                className="b-btn-main"
                onClick={() => navigate('/start-project')}
              >
                {t('nav_cta')}
              </button>
            </MagneticButton>
            <motion.a
              href="https://wa.me/249914700024"
              target="_blank"
              rel="noreferrer"
              className="b-btn-ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
