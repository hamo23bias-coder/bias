import { motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Rocket,
  Send,
  ShieldCheck,
  TrendingUp,
  Zap,
  Bot,
  Code2,
  BarChart3,
  Megaphone,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  EASE_PREMIUM,
  MagneticButton,
  MaskedRevealText,
  ParallaxFrame,
} from '@/components/motion/MotionPrimitives';

interface HomeHeroSectionProps {
  onNavigate: (path: string) => void;
}

const MINI_BARS = [28, 42, 36, 56, 70, 86];

export function HomeHeroSection({ onNavigate }: HomeHeroSectionProps) {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ChevronDir = isRTL ? ChevronLeft : ChevronRight;

  const features = [
    {
      icon: <TrendingUp size={24} strokeWidth={1.9} />,
      title: isAr ? 'حلول مبتكرة' : 'Innovative Solutions',
      sub: isAr ? 'لنمو أعمالك' : 'Built to grow your business',
    },
    {
      icon: <Zap size={24} strokeWidth={1.9} />,
      title: isAr ? 'دعم فني سريع' : 'Fast Technical Support',
      sub: isAr ? 'ومتواصل' : 'Reliable & continuous',
    },
    {
      icon: <ShieldCheck size={24} strokeWidth={1.9} />,
      title: isAr ? 'أمان وموثوقية' : 'Security & Reliability',
      sub: isAr ? 'بأعلى المعايير' : 'Engineered to high standards',
    },
    {
      icon: <Rocket size={24} strokeWidth={1.9} />,
      title: isAr ? 'مستقبل أفضل مع Bias' : 'Better Future with Bias',
      sub: isAr ? 'شريكك التقني' : 'Your long-term tech partner',
      withArrow: true,
    },
  ];

  const floatingCards = [
    {
      id: 'ai',
      posClass: 'bhx-fcard--tl',
      route: '/ai-studio',
      icon: <Bot size={14} />,
      label: isAr ? 'الذكاء الاصطناعي' : 'AI Systems',
      title: isAr ? 'وكلاء AI وأنظمة RAG' : 'Agents & RAG',
      duration: 5.4,
      delay: 0,
      visual: (
        <div className="bhx-fcard-ring-row" aria-hidden="true">
          <svg viewBox="0 0 48 48" className="bhx-fcard-donut">
            <circle cx="24" cy="24" r="18" className="bhx-donut-track" />
            <motion.circle
              cx="24"
              cy="24"
              r="18"
              className="bhx-donut-fill"
              initial={prefersReduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 0.78 }}
              transition={{ duration: 1.25, delay: 0.35, ease: EASE_PREMIUM }}
            />
          </svg>
          <div className="bhx-fcard-lines">
            <span className="bhx-fcard-line is-wide" />
            <span className="bhx-fcard-line" />
          </div>
        </div>
      ),
    },
    {
      id: 'web',
      posClass: 'bhx-fcard--tr',
      route: '/services',
      icon: <Code2 size={14} />,
      label: isAr ? 'الويب والتطبيقات' : 'Web & Mobile',
      title: isAr ? 'منصات جاهزة للتوسع' : 'Scalable Products',
      duration: 6.1,
      delay: 0.4,
      visual: (
        <svg viewBox="0 0 120 34" fill="none" className="bhx-fcard-spark" aria-hidden="true">
          <defs>
            <linearGradient id="bhxSparkFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00d2ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M2 30 L24 23 L46 25 L68 15 L92 12 L118 4 L118 33 L2 33 Z"
            fill="url(#bhxSparkFill)"
          />
          <motion.path
            d="M2 30 L24 23 L46 25 L68 15 L92 12 L118 4"
            stroke="#00d2ff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.15, delay: 0.45, ease: EASE_PREMIUM }}
          />
          <circle cx="116" cy="4.5" r="2.8" fill="#67e8f9" />
        </svg>
      ),
    },
    {
      id: 'data',
      posClass: 'bhx-fcard--mr',
      route: '/work',
      icon: <BarChart3 size={14} />,
      label: isAr ? 'تحليل البيانات' : 'Data & BI',
      title: isAr ? 'لوحات مؤشرات ذكية' : 'Live Dashboards',
      duration: 5.7,
      delay: 0.7,
      visual: (
        <div className="bhx-fcard-bars" aria-hidden="true">
          {MINI_BARS.map((h, i) => (
            <motion.span
              key={i}
              className={`bhx-fcard-bar ${i >= 4 ? 'is-bright' : ''}`}
              initial={prefersReduced ? false : { height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.06, ease: EASE_PREMIUM }}
            />
          ))}
        </div>
      ),
    },
    {
      id: 'marketing',
      posClass: 'bhx-fcard--bl',
      route: '/marketing',
      icon: <Megaphone size={14} />,
      label: isAr ? 'التسويق الرقمي' : 'Digital Growth',
      title: isAr ? 'استراتيجية وحملات' : 'Strategy & Ads',
      duration: 6.4,
      delay: 0.25,
      visual: (
        <div className="bhx-fcard-status">
          <span className="bhx-status-dot" />
          <span>{isAr ? 'Bias Marketing · متكامل' : 'Bias Marketing · Active'}</span>
        </div>
      ),
    },
  ];

  return (
    <section className="bhx-hero" aria-label={isAr ? 'القسم الرئيسي' : 'Hero section'}>
      {/* Ambient architectural light streaks & deep navy atmospheric glows */}
      <div className="bhx-bg-atmosphere" aria-hidden="true">
        <div className="bhx-streak bhx-streak--1" />
        <div className="bhx-streak bhx-streak--2" />
        <div className="bhx-streak bhx-streak--3" />
        <div className="bhx-radial bhx-radial--main" />
        <div className="bhx-radial bhx-radial--copy" />
        <div className="bhx-grid-floor" />
        <div className="bhx-grain" />
      </div>

      <div className="bhx-container">
        <div className="bhx-layout">
          {/* ── COPY COLUMN (Right in AR RTL, Left in EN LTR) ── */}
          <motion.div
            className="bhx-copy-col"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          >
            <motion.div
              className="bhx-eyebrow"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_PREMIUM }}
            >
              <span className="bhx-eyebrow-dot" />
              <span>
                {isAr
                  ? 'Bias.tech — ذكاء اصطناعي، برمجيات وتسويق رقمي'
                  : 'Bias.tech — AI, Software & Digital Growth'}
              </span>
            </motion.div>

            <h1 className="bhx-title">
              <MaskedRevealText as="span" delay={0.06}>
                {isAr ? 'نحوّل' : 'We Turn'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.14}>
                {isAr ? 'أفكاركم' : 'Your Ideas Into'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.22}>
                <span className="bhx-title-accent bhx-title-nowrap">
                  {isAr ? 'إلى منتجات ذكية.' : 'Smart Products.'}
                </span>
              </MaskedRevealText>
            </h1>

            <motion.p
              className="bhx-desc"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_PREMIUM }}
            >
              {isAr
                ? 'نقدّم حلولاً تقنية متكاملة تشمل الذكاء الاصطناعي، تطوير الويب والتطبيقات، والتسويق الرقمي — لنحوّل رؤيتك إلى منتج رقمي جاهز للنمو.'
                : 'We deliver integrated technology solutions spanning AI systems, web & mobile development, and digital marketing — turning your vision into growth-ready products.'}
            </motion.p>

            <motion.div
              className="bhx-actions"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: EASE_PREMIUM }}
            >
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="bhx-btn bhx-btn--primary"
                >
                  <Send size={17} strokeWidth={2.2} className="bhx-btn-icon" />
                  <span>{isAr ? 'استكشف خدماتنا' : 'Explore Our Services'}</span>
                </button>
              </MagneticButton>

              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('/start-project')}
                className="bhx-btn bhx-btn--glass"
              >
                <span className="bhx-btn-play-ring" aria-hidden="true">
                  <Play size={12} fill="currentColor" strokeWidth={2} />
                </span>
                <span>{isAr ? 'اطلب استشارة مجانية' : 'Request Free Consultation'}</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ── 3D PLATFORM VISUAL COLUMN (Left in AR RTL, Right in EN LTR) ── */}
          <motion.div
            className="bhx-visual-col"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE_PREMIUM }}
          >
            <ParallaxFrame offset={20}>
              <div className="bhx-stage">
                {/* Soft glowing cyan aura behind platform */}
                <div className="bhx-stage-aura" aria-hidden="true" />
                <div className="bhx-stage-orbit bhx-stage-orbit--outer" aria-hidden="true" />
                <div className="bhx-stage-orbit bhx-stage-orbit--inner" aria-hidden="true" />

                {/* Seamless 3D illuminated data platform WebP */}
                <motion.div
                  className="bhx-platform-wrap"
                  animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}hero-platform.webp`}
                    alt={
                      isAr
                        ? 'منصة بيانات ثلاثية الأبعاد مضيئة من Bias.tech'
                        : 'Bias.tech illuminated 3D AI data platform'
                    }
                    width={1344}
                    height={756}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="bhx-platform-img"
                  />
                </motion.div>

                {/* Desktop floating glassmorphism capability cards around the 3D platform */}
                <div className="bhx-fcards-desktop">
                  {floatingCards.map((card) => (
                    <motion.button
                      key={card.id}
                      type="button"
                      onClick={() => onNavigate(card.route)}
                      className={`bhx-fcard ${card.posClass}`}
                      animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                      transition={{
                        duration: card.duration,
                        delay: card.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      whileHover={prefersReduced ? undefined : { scale: 1.04, y: -4 }}
                    >
                      <div className="bhx-fcard-head">
                        <span className="bhx-fcard-icon">{card.icon}</span>
                        <span className="bhx-fcard-label">{card.label}</span>
                      </div>
                      <div className="bhx-fcard-title">{card.title}</div>
                      {card.visual}
                    </motion.button>
                  ))}
                </div>

                {/* Ambient twinkling particles */}
                <div className="bhx-particles" aria-hidden="true">
                  <span className="bhx-particle bhx-p1" />
                  <span className="bhx-particle bhx-p2" />
                  <span className="bhx-particle bhx-p3" />
                  <span className="bhx-particle bhx-p4" />
                </div>
              </div>
            </ParallaxFrame>

            {/* Mobile/Tablet clean 2x2 glass capability grid (zero overlap) */}
            <div className="bhx-fcards-mobile">
              {floatingCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigate(card.route)}
                  className="bhx-fcard bhx-fcard--static"
                >
                  <div className="bhx-fcard-head">
                    <span className="bhx-fcard-icon">{card.icon}</span>
                    <span className="bhx-fcard-label">{card.label}</span>
                  </div>
                  <div className="bhx-fcard-title">{card.title}</div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM GLASS FEATURE STRIP (4 Features) ── */}
        <motion.div
          className="bhx-feature-strip"
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: EASE_PREMIUM }}
        >
          {features.map((feat, idx) => (
            <div
              key={idx}
              className={`bhx-feature-item ${idx > 0 ? 'has-divider' : ''}`}
            >
              <span className="bhx-feature-icon" aria-hidden="true">
                {feat.icon}
              </span>
              <div className="bhx-feature-text">
                <div className="bhx-feature-title">{feat.title}</div>
                <div className="bhx-feature-sub">{feat.sub}</div>
              </div>
              {feat.withArrow && (
                <span className="bhx-feature-arrow" aria-hidden="true">
                  <ChevronDir size={16} strokeWidth={2.2} />
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
