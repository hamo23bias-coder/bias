import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  RotateCcw,
  Sparkles,
  Check,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { MARKETING_SERVICES } from '@/data/marketingData';
import { MarketingIcon } from '@/components/marketing/MarketingIcon';
import { EASE_PREMIUM, MagneticButton, SpotlightCard } from '@/components/motion/MotionPrimitives';

interface ServiceRecommenderQuizProps {
  onSelectService: (slug: string) => void;
  onViewService: (slug: string) => void;
}

type AnswerMap = {
  goal?: 'leads' | 'brand' | 'content' | 'automation';
  stage?: 'launch' | 'grow' | 'scale';
  focus?: 'organic' | 'paid' | 'creative' | 'ai';
};

interface QuizOption {
  value: string;
  label: { ar: string; en: string };
  hint: { ar: string; en: string };
}

interface QuizStep {
  key: keyof AnswerMap;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  options: QuizOption[];
}

const QUIZ_STEPS: QuizStep[] = [
  {
    key: 'goal',
    title: {
      ar: 'ما الهدف الأهم لنشاطك الآن؟',
      en: 'What is your top priority right now?',
    },
    subtitle: {
      ar: 'سيساعدنا هذا في توجيهك لأسرع مسار تسويقي مناسب.',
      en: 'This narrows the 12 services to your highest-impact track.',
    },
    options: [
      {
        value: 'leads',
        label: { ar: 'جذب عملاء ومبيعات مباشرة', en: 'Generate Leads & Sales' },
        hint: { ar: 'حملات مدفوعة وصفحات تحويل', en: 'Paid acquisition & conversion funnels' },
      },
      {
        value: 'brand',
        label: { ar: 'بناء هوية وحضور قوي بالسوق', en: 'Build Brand Authority' },
        hint: { ar: 'استراتيجية وتموضع وهوية بصرية', en: 'Strategy, positioning & visual identity' },
      },
      {
        value: 'content',
        label: { ar: 'محتوى وفيديو وتفاعل مستمر', en: 'Content, Video & Reach' },
        hint: { ar: 'سوشيال ميديا، ريلز، بودكاست وUGC', en: 'Social growth, reels, podcasts & UGC' },
      },
      {
        value: 'automation',
        label: { ar: 'قياس الأداء وأتمتة الردود بالـ AI', en: 'Analytics & AI Automation' },
        hint: { ar: 'تقارير ذكية وتأهيل عملاء آلي', en: 'Attribution dashboards & AI lead agents' },
      },
    ],
  },
  {
    key: 'stage',
    title: {
      ar: 'في أي مرحلة يوجد مشروعك حالياً؟',
      en: 'What stage is your brand currently in?',
    },
    subtitle: {
      ar: 'نوازن بين التأسيس السريع والتوسع المدروس.',
      en: 'We match deliverables to your current operational readiness.',
    },
    options: [
      {
        value: 'launch',
        label: { ar: 'تأسيس أو إطلاق قريب', en: 'Launching / Early Stage' },
        hint: { ar: 'نحتاج خطة واضحة وانطلاقة قوية', en: 'Need clear foundation and launch kit' },
      },
      {
        value: 'grow',
        label: { ar: 'نعمل ونريد مضاعفة الطلب', en: 'Active & Growing' },
        hint: { ar: 'لدينا منتج ونريد قنوات نمو ثابتة', en: 'Have traction, need predictable channels' },
      },
      {
        value: 'scale',
        label: { ar: 'توسع وربط الأنظمة معاً', en: 'Scaling & Optimizing' },
        hint: { ar: 'تحسين العائد وربط التتبع بالـ AI', en: 'CRO, multi-channel attribution & AI ops' },
      },
    ],
  },
  {
    key: 'focus',
    title: {
      ar: 'أي قناة تفضّل التركيز عليها أولاً؟',
      en: 'Which channel focus feels closest?',
    },
    subtitle: {
      ar: 'يمكن دمج أكثر من خدمة لاحقاً في خطة واحدة.',
      en: 'You can always bundle multiple tracks into one sprint.',
    },
    options: [
      {
        value: 'paid',
        label: { ar: 'الإعلانات الممولة والحملات السريعة', en: 'Paid Ads & Fast Campaigns' },
        hint: { ar: 'Meta / Google / TikTok / Snap', en: 'Meta / Google / TikTok / Snap' },
      },
      {
        value: 'organic',
        label: { ar: 'نتائج مستدامة عبر Google وSEO', en: 'Long-Term Search (SEO)' },
        hint: { ar: 'تحسين الظهور والمحتوى البحثي', en: 'Search visibility & authority content' },
      },
      {
        value: 'creative',
        label: { ar: 'إنتاج بصري وفيديو وصنّاع محتوى', en: 'Visual Production & Creators' },
        hint: { ar: 'هوية، مونتاج، بودكاست، UGC', en: 'Branding, editing, podcasts & UGC' },
      },
      {
        value: 'ai',
        label: { ar: 'أتمتة ذكية وبيانات قابلة للقياس', en: 'Smart AI & Live Data' },
        hint: { ar: 'وكلاء AI وتدفقات متابعة تلقائية', en: 'AI agents & automated follow-up flows' },
      },
    ],
  },
];

function computeRecommendation(answers: AnswerMap): {
  primarySlug: string;
  secondarySlugs: string[];
  reason: { ar: string; en: string };
} {
  const { goal, stage, focus } = answers;

  if (focus === 'ai' || goal === 'automation') {
    if (stage === 'scale' && focus !== 'ai') {
      return {
        primarySlug: 'marketing-analytics-reporting',
        secondarySlugs: ['ai-marketing-automation', 'paid-advertising'],
        reason: {
          ar: 'بما أنك في مرحلة توسع وتبحث عن قرارات أدق، نوصي بالبدء بلوحة التحليلات وربط الإحالة، ثم أتمتة المتابعة بالذكاء الاصطناعي.',
          en: 'Because you are scaling and focused on measurable decisions, starting with attribution dashboards paired with AI automation unlocks immediate clarity.',
        },
      };
    }
    return {
      primarySlug: 'ai-marketing-automation',
      secondarySlugs: ['marketing-analytics-reporting', 'digital-campaign-management'],
      reason: {
        ar: 'اختيارك يركّز على الكفاءة والأتمتة؛ هذا المسار يربط حملاتك بوكلاء AI لتأهيل العملاء والمتابعة الفورية داخل Bias.tech.',
        en: 'Your answers prioritize speed and leverage—this track wires your campaigns directly to AI lead qualifiers and automated follow-ups.',
      },
    };
  }

  if (focus === 'organic') {
    return {
      primarySlug: 'seo-optimization',
      secondarySlugs: ['content-creation', 'marketing-analytics-reporting'],
      reason: {
        ar: 'لتحقيق نمو عضوي مستدام يقلّل تكلفة الاستحواذ بمرور الوقت، نوصي بخطة SEO تقنية ومحتوى بحثي مترابط.',
        en: 'For compounding organic demand that lowers acquisition costs over time, technical SEO backed by structured content is your strongest foundation.',
      },
    };
  }

  if (goal === 'leads' && (focus === 'paid' || stage !== 'launch')) {
    return {
      primarySlug: stage === 'scale' ? 'digital-campaign-management' : 'paid-advertising',
      secondarySlugs: ['marketing-analytics-reporting', 'ai-marketing-automation'],
      reason: {
        ar: 'لتحويل الميزانية الإعلانية إلى عملاء فعليين بسرعة، نبدأ بهيكلة حملات ممولة دقيقة ومراقبة مستمرة لمسار التحويل.',
        en: 'To turn ad spend into qualified inquiries quickly, this track combines disciplined campaign architecture with continuous conversion tracking.',
      },
    };
  }

  if (goal === 'brand') {
    if (focus === 'creative') {
      return {
        primarySlug: 'graphic-design-branding',
        secondarySlugs: ['marketing-strategy', 'social-media-management'],
        reason: {
          ar: 'لبناء حضور بصري يترك انطباعاً احترافياً من أول نظرة، نوصي بتأسيس الهوية البصرية المتكاملة وربطها بخطة النشر.',
          en: 'To command trust from the very first glance, a cohesive brand identity paired with clear social direction creates instant authority.',
        },
      };
    }
    return {
      primarySlug: 'marketing-strategy',
      secondarySlugs: ['graphic-design-branding', 'seo-optimization'],
      reason: {
        ar: 'البدء بخطة تسويق شاملة وتموضع واضح يضمن توجيه كل دولار في المحتوى أو الإعلانات نحو جمهورك الصحيح.',
        en: 'Leading with a clear go-to-market strategy ensures every future design, content, and ad investment compounds in the right direction.',
      },
    };
  }

  if (goal === 'content' && focus === 'creative') {
    return {
      primarySlug: stage === 'launch' ? 'video-production-editing' : 'influencer-ugc-marketing',
      secondarySlugs: ['social-media-management', 'content-creation'],
      reason: {
        ar: 'المحتوى المرئي عالي الجودة هو المحرك الأسرع لبناء الثقة والانتشار العضوي؛ نوصي بإنتاج فيديو احترافي ومحتوى واقعي موثوق.',
        en: 'High-impact visual storytelling accelerates trust and organic discovery—pairing cinematic editing with authentic creator-style content.',
      },
    };
  }

  return {
    primarySlug: 'social-media-management',
    secondarySlugs: ['content-creation', 'paid-advertising'],
    reason: {
      ar: 'لضمان استمرارية الحضور والتفاعل وبناء مجتمع حول علامتك التجارية، إدارة السوشيال ميديا بخطة محتوى منظمة هي نقطة الانطلاق المثالية.',
      en: 'Consistent editorial execution builds community trust and fuels both organic reach and paid campaign performance.',
    },
  };
}

export function ServiceRecommenderQuiz({
  onSelectService,
  onViewService,
}: ServiceRecommenderQuizProps) {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  const isDone = stepIdx >= QUIZ_STEPS.length;
  const currentStep = QUIZ_STEPS[Math.min(stepIdx, QUIZ_STEPS.length - 1)];

  const handleChoose = (key: keyof AnswerMap, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStepIdx((prev) => prev + 1);
  };

  const reset = () => {
    setAnswers({});
    setStepIdx(0);
  };

  const result = isDone ? computeRecommendation(answers) : null;
  const primaryService = result
    ? MARKETING_SERVICES.find((s) => s.slug === result.primarySlug)
    : undefined;
  const secondaryServices = result
    ? MARKETING_SERVICES.filter((s) => result.secondarySlugs.includes(s.slug))
    : [];

  return (
    <SpotlightCard
      className="bm-quiz-shell"
      spotlightColor="rgba(255, 107, 53, 0.14)"
      enableTilt={false}
    >
      <div className="bm-quiz-header">
        <div className="bm-quiz-badge">
          <Compass size={15} />
          <span>{isAr ? 'موجّه اختيار الخدمة الذكي (30 ثانية)' : 'Smart Service Finder (30s)'}</span>
        </div>

        <div className="bm-quiz-progress-meta">
          {!isDone ? (
            <span className="bm-num">
              {isAr ? `السؤال ${stepIdx + 1} من ${QUIZ_STEPS.length}` : `Step ${stepIdx + 1} of ${QUIZ_STEPS.length}`}
            </span>
          ) : (
            <span className="bm-quiz-done-pill">
              <Check size={13} />
              <span>{isAr ? 'توصية مخصصة' : 'Recommended Match'}</span>
            </span>
          )}
        </div>
      </div>

      {/* Step progress bar */}
      <div className="bm-quiz-bar-track" aria-hidden="true">
        <motion.div
          className="bm-quiz-bar-fill"
          initial={false}
          animate={{ width: `${(Math.min(stepIdx, QUIZ_STEPS.length) / QUIZ_STEPS.length) * 100}%` }}
          transition={{ duration: 0.4, ease: EASE_PREMIUM }}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!isDone ? (
          <motion.div
            key={`step-${stepIdx}`}
            initial={{ opacity: 0, x: isRTL ? -18 : 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRTL ? 18 : -18 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
          >
            <h3 className="bm-quiz-title">{currentStep.title[lang]}</h3>
            <p className="bm-quiz-sub">{currentStep.subtitle[lang]}</p>

            <div className="bm-quiz-options">
              {currentStep.options.map((opt) => {
                const selected = answers[currentStep.key] === opt.value;
                return (
                  <motion.button
                    key={opt.value}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => handleChoose(currentStep.key, opt.value)}
                    className={`bm-quiz-option ${selected ? 'is-selected' : ''}`}
                  >
                    <span className="bm-quiz-option-label">{opt.label[lang]}</span>
                    <span className="bm-quiz-option-hint">{opt.hint[lang]}</span>
                  </motion.button>
                );
              })}
            </div>

            {stepIdx > 0 && (
              <div className="bm-quiz-footer">
                <button
                  type="button"
                  onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
                  className="bm-quiz-ghost-btn"
                >
                  <BackIcon size={15} />
                  <span>{isAr ? 'السؤال السابق' : 'Previous Question'}</span>
                </button>
              </div>
            )}
          </motion.div>
        ) : primaryService && result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className="bm-quiz-result"
          >
            <div className="bm-quiz-result-main">
              <div className="bm-quiz-result-icon">
                <MarketingIcon name={primaryService.icon} size={24} />
              </div>
              <div className="bm-quiz-result-copy">
                <div className="bm-quiz-result-kicker">
                  <Sparkles size={14} />
                  <span>{isAr ? 'نوصي بالبدء بهذه الخدمة' : 'Best Starting Track'}</span>
                </div>
                <h3 className="bm-quiz-result-title">{primaryService.title[lang]}</h3>
                <p className="bm-quiz-result-reason">{result.reason[lang]}</p>
              </div>
            </div>

            <div className="bm-quiz-result-actions">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => onSelectService(primaryService.slug)}
                  className="bm-btn-primary"
                >
                  <span>{isAr ? 'اخترها وانتقل للنموذج' : 'Pre-Fill Consultation Form'}</span>
                  <ArrowIcon size={16} />
                </button>
              </MagneticButton>
              <button
                type="button"
                onClick={() => onViewService(primaryService.slug)}
                className="bm-btn-secondary-dark"
              >
                {isAr ? 'تفاصيل الخدمة' : 'Service Details'}
              </button>
              <button type="button" onClick={reset} className="bm-quiz-ghost-btn">
                <RotateCcw size={14} />
                <span>{isAr ? 'إعادة الاختيار' : 'Start Over'}</span>
              </button>
            </div>

            {secondaryServices.length > 0 && (
              <div className="bm-quiz-extras">
                <span className="bm-quiz-extras-label">
                  {isAr ? 'خدمات مكملة مقترحة:' : 'Complementary pairings:'}
                </span>
                <div className="bm-quiz-extras-list">
                  {secondaryServices.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => onViewService(srv.slug)}
                      className="bm-quiz-extra-chip"
                    >
                      <span className="bm-num">{srv.index}.</span>
                      <span>{srv.title[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </SpotlightCard>
  );
}
