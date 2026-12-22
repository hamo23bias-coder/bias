import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Send,
  X,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM, MagneticButton } from '@/components/motion/MotionPrimitives';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';
import { WORK_CATEGORY_AR, type WorkProject } from './workData';

interface ProjectDetailModalProps {
  project: WorkProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onNavigate: (path: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onPrev,
  onNext,
  onNavigate,
}: ProjectDetailModalProps) {
  const { t, lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const PrevIcon = isRTL ? ChevronRight : ChevronLeft;
  const NextIcon = isRTL ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') isRTL ? onPrev() : onNext();
      if (e.key === 'ArrowLeft') isRTL ? onNext() : onPrev();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrev, onNext, isRTL]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="bwk-modal-root"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bwk-modal-title"
        >
          <motion.div
            className="bwk-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          />

          <motion.div
            key={project.id}
            className={`bwk-modal-panel bwk-tone--${project.tone}`}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
          >
            {/* Header */}
            <div className="bwk-modal-head">
              <div className="bwk-modal-meta">
                <span className="bwk-modal-code" dir="ltr">{project.code}</span>
                <span className="bwk-modal-cat">
                  {isAr ? (WORK_CATEGORY_AR[project.category] ?? project.category) : project.category}
                </span>
                <span className="bwk-modal-year" dir="ltr">{project.year}</span>
                {project.featured && (
                  <span className="bwk-featured-pill">
                    <Award size={11} />
                    <span>{isAr ? 'مميز' : 'FEATURED'}</span>
                  </span>
                )}
              </div>

              <div className="bwk-modal-head-actions">
                <button
                  type="button"
                  className="bwk-modal-nav-btn"
                  onClick={onPrev}
                  aria-label={isAr ? 'المشروع السابق' : 'Previous project'}
                >
                  <PrevIcon size={16} />
                </button>
                <button
                  type="button"
                  className="bwk-modal-nav-btn"
                  onClick={onNext}
                  aria-label={isAr ? 'المشروع التالي' : 'Next project'}
                >
                  <NextIcon size={16} />
                </button>
                <button
                  type="button"
                  className="bwk-modal-close"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق التفاصيل' : 'Close case study'}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="bwk-modal-scroll">
              <div className="bwk-modal-visual">
                <div className="bwk-card-grid-bg" aria-hidden="true" />
                <ProjectPreviewCanvas projectId={project.id} size="large" />
                <div className="bwk-modal-highlight">
                  <strong dir="ltr">{project.highlight.value}</strong>
                  <span>{isAr ? project.highlight.label_ar : project.highlight.label_en}</span>
                </div>
              </div>

              <div className="bwk-modal-content">
                <h2 id="bwk-modal-title" className="bwk-modal-title">
                  {isAr ? project.title_ar : project.title_en}
                </h2>
                <p className="bwk-modal-desc">
                  {isAr ? project.desc_ar : project.desc_en}
                </p>

                <div className="bwk-modal-grid">
                  <div className="bwk-modal-box">
                    <h3>{isAr ? 'أبرز القدرات المنفّذة' : 'Key Delivered Capabilities'}</h3>
                    <ul className="bwk-modal-list">
                      {(isAr ? project.capabilities.ar : project.capabilities.en).map((item, idx) => (
                        <li key={idx}>
                          <span className="bwk-check" aria-hidden="true">
                            <Check size={12} strokeWidth={2.5} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bwk-modal-box">
                    <h3>{isAr ? 'التقنيات المستخدمة' : 'Technology Stack'}</h3>
                    <div className="bwk-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="bwk-tag" dir="ltr">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bwk-modal-foot">
              <MagneticButton>
                <button
                  type="button"
                  className="bhx-btn bhx-btn--primary"
                  onClick={() => {
                    onClose();
                    onNavigate('/start-project');
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <Send size={15} strokeWidth={2.2} className="bhx-btn-icon" />
                  <span>{isAr ? 'اطلب مشروعاً مشابهاً' : 'Request Similar Build'}</span>
                </button>
              </MagneticButton>

              <button
                type="button"
                className="bhx-btn bhx-btn--glass"
                onClick={() => {
                  onClose();
                  onNavigate('/services');
                  window.scrollTo({ top: 0 });
                }}
              >
                <Code2 size={15} />
                <span>{t('case_tech')}</span>
                <ArrowIcon size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
