import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Compass, Layers, Rocket, BarChart3 } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { LAUNCH_WORKFLOW_STEPS } from '@/data/marketingData';
import { EASE_PREMIUM, SpotlightCard } from '@/components/motion/MotionPrimitives';

const STEP_META = [
  {
    icon: <Compass size={22} />,
    dayLabel: { ar: 'اليوم 1 – 2', en: 'Days 1–2' },
    artifacts: {
      ar: ['تحليل الوضع الرقمي الحالي', 'خريطة الجمهور والقنوات', 'ملخص الفرص ذات الأولوية'],
      en: ['Current funnel diagnostic', 'Audience & channel map', 'Prioritized opportunity brief'],
    },
  },
  {
    icon: <Layers size={22} />,
    dayLabel: { ar: 'اليوم 3 – 4', en: 'Days 3–4' },
    artifacts: {
      ar: ['هيكل الرسالة التسويقية', 'تجهيز القوالب والمخرجات', 'إعداد مسارات التحويل'],
      en: ['Messaging architecture', 'Creative & copy templates', 'Conversion path blueprint'],
    },
  },
  {
    icon: <Rocket size={22} />,
    dayLabel: { ar: 'اليوم 5 – 6', en: 'Days 5–6' },
    artifacts: {
      ar: ['ربط التتبع والتحليلات', 'إطلاق الحملات والمحتوى', 'تفعيل أتمتة المتابعة'],
      en: ['Tracking & analytics setup', 'Campaign & content launch', 'Automated follow-up wiring'],
    },
  },
  {
    icon: <BarChart3 size={22} />,
    dayLabel: { ar: 'اليوم 7 فصاعداً', en: 'Day 7+' },
    artifacts: {
      ar: ['مراجعة أسبوعية للنتائج', 'اختبارات تحسين مستمرة', 'تقرير تنفيذي واضح'],
      en: ['Weekly performance sprints', 'Iterative creative testing', 'Clear executive summary'],
    },
  },
];

export function StickyScrollProcess() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-step-idx');
            if (idxAttr !== null) {
              setActiveIdx(Number(idxAttr));
            }
          }
        });
      },
      {
        rootMargin: '-32% 0px -42% 0px',
        threshold: 0.1,
      },
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const currentStep = LAUNCH_WORKFLOW_STEPS[activeIdx] ?? LAUNCH_WORKFLOW_STEPS[0];
  const currentMeta = STEP_META[activeIdx] ?? STEP_META[0];
  const pct = ((activeIdx + 1) / LAUNCH_WORKFLOW_STEPS.length) * 100;

  return (
    <div className="bm-sticky-process">
      {/* Left/Start Sticky Visual Stage (Desktop) */}
      <div className="bm-sticky-stage-col">
        <div className="bm-sticky-stage">
          <SpotlightCard
            className="bm-sticky-card"
            spotlightColor="rgba(255, 107, 53, 0.16)"
            enableTilt={false}
          >
            <div className="bm-sticky-top">
              <div className="bm-sticky-icon">{currentMeta.icon}</div>
              <div className="bm-sticky-progress-ring" aria-hidden="true">
                <svg viewBox="0 0 44 44" className="bm-ring-svg">
                  <circle cx="22" cy="22" r="18" className="bm-ring-track" />
                  <motion.circle
                    cx="22"
                    cy="22"
                    r="18"
                    className="bm-ring-fill"
                    initial={false}
                    animate={{ pathLength: pct / 100 }}
                    transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                  />
                </svg>
                <span className="bm-num bm-ring-text">0{activeIdx + 1}</span>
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
                <div className="bm-sticky-day">{currentMeta.dayLabel[lang]}</div>
                <h3 className="bm-sticky-title">{currentStep.title[lang]}</h3>
                <p className="bm-sticky-desc">{currentStep.description[lang]}</p>

                <ul className="bm-sticky-list">
                  {currentMeta.artifacts[lang].map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                    >
                      <span className="bm-sticky-check">
                        <Check size={13} />
                      </span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Quick phase stepper dots */}
            <div className="bm-sticky-dots" role="tablist" aria-label={isAr ? 'مراحل التنفيذ' : 'Onboarding phases'}>
              {LAUNCH_WORKFLOW_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  onClick={() => {
                    setActiveIdx(idx);
                    stepRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`bm-sticky-dot-btn ${idx === activeIdx ? 'is-active' : ''}`}
                >
                  <span className="bm-num">{s.step}</span>
                </button>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Right/End Scrolling Phase Cards */}
      <div className="bm-sticky-steps-col">
        {LAUNCH_WORKFLOW_STEPS.map((step, idx) => {
          const meta = STEP_META[idx] ?? STEP_META[0];
          const active = idx === activeIdx;
          return (
            <div
              key={step.step}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              data-step-idx={idx}
              onClick={() => setActiveIdx(idx)}
              className={`bm-scroll-step-card ${active ? 'is-active' : ''}`}
            >
              <div className="bm-scroll-step-head">
                <span className="bm-num bm-scroll-step-num">{step.step}</span>
                <span className="bm-scroll-step-day">{meta.dayLabel[lang]}</span>
              </div>
              <h3 className="bm-scroll-step-title">{step.title[lang]}</h3>
              <p className="bm-scroll-step-desc">{step.description[lang]}</p>
              <div className="bm-scroll-step-chips">
                {meta.artifacts[lang].map((chip, cIdx) => (
                  <span key={cIdx} className="bm-scroll-step-chip">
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
