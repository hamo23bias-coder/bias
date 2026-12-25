import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Award,
  Layers,
  Send,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  EASE_PREMIUM,
  MagneticButton,
  MaskedRevealText,
} from '@/components/motion/MotionPrimitives';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';
import {
  WORK_CATEGORY_AR,
  WORK_PROJECTS,
  type WorkProject,
} from './workData';

interface WorkHeroProps {
  onOpenProject: (project: WorkProject) => void;
  onExploreGallery: () => void;
  onStartProject: () => void;
}

export function WorkHero({
  onOpenProject,
  onExploreGallery,
  onStartProject,
}: WorkHeroProps) {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const featured = WORK_PROJECTS.filter((p) => p.featured).slice(0, 3);
  const categoryCount = new Set(WORK_PROJECTS.map((p) => p.category)).size;

  const exhibitionFacts = [
    { value: String(WORK_PROJECTS.length), label: isAr ? 'مشاريع موثّقة' : 'Documented Projects' },
    { value: String(featured.length), label: isAr ? 'أعمال مميزة' : 'Featured Showcases' },
    { value: String(categoryCount), label: isAr ? 'مجالات تقنية' : 'Tech Disciplines' },
    { value: '2023–25', label: isAr ? 'سجل التنفيذ' : 'Delivery Timeline' },
  ];

  return (
    <section className="bwk-hero" aria-label={isAr ? 'معرض أعمال WBIAS' : 'WBIAS Portfolio Exhibition'}>
      <div className="bwk-hero-bg" aria-hidden="true">
        <div className="bwk-streak bwk-streak--1" />
        <div className="bwk-streak bwk-streak--2" />
        <div className="bwk-glow bwk-glow--1" />
        <div className="bwk-glow bwk-glow--2" />
        <div className="bwk-grid-bg" />
      </div>

      <div className="bwk-container">
        <div className="bwk-hero-layout">
          {/* ── EDITORIAL COPY ── */}
          <motion.div
            className="bwk-hero-copy"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          >
            <div className="bwk-eyebrow">
              <Sparkles size={13} />
              <span>
                {isAr
                  ? 'معرض WBIAS الرقمي — مشاريع حقيقية ومنتجة'
                  : 'WBIAS Portfolio Exhibition — Real Shipped Work'}
              </span>
            </div>

            <h1 className="bwk-hero-title">
              <MaskedRevealText as="span" delay={0.05}>
                {isAr ? 'أعمالنا' : 'Work That'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.13}>
                {isAr ? 'تروي قصتنا' : 'Proves Real'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.21}>
                <span className="bwk-title-accent">
                  {isAr ? 'بنتائج ملموسة.' : 'Engineering.'}
                </span>
              </MaskedRevealText>
            </h1>

            <p className="bwk-hero-desc">
              {isAr
                ? 'مختارات من منتجاتنا الرقمية التي نفذناها في الذكاء الاصطناعي، الويب، تطبيقات الجوال، ذكاء الأعمال، وأتمتة المؤسسات — استعرض كل مشروع لمعاينة تفاصيله وتقنياته.'
                : 'Selected systems engineered across AI agents, RAG intelligence, web marketplaces, mobile banking, BI dashboards, and ERP automation. Open any project for the full story.'}
            </p>

            <div className="bwk-hero-actions">
              <MagneticButton>
                <button
                  type="button"
                  className="bhx-btn bhx-btn--primary"
                  onClick={onExploreGallery}
                >
                  <ArrowDown size={16} strokeWidth={2.2} />
                  <span>{isAr ? 'استكشف جميع المشاريع' : 'Explore All Projects'}</span>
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
                <span>{isAr ? 'ابدأ مشروعاً مشابهاً' : 'Start a Similar Project'}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* ── CASCADING 3-CARD FEATURED EXHIBITION DECK ── */}
          <motion.div
            className="bwk-deck-wrap"
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: EASE_PREMIUM }}
          >
            <div className="bwk-deck">
              {featured.map((proj, idx) => (
                <motion.button
                  key={proj.id}
                  type="button"
                  className={`bwk-deck-card bwk-deck-card--${idx} bwk-tone--${proj.tone}`}
                  onClick={() => onOpenProject(proj)}
                  whileHover={prefersReduced ? undefined : { y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <div className="bwk-deck-head">
                    <span className="bwk-deck-badge">
                      <Award size={11} />
                      <span>{isAr ? 'مميز' : 'FEATURED'}</span>
                    </span>
                    <span className="bwk-deck-year" dir="ltr">{proj.year}</span>
                  </div>
                  <ProjectPreviewCanvas projectId={proj.id} size="compact" />
                  <div className="bwk-deck-info">
                    <small>
                      {isAr ? (WORK_CATEGORY_AR[proj.category] ?? proj.category) : proj.category}
                    </small>
                    <strong>{isAr ? proj.title_ar : proj.title_en}</strong>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── EXHIBITION FACT STRIP ── */}
        <motion.div
          className="bwk-fact-strip"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34, ease: EASE_PREMIUM }}
        >
          {exhibitionFacts.map((f, idx) => (
            <div key={idx} className={`bwk-fact-cell ${idx > 0 ? 'has-divider' : ''}`}>
              <span className="bwk-fact-icon" aria-hidden="true">
                <Layers size={15} />
              </span>
              <div className="bwk-fact-body">
                <strong dir="ltr">{f.value}</strong>
                <span>{f.label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
