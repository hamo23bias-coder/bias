import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Code2,
  Compass,
  Megaphone,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM, MagneticButton, SpotlightCard } from '@/components/motion/MotionPrimitives';

interface ProjectPathFinderProps {
  onNavigate: (path: string) => void;
}

type PathKey = 'ai' | 'software' | 'data' | 'marketing';

interface PathChoice {
  id: PathKey;
  icon: React.ReactNode;
  label: { ar: string; en: string };
  hint: { ar: string; en: string };
  route: string;
  secondaryRoute: string;
  title: { ar: string; en: string };
  summary: { ar: string; en: string };
  ctaLabel: { ar: string; en: string };
  secondaryLabel: { ar: string; en: string };
  deliverables: { ar: string[]; en: string[] };
}

const PATH_OPTIONS: PathChoice[] = [
  {
    id: 'ai',
    icon: <Bot size={20} />,
    label: { ar: 'ذكاء اصطناعي ووكلاء AI', en: 'AI Systems & Agents' },
    hint: { ar: 'RAG، مساعدات ذكية، أتمتة', en: 'RAG, smart advisors, automation' },
    route: '/ai-studio',
    secondaryRoute: '/start-project',
    title: { ar: 'استوديو الذكاء الاصطناعي (WBIAS Studio)', en: 'WBIAS Studio' },
    summary: {
      ar: 'مناسب لك إذا كنت تريد أتمتة المهام المتكررة، بناء مساعد محادثة مرتبط ببياناتك، أو دمج نماذج لغوية متقدمة في منتجك.',
      en: 'Ideal when you want to automate workflows, connect an intelligent assistant to internal knowledge, or embed LLMs into your product.',
    },
    ctaLabel: { ar: 'استكشف WBIAS Studio', en: 'Explore WBIAS Studio' },
    secondaryLabel: { ar: 'ابدأ طلب مشروع AI', en: 'Start AI Project' },
    deliverables: {
      ar: ['وكلاء AI مخصصون ومترابطون', 'أنظمة استرجاع RAG دقيقة', 'معالجة لغة عربية وإنجليزية'],
      en: ['Custom tool-calling AI agents', 'Verified RAG pipelines', 'Arabic & English NLP support'],
    },
  },
  {
    id: 'software',
    icon: <Code2 size={20} />,
    label: { ar: 'منصة ويب أو تطبيق جوال', en: 'Web or Mobile Product' },
    hint: { ar: 'React، Node، Flutter', en: 'React, Node, Flutter' },
    route: '/services',
    secondaryRoute: '/start-project',
    title: { ar: 'هندسة البرمجيات وتطوير المنتجات', en: 'Full-Stack Software Engineering' },
    summary: {
      ar: 'مناسب لبناء موقع احترافي، منصة SaaS، متجر إلكتروني، أو تطبيق iOS/Android جاهز للتوسع من الفكرة للإطلاق.',
      en: 'Built for launching scalable SaaS platforms, web applications, marketplaces, or cross-platform mobile apps from concept to production.',
    },
    ctaLabel: { ar: 'عرض الخدمات الهندسية', en: 'View Tech Services' },
    secondaryLabel: { ar: 'احجز جلسة مشروع', en: 'Book Project Call' },
    deliverables: {
      ar: ['واجهات سريعة ومتجاوبة AR/EN', 'خوادم API آمنة وقواعد بيانات', 'نشر سحابي ودعم مستمر'],
      en: ['Fast bilingual AR/EN interfaces', 'Secure APIs & PostgreSQL schemas', 'Cloud deploy & ongoing support'],
    },
  },
  {
    id: 'data',
    icon: <BarChart3 size={20} />,
    label: { ar: 'تحليل البيانات ولوحات BI', en: 'Data Analytics & BI' },
    hint: { ar: 'Power BI، Python، SQL', en: 'Power BI, Python, SQL' },
    route: '/work',
    secondaryRoute: '/start-project',
    title: { ar: 'ذكاء الأعمال وتحليل البيانات', en: 'Data Analytics & Business Intelligence' },
    summary: {
      ar: 'مناسب لتحويل البيانات المتفرقة إلى لوحات متابعة حية ومؤشرات أداء واضحة تساعد الإدارة على اتخاذ قرارات أسرع.',
      en: 'Transforms scattered operational data into live KPI dashboards and forecasting workflows for faster executive decisions.',
    },
    ctaLabel: { ar: 'شاهد نماذج أعمالنا', en: 'View Case Studies' },
    secondaryLabel: { ar: 'اطلب لوحة تحليلات', en: 'Request Dashboard' },
    deliverables: {
      ar: ['تنظيف وتوحيد مصادر البيانات', 'لوحات مؤشرات تفاعلية', 'تقارير تنفيذية آلية'],
      en: ['Automated ETL & data modeling', 'Interactive KPI dashboards', 'Scheduled executive summaries'],
    },
  },
  {
    id: 'marketing',
    icon: <Megaphone size={20} />,
    label: { ar: 'تسويق رقمي ونمو العملاء', en: 'Digital Marketing & Growth' },
    hint: { ar: 'إعلانات، SEO، محتوى، فيديو', en: 'Ads, SEO, content, video' },
    route: '/marketing',
    secondaryRoute: '/marketing/ai-marketing-automation',
    title: { ar: 'قسم WBIAS Digital المتكامل', en: 'WBIAS Digital Division' },
    summary: {
      ar: 'لدينا قسم متخصص يضم 12 خدمة تسويقية (استراتيجية، إعلانات ممولة، SEO، فيديو، وبودكاست) مترابطة مع فريقنا التقني.',
      en: 'Our dedicated marketing division delivers 12 specialized services spanning strategy, paid media, SEO, video, podcasts, and AI automation.',
    },
    ctaLabel: { ar: 'انتقل إلى WBIAS Digital', en: 'Go to WBIAS Digital' },
    secondaryLabel: { ar: 'أتمتة التسويق بالـ AI', en: 'AI Marketing Track' },
    deliverables: {
      ar: ['12 خدمة تسويقية متخصصة', 'موجّه اختيار سريع للخدمة', 'تكامل مباشر مع WBIAS Development'],
      en: ['12 specialized marketing services', 'Interactive service recommender', 'Direct WBIAS Development sync'],
    },
  },
];

export function ProjectPathFinder({ onNavigate }: ProjectPathFinderProps) {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const [selectedId, setSelectedId] = useState<PathKey | null>(null);
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const selected = selectedId ? PATH_OPTIONS.find((p) => p.id === selectedId) : null;

  return (
    <SpotlightCard
      className="bh-finder-shell"
      spotlightColor="rgba(0, 210, 255, 0.14)"
      enableTilt={false}
    >
      <div className="bh-finder-head">
        <div className="bh-finder-badge">
          <Compass size={15} />
          <span>{isAr ? 'موجّه المسار السريع' : 'Quick Project Compass'}</span>
        </div>

        {selected && (
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="bh-finder-reset"
          >
            <RotateCcw size={14} />
            <span>{isAr ? 'تغيير الاختيار' : 'Choose Again'}</span>
          </button>
        )}
      </div>

      <h3 className="bh-finder-title">
        {isAr
          ? 'ما التحدي الأساسي الذي تريد أن نحلّه لك؟'
          : 'Which challenge should we help you solve first?'}
      </h3>
      <p className="bh-finder-sub">
        {isAr
          ? 'اختر مساراً واحداً لنظهر لك مباشرةً المسار الأنسب وخطوة البداية الواضحة.'
          : 'Pick one track and we will highlight the best starting destination immediately.'}
      </p>

      <div className="bh-finder-grid">
        {PATH_OPTIONS.map((opt) => {
          const active = opt.id === selectedId;
          return (
            <motion.button
              key={opt.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => setSelectedId(opt.id)}
              className={`bh-finder-option ${active ? 'is-active' : ''}`}
            >
              <span className="bh-finder-opt-icon">{opt.icon}</span>
              <span className="bh-finder-opt-label">{opt.label[lang]}</span>
              <span className="bh-finder-opt-hint">{opt.hint[lang]}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="bh-finder-result"
          >
            <div className="bh-finder-result-kicker">
              <Sparkles size={14} />
              <span>{isAr ? 'المسار المقترح لك' : 'Recommended Destination'}</span>
            </div>
            <h4 className="bh-finder-result-title">{selected.title[lang]}</h4>
            <p className="bh-finder-result-desc">{selected.summary[lang]}</p>

            <ul className="bh-finder-result-list">
              {selected.deliverables[lang].map((item, idx) => (
                <li key={idx}>
                  <span className="bh-finder-check">
                    <Check size={13} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bh-finder-result-actions">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(selected.route);
                    window.scrollTo({ top: 0 });
                  }}
                  className="b-btn-main"
                  style={{ padding: '0.78rem 1.45rem', fontSize: '0.88rem' }}
                >
                  <span>{selected.ctaLabel[lang]}</span>
                  <ArrowIcon size={16} />
                </button>
              </MagneticButton>
              <button
                type="button"
                onClick={() => {
                  onNavigate(selected.secondaryRoute);
                  window.scrollTo({ top: 0 });
                }}
                className="b-btn-ghost"
                style={{ padding: '0.78rem 1.3rem', fontSize: '0.86rem' }}
              >
                {selected.secondaryLabel[lang]}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}
