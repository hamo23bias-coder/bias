import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Code2, Compass, Layers, Rocket } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM, SpotlightCard } from '@/components/motion/MotionPrimitives';

const STEPS = [
  {
    num: '01',
    icon: <Compass size={22} />,
    phase: { ar: 'الأسبوع 1', en: 'Week 1' },
    title: { ar: 'الاستكشاف وتحديد النطاق', en: 'Discovery & Scope Clarity' },
    desc: {
      ar: 'نحلّل هدفك التجاري، المستخدمين، والمتطلبات التقنية لنضع خارطة طريق واضحة وجدول تسليم واقعي قبل كتابة أي سطر كود.',
      en: 'We align on business outcomes, user flows, and technical constraints to lock a realistic roadmap before engineering starts.',
    },
    chips: {
      ar: ['تحليل المتطلبات', 'خارطة المزايا', 'تقدير الجدول الزمني'],
      en: ['Requirement brief', 'Feature roadmap', 'Delivery timeline'],
    },
  },
  {
    num: '02',
    icon: <Layers size={22} />,
    phase: { ar: 'الأسبوع 2', en: 'Week 2' },
    title: { ar: 'التصميم والمعمارية الهندسية', en: 'UX Design & Architecture' },
    desc: {
      ar: 'نصمّم واجهات AR/EN متناسقة ومعمارية بيانات وواجهات API قابلة للتوسع والأمان منذ اليوم الأول.',
      en: 'Crafting bilingual AR/EN interfaces alongside secure database schemas and modular API architecture built for scale.',
    },
    chips: {
      ar: ['نماذج واجهات UI/UX', 'تصميم قاعدة البيانات', 'عقود API'],
      en: ['UI/UX prototypes', 'PostgreSQL schema', 'API contracts'],
    },
  },
  {
    num: '03',
    icon: <Code2 size={22} />,
    phase: { ar: 'مرحلة البناء', en: 'Build Sprints' },
    title: { ar: 'التطوير والتكامل بالذكاء الاصطناعي', en: 'Engineering & AI Integration' },
    desc: {
      ar: 'ننفّذ المشروع عبر مراحل قصيرة مع معاينة حية مستمرة، ودمج وكلاء AI والتحليلات والأتمتة بسلاسة داخل النظام.',
      en: 'Iterative sprints with continuous preview links, integrating AI agents, analytics, and automated workflows seamlessly.',
    },
    chips: {
      ar: ['تطوير متسلسل شفاف', 'معاينات Preview حية', 'اختبار الأداء والأمان'],
      en: ['Transparent sprints', 'Live preview URLs', 'Security & QA checks'],
    },
  },
  {
    num: '04',
    icon: <Rocket size={22} />,
    phase: { ar: 'الإطلاق وما بعده', en: 'Launch & Scale' },
    title: { ar: 'الإطلاق الرسمي والدعم المستمر', en: 'Production Launch & Growth' },
    desc: {
      ar: 'ننشر على البنية السحابية مع مراقبة الأداء وتجهيز التحليلات والتوثيق، ونبقى معك للتطوير والتحسين المستمر.',
      en: 'Production deployment with monitoring, documentation, and analytics—plus optional ongoing iteration as your product grows.',
    },
    chips: {
      ar: ['نشر سحابي مستقر', 'توثيق وتسليم واضح', 'دعم وتحسين مستمر'],
      en: ['Reliable cloud deploy', 'Clean handoff docs', 'Ongoing support'],
    },
  },
];

export function StickyEngineeringProcess() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const [activeIdx, setActiveIdx] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.getAttribute('data-eng-step');
            if (idx !== null) setActiveIdx(Number(idx));
          }
        });
      },
      { rootMargin: '-32% 0px -42% 0px', threshold: 0.1 },
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const current = STEPS[activeIdx] ?? STEPS[0];
  const progress = (activeIdx + 1) / STEPS.length;

  return (
    <div className="bh-sticky-process">
      <div className="bh-sticky-stage-col">
        <div className="bh-sticky-stage">
          <SpotlightCard
            className="bh-sticky-card"
            spotlightColor="rgba(0, 210, 255, 0.15)"
            enableTilt={false}
          >
            <div className="bh-sticky-top">
              <div className="bh-sticky-icon">{current.icon}</div>
              <div className="bh-sticky-ring" aria-hidden="true">
                <svg viewBox="0 0 44 44" className="bh-ring-svg">
                  <circle cx="22" cy="22" r="18" className="bh-ring-track" />
                  <motion.circle
                    cx="22"
                    cy="22"
                    r="18"
                    className="bh-ring-fill"
                    initial={false}
                    animate={{ pathLength: progress }}
                    transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                  />
                </svg>
                <span className="bh-ring-text">{current.num}</span>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              >
                <div className="bh-sticky-phase">{current.phase[lang]}</div>
                <h3 className="bh-sticky-title">{current.title[lang]}</h3>
                <p className="bh-sticky-desc">{current.desc[lang]}</p>

                <ul className="bh-sticky-list">
                  {current.chips[lang].map((chip, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                    >
                      <span className="bh-sticky-check">
                        <Check size={13} />
                      </span>
                      <span>{chip}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="bh-sticky-dots" role="tablist" aria-label={isAr ? 'مراحل التنفيذ الهندسي' : 'Engineering phases'}>
              {STEPS.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  onClick={() => {
                    setActiveIdx(idx);
                    refs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`bh-sticky-dot-btn ${idx === activeIdx ? 'is-active' : ''}`}
                >
                  {step.num}
                </button>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>

      <div className="bh-sticky-steps-col">
        {STEPS.map((step, idx) => {
          const active = idx === activeIdx;
          return (
            <div
              key={step.num}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              data-eng-step={idx}
              onClick={() => setActiveIdx(idx)}
              className={`bh-scroll-step-card ${active ? 'is-active' : ''}`}
            >
              <div className="bh-scroll-step-head">
                <span className="bh-scroll-step-num">{step.num}</span>
                <span className="bh-scroll-step-phase">{step.phase[lang]}</span>
              </div>
              <h3 className="bh-scroll-step-title">{step.title[lang]}</h3>
              <p className="bh-scroll-step-desc">{step.desc[lang]}</p>
              <div className="bh-scroll-step-chips">
                {step.chips[lang].map((chip, cIdx) => (
                  <span key={cIdx} className="bh-scroll-step-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
