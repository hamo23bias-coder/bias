import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Globe,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';

interface NavigateProps {
  onNavigate: (path: string) => void;
}

/* ── 1. Compact Glass Metrics Ribbon (no noisy fake trend pills) ── */
const RIBBON_METRICS = [
  {
    icon: <BarChart3 size={20} strokeWidth={1.9} />,
    value: 50,
    decimals: 0,
    suffix: '+',
    labelKey: 'stat_projects' as const,
  },
  {
    icon: <Users size={20} strokeWidth={1.9} />,
    value: 35,
    decimals: 0,
    suffix: '+',
    labelKey: 'stat_clients' as const,
  },
  {
    icon: <Activity size={20} strokeWidth={1.9} />,
    value: 94.7,
    decimals: 1,
    suffix: '%',
    labelKey: 'trust_accuracy' as const,
  },
  {
    icon: <Sparkles size={20} strokeWidth={1.9} />,
    value: 98,
    decimals: 0,
    suffix: '%',
    labelKey: 'stat_satisfaction' as const,
  },
];

export function HomeMetricsRibbon() {
  const { t } = useI18n();
  const prefersReduced = useReducedMotion();

  return (
    <section className="bhs-ribbon-section" aria-label={t('trust_title')}>
      <div className="bhs-container">
        <motion.div
          className="bhs-metrics-ribbon"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_PREMIUM }}
        >
          {RIBBON_METRICS.map((m, idx) => (
            <div
              key={idx}
              className={`bhs-metric-cell ${idx > 0 ? 'has-divider' : ''}`}
            >
              <span className="bhs-metric-icon" aria-hidden="true">
                {m.icon}
              </span>
              <div className="bhs-metric-body">
                <div className="bhs-metric-num" dir="ltr">
                  <AnimatedCounter value={m.value} decimals={m.decimals} duration={1.25} />
                  <span>{m.suffix}</span>
                </div>
                <div className="bhs-metric-lbl">{t(m.labelKey)}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── 2. Core Capabilities Showcase (upgrades flat b-svc-grid) ── */
const CAPABILITIES = [
  {
    num: '01',
    icon: <Bot size={22} strokeWidth={1.85} />,
    nameKey: 'svc1_name' as const,
    toolsKey: 'svc1_tools' as const,
    pctKey: 'svc1_pct' as const,
    tags: ['LLM', 'RAG', 'Computer Vision', 'NLP'],
    segments: 5,
    filled: 5,
    route: '/ai-studio',
  },
  {
    num: '02',
    icon: <Globe size={22} strokeWidth={1.85} />,
    nameKey: 'svc3_name' as const,
    toolsKey: 'svc3_tools' as const,
    pctKey: 'svc3_pct' as const,
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
    segments: 5,
    filled: 5,
    route: '/services',
  },
  {
    num: '03',
    icon: <Smartphone size={22} strokeWidth={1.85} />,
    nameKey: 'svc4_name' as const,
    toolsKey: 'svc4_tools' as const,
    pctKey: 'svc4_pct' as const,
    tags: ['Flutter', 'React Native', 'iOS', 'Android'],
    segments: 5,
    filled: 4,
    route: '/services',
  },
  {
    num: '04',
    icon: <Workflow size={22} strokeWidth={1.85} />,
    nameKey: 'svc6_name' as const,
    toolsKey: 'svc6_tools' as const,
    pctKey: 'svc6_pct' as const,
    tags: ['n8n', 'Zapier', 'RPA', 'APIs'],
    segments: 5,
    filled: 4,
    route: '/services',
  },
];

export function HomeServicesShowcase({ onNavigate }: NavigateProps) {
  const { t, lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="bhs-section bhs-section--services">
      <div className="bhs-bg-glow bhs-bg-glow--start" aria-hidden="true" />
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
              <span>{t('svc_eyebrow')}</span>
            </div>
            <h2 className="bhs-title bhs-title-grad">{t('svc_title')}</h2>
            <p className="bhs-subtitle">{t('svc_subtitle')}</p>
          </motion.div>

          <motion.button
            type="button"
            className="bhs-ghost-btn bhs-head-cta"
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              onNavigate('/services');
              window.scrollTo({ top: 0 });
            }}
          >
            <span>{isAr ? 'عرض جميع الخدمات' : 'View All Services'}</span>
            <ArrowIcon size={16} />
          </motion.button>
        </div>

        <div className="bhs-cap-grid">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.num}
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_PREMIUM }}
            >
              <SpotlightCard
                className="bhs-cap-card"
                spotlightColor="rgba(0, 210, 255, 0.16)"
                maxTilt={3.5}
                onClick={() => {
                  onNavigate(cap.route);
                  window.scrollTo({ top: 0 });
                }}
              >
                <div className="bhs-cap-top">
                  <span className="bhs-cap-icon" aria-hidden="true">
                    {cap.icon}
                  </span>
                  <span className="bhs-cap-num">{cap.num}</span>
                </div>

                <h3 className="bhs-cap-name">{t(cap.nameKey)}</h3>
                <p className="bhs-cap-desc">{t(cap.toolsKey).split('—')[1]?.trim() || t(cap.toolsKey)}</p>

                <div className="bhs-cap-tags">
                  {cap.tags.map((tag) => (
                    <span key={tag} className="bhs-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="bhs-cap-foot">
                  <div className="bhs-maturity">
                    <div className="bhs-maturity-bars" aria-hidden="true">
                      {Array.from({ length: cap.segments }).map((_, sIdx) => (
                        <motion.span
                          key={sIdx}
                          className={`bhs-seg ${sIdx < cap.filled ? 'is-on' : ''}`}
                          initial={prefersReduced ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.15 + idx * 0.06 + sIdx * 0.05,
                            ease: EASE_PREMIUM,
                          }}
                        />
                      ))}
                    </div>
                    <span className="bhs-maturity-label">{t(cap.pctKey)}</span>
                  </div>

                  <span className="bhs-cap-arrow" aria-hidden="true">
                    <ArrowIcon size={16} />
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 3. Glass Telemetry & Performance Panel (upgrades dated b-chart-section) ── */
const PERF_BARS = [34, 46, 40, 56, 52, 64, 58, 70, 76, 84, 90, 96];

export function HomeTelemetrySection() {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const sideMetrics = [
    {
      icon: <TrendingUp size={16} />,
      label: t('metric_growth'),
      value: '+31%',
      sub: t('metric_growth_sub'),
      bars: [32, 46, 38, 56, 52, 72, 68, 86, 82, 100],
    },
    {
      icon: <Cpu size={16} />,
      label: t('metric_accuracy'),
      value: '94.7%',
      sub: t('metric_accuracy_sub'),
      bars: [60, 66, 70, 68, 76, 78, 84, 88, 92, 100],
    },
    {
      icon: <CheckCircle2 size={16} />,
      label: t('metric_delivery'),
      value: '100%',
      sub: t('metric_delivery_sub'),
      bars: [88, 94, 100, 95, 100, 92, 100, 96, 100, 100],
    },
  ];

  return (
    <section className="bhs-section bhs-section--telemetry">
      <div className="bhs-container">
        <div className="bhs-telemetry-grid">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          >
            <SpotlightCard
              className="bhs-tel-main"
              spotlightColor="rgba(0, 210, 255, 0.14)"
              enableTilt={false}
            >
              <div className="bhs-tel-head">
                <div>
                  <span className="bhs-tel-kicker">
                    <Layers size={14} />
                    <span>{isAr ? 'مؤشر الكفاءة والتسليم' : 'Delivery Performance View'}</span>
                  </span>
                  <h3 className="bhs-tel-title">{t('chart_revenue')}</h3>
                </div>
                <span className="bhs-tel-pill" dir="ltr">
                  <TrendingUp size={13} />
                  <span>+18.4%</span>
                </span>
              </div>

              <div className="bhs-tel-chart-wrap" dir="ltr" aria-hidden="true">
                {/* Ambient horizontal gridlines */}
                <div className="bhs-tel-gridlines">
                  <span />
                  <span />
                  <span />
                </div>

                {/* Cyan glass bars */}
                <div className="bhs-tel-bars">
                  {PERF_BARS.map((h, i) => (
                    <motion.div
                      key={i}
                      className={`bhs-tel-bar ${i >= 8 ? 'is-peak' : ''}`}
                      initial={prefersReduced ? false : { height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.65, delay: i * 0.04, ease: EASE_PREMIUM }}
                    />
                  ))}
                </div>

                {/* Floating smooth SVG trend overlay */}
                <svg viewBox="0 0 360 120" preserveAspectRatio="none" className="bhs-tel-trend-svg">
                  <motion.path
                    d="M 10 88 L 42 74 L 74 80 L 106 62 L 138 66 L 170 50 L 202 58 L 234 42 L 266 34 L 298 24 L 328 16 L 352 10"
                    fill="none"
                    stroke="#67e8f9"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReduced ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.2, delay: 0.25, ease: EASE_PREMIUM }}
                  />
                  <motion.circle
                    cx="352"
                    cy="10"
                    r="4.5"
                    fill="#67e8f9"
                    initial={prefersReduced ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.35, delay: 1.15 }}
                  />
                </svg>
              </div>

              <div className="bhs-tel-x" dir="ltr">
                <span>{t('m_jan')}</span>
                <span>{t('m_mar')}</span>
                <span>{t('m_may')}</span>
                <span>{t('m_jun')}</span>
              </div>

              <div className="bhs-tel-note">
                <ShieldCheck size={13} />
                <span>
                  {isAr
                    ? 'تمثيل بصري لمنحنى الأداء وموثوقية التسليم عبر مراحل العمل.'
                    : 'Visual representation of performance trajectory and delivery consistency.'}
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          <div className="bhs-tel-side">
            {sideMetrics.map((m, i) => (
              <motion.div
                key={i}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_PREMIUM }}
              >
                <SpotlightCard
                  className="bhs-tel-mini"
                  spotlightColor="rgba(56, 102, 255, 0.18)"
                  maxTilt={3}
                >
                  <div className="bhs-tel-mini-top">
                    <span className="bhs-tel-mini-label">{m.label}</span>
                    <span className="bhs-tel-mini-icon" aria-hidden="true">
                      {m.icon}
                    </span>
                  </div>
                  <div className="bhs-tel-mini-row">
                    <div>
                      <div className="bhs-tel-mini-val" dir="ltr">{m.value}</div>
                      <div className="bhs-tel-mini-sub">{m.sub}</div>
                    </div>
                    <div className="bhs-tel-sparks" dir="ltr" aria-hidden="true">
                      {m.bars.map((b, j) => (
                        <motion.span
                          key={j}
                          className={`bhs-tel-spark ${j >= 7 ? 'is-bright' : ''}`}
                          initial={prefersReduced ? false : { height: 0 }}
                          whileInView={{ height: `${b}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.5, delay: 0.12 + j * 0.03, ease: EASE_PREMIUM }}
                        />
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
