import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Bot,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  EASE_PREMIUM,
  MagneticButton,
  MaskedRevealText,
} from '@/components/motion/MotionPrimitives';
import type { ServiceCategory } from './servicesData';

interface ServicesHeroProps {
  onSelectCategory: (cat: ServiceCategory) => void;
  onStartProject: () => void;
}

export function ServicesHero({ onSelectCategory, onStartProject }: ServicesHeroProps) {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const domains: Array<{
    id: ServiceCategory;
    icon: React.ReactNode;
    label: string;
    count: string;
    tone: string;
  }> = [
    {
      id: 'ai-data',
      icon: <Bot size={20} strokeWidth={1.9} />,
      label: isAr ? 'الذكاء الاصطناعي والبيانات' : 'AI & Data Systems',
      count: isAr ? '3 خدمات' : '3 Services',
      tone: 'cyan',
    },
    {
      id: 'web-mobile',
      icon: <Code2 size={20} strokeWidth={1.9} />,
      label: isAr ? 'الويب والجوال والتجارة' : 'Web, Mobile & Commerce',
      count: isAr ? '4 خدمات' : '4 Services',
      tone: 'blue',
    },
    {
      id: 'enterprise',
      icon: <Workflow size={20} strokeWidth={1.9} />,
      label: isAr ? 'الأنظمة والأتمتة' : 'Enterprise & Automation',
      count: isAr ? '4 خدمات' : '4 Services',
      tone: 'indigo',
    },
    {
      id: 'cloud-exp',
      icon: <Cloud size={20} strokeWidth={1.9} />,
      label: isAr ? 'السحابة والأمان والتجربة' : 'Cloud, Security & UX',
      count: isAr ? '4 خدمات' : '4 Services',
      tone: 'teal',
    },
  ];

  const pillars = [
    {
      icon: <Layers size={20} strokeWidth={1.9} />,
      title: isAr ? '15 خدمة متخصصة' : '15 Specialized Services',
      sub: isAr ? 'من الفكرة حتى الإنتاج' : 'From discovery to production',
    },
    {
      icon: <Globe size={20} strokeWidth={1.9} />,
      title: isAr ? 'تكامل AR/EN أصلي' : 'Native AR / EN UX',
      sub: isAr ? 'دعم كامل للاتجاهين RTL/LTR' : 'Full RTL & LTR craftsmanship',
    },
    {
      icon: <ShieldCheck size={20} strokeWidth={1.9} />,
      title: isAr ? 'أمان وتوثيق كامل' : 'Security & Docs',
      sub: isAr ? 'معايير هندسية واضحة' : 'Clean, maintainable handoff',
    },
    {
      icon: <Cpu size={20} strokeWidth={1.9} />,
      title: isAr ? 'نشر سحابي ودعم' : 'Cloud Ops & Support',
      sub: isAr ? 'بنية قابلة للتوسع المستمر' : 'Built to scale with growth',
    },
  ];

  return (
    <section className="bsv-hero" aria-label={isAr ? 'واجهة الخدمات' : 'Services Hero'}>
      {/* Atmospheric Navy / Neon-Cyan Light Streaks */}
      <div className="bsv-hero-bg" aria-hidden="true">
        <div className="bsv-streak bsv-streak--1" />
        <div className="bsv-streak bsv-streak--2" />
        <div className="bsv-glow bsv-glow--1" />
        <div className="bsv-glow bsv-glow--2" />
        <div className="bsv-grid-bg" />
      </div>

      <div className="bsv-container">
        <div className="bsv-hero-layout">
          {/* ── COPY COLUMN ── */}
          <motion.div
            className="bsv-hero-copy"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          >
            <div className="bsv-eyebrow">
              <span className="bsv-eyebrow-dot" />
              <span>
                {isAr
                  ? 'دليل خدمات WBIAS Development — 15 تخصصاً هندسياً'
                  : 'WBIAS Development Capabilities — 15 Engineering Disciplines'}
              </span>
            </div>

            <h1 className="bsv-hero-title">
              <MaskedRevealText as="span" delay={0.05}>
                {isAr ? 'حلول تقنية' : 'Full-Stack'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.13}>
                {isAr ? 'متكاملة من الفكرة' : 'Engineering From'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.21}>
                <span className="bsv-title-accent">
                  {isAr ? 'حتى الإنتاج.' : 'Concept to Launch.'}
                </span>
              </MaskedRevealText>
            </h1>

            <p className="bsv-hero-desc">
              {isAr
                ? 'نجمع تحت سقف واحد بين الذكاء الاصطناعي، تطوير الويب والتطبيقات، تحليل البيانات، الأتمتة، السحابة، والأمن السيبراني — تصفح كل خدمة أو اختر مسارك مباشرة.'
                : 'AI systems, web & mobile engineering, analytics, automation, cloud operations, and cybersecurity unified under one roof. Filter by discipline or open any service for deliverables.'}
            </p>

            <div className="bsv-hero-actions">
              <MagneticButton>
                <button
                  type="button"
                  className="bhx-btn bhx-btn--primary"
                  onClick={() => onSelectCategory('all')}
                >
                  <ArrowDown size={16} strokeWidth={2.2} />
                  <span>{isAr ? 'استكشف الخدمات الـ 15' : 'Explore All 15 Services'}</span>
                </button>
              </MagneticButton>
              <motion.button
                type="button"
                className="bhx-btn bhx-btn--glass"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onStartProject}
              >
                <Send size={15} strokeWidth={2.1} className="bhx-btn-icon" />
                <span>{isAr ? 'اطلب استشارة مجانية' : 'Request Consultation'}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* ── INTERACTIVE 4-DOMAIN GLASS HUB ── */}
          <motion.div
            className="bsv-hub-wrap"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: EASE_PREMIUM }}
          >
            <div className="bsv-hub">
              <div className="bsv-hub-core" aria-hidden="true">
                <div className="bsv-hub-ring bsv-hub-ring--outer" />
                <div className="bsv-hub-ring bsv-hub-ring--inner" />
                <div className="bsv-hub-center">
                  <Sparkles size={20} strokeWidth={2} />
                  <strong>15</strong>
                  <span>{isAr ? 'خدمة' : 'Services'}</span>
                </div>
              </div>

              <div className="bsv-hub-grid">
                {domains.map((dom, idx) => (
                  <motion.button
                    key={dom.id}
                    type="button"
                    className={`bsv-hub-node bsv-tone--${dom.tone}`}
                    onClick={() => onSelectCategory(dom.id)}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.22 + idx * 0.06, ease: EASE_PREMIUM }}
                    whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="bsv-hub-icon" aria-hidden="true">{dom.icon}</span>
                    <span className="bsv-hub-meta">
                      <strong>{dom.label}</strong>
                      <small>{dom.count}</small>
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM 4-PILLAR GLASS STRIP ── */}
        <motion.div
          className="bsv-pillars-strip"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: EASE_PREMIUM }}
        >
          {pillars.map((p, idx) => (
            <div key={idx} className={`bsv-pillar-cell ${idx > 0 ? 'has-divider' : ''}`}>
              <span className="bsv-pillar-icon" aria-hidden="true">{p.icon}</span>
              <div className="bsv-pillar-body">
                <div className="bsv-pillar-title">{p.title}</div>
                <div className="bsv-pillar-sub">{p.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
