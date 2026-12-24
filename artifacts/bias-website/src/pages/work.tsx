import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Code2,
  LayoutGrid,
  List,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';
import {
  EASE_PREMIUM,
  MagneticButton,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';
import {
  WORK_CATEGORIES,
  WORK_CATEGORY_AR,
  WORK_PROJECTS,
  WORK_TIMELINE,
  type WorkProject,
} from '@/components/work/workData';
import { WorkHero } from '@/components/work/WorkHero';
import { ProjectPreviewCanvas } from '@/components/work/ProjectPreviewCanvas';
import { ProjectDetailModal } from '@/components/work/ProjectDetailModal';

export default function Work() {
  const { t, lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const [, navigate] = useLocation();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const galleryRef = useRef<HTMLElement>(null);

  const filtered = useMemo(
    () =>
      activeFilter === 'All'
        ? WORK_PROJECTS
        : WORK_PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter],
  );

  const filterLabel = (cat: string) => (isAr ? (WORK_CATEGORY_AR[cat] ?? cat) : cat);

  const getCategoryCount = (cat: string) =>
    cat === 'All'
      ? WORK_PROJECTS.length
      : WORK_PROJECTS.filter((p) => p.category === cat).length;

  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const navigateModal = (delta: number) => {
    if (!selectedProject) return;
    const pool = filtered.length > 0 ? filtered : WORK_PROJECTS;
    const idx = pool.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + pool.length) % pool.length;
    setSelectedProject(pool[nextIdx]);
  };

  return (
    <Layout>
      {/* ── EXHIBITION HERO WITH 3-CARD FEATURED DECK ── */}
      <WorkHero
        onOpenProject={(proj) => setSelectedProject(proj)}
        onExploreGallery={scrollToGallery}
        onStartProject={() => {
          navigate('/start-project');
          window.scrollTo({ top: 0 });
        }}
      />

      {/* ── INTERACTIVE PORTFOLIO GALLERY ── */}
      <section ref={galleryRef} id="gallery" className="bwk-gallery-section">
        <div className="bwk-bg-orb bwk-bg-orb--start" aria-hidden="true" />
        <div className="bwk-bg-orb bwk-bg-orb--end" aria-hidden="true" />

        <div className="bwk-container">
          <div className="bwk-gallery-head">
            <div>
              <div className="bwk-eyebrow">
                <Sparkles size={13} />
                <span>{t('work_eyebrow')}</span>
              </div>
              <h2 className="bwk-section-title bwk-title-grad">{t('work_title')}</h2>
              <p className="bwk-section-sub">
                {isAr
                  ? 'اضغط على أي مشروع لفتح بطاقة دراسة الحالة الكاملة والتنقل بين المشاريع بسلاسة.'
                  : 'Select any project to inspect its full case brief, capabilities, and stack—or step through with arrow keys.'}
              </p>
            </div>

            <div className="bwk-count-pill" aria-live="polite">
              <span>
                {isAr
                  ? `عرض ${filtered.length} من ${WORK_PROJECTS.length} مشاريع`
                  : `Showing ${filtered.length} of ${WORK_PROJECTS.length} projects`}
              </span>
            </div>
          </div>

          {/* ── FILTER PILLS + VIEW SWITCHER ── */}
          <div className="bwk-controls-bar">
            <div
              className="bwk-tabs"
              role="tablist"
              aria-label={isAr ? 'تصنيفات المشاريع' : 'Project categories'}
            >
              {WORK_CATEGORIES.map((cat) => {
                const active = cat === activeFilter;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`bwk-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(cat)}
                  >
                    {active && (
                      <motion.span
                        layoutId="bwkActiveTabPill"
                        className="bwk-tab-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="bwk-tab-label">{filterLabel(cat)}</span>
                    <span className="bwk-tab-count">{getCategoryCount(cat)}</span>
                  </button>
                );
              })}
            </div>

            <div className="bwk-view-toggle" role="group" aria-label={isAr ? 'طريقة العرض' : 'View mode'}>
              <button
                type="button"
                className={`bwk-view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label={isAr ? 'عرض شبكة' : 'Grid view'}
                aria-pressed={viewMode === 'grid'}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                className={`bwk-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label={isAr ? 'عرض قائمة' : 'List view'}
                aria-pressed={viewMode === 'list'}
              >
                <List size={15} />
              </button>
            </div>
          </div>

          {/* ── PROJECTS GALLERY ── */}
          {filtered.length > 0 ? (
            <motion.div
              layout
              className={viewMode === 'grid' ? 'bwk-grid' : 'bwk-list'}
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((project, idx) => (
                  <motion.div
                    layout
                    key={project.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.36,
                      delay: Math.min(idx * 0.04, 0.22),
                      ease: EASE_PREMIUM,
                    }}
                  >
                    <SpotlightCard
                      className={`bwk-card bwk-card--${viewMode} bwk-tone--${project.tone}`}
                      spotlightColor="rgba(0, 210, 255, 0.16)"
                      maxTilt={viewMode === 'grid' ? 2.6 : 1.2}
                      onClick={() => setSelectedProject(project)}
                    >
                      {/* Visual Preview Banner */}
                      <div className="bwk-card-visual">
                        <div className="bwk-card-grid-bg" aria-hidden="true" />
                        <div className="bwk-card-top-badges">
                          <span className="bwk-code-pill" dir="ltr">{project.code}</span>
                          <div className="bwk-top-right-badges">
                            {project.featured && (
                              <span className="bwk-featured-pill">
                                <Award size={11} />
                                <span>{isAr ? 'مميز' : 'FEATURED'}</span>
                              </span>
                            )}
                            <span className="bwk-year-pill" dir="ltr">{project.year}</span>
                          </div>
                        </div>

                        <ProjectPreviewCanvas
                          projectId={project.id}
                          size={viewMode === 'grid' ? 'large' : 'compact'}
                        />

                        <div className="bwk-highlight-bar">
                          <strong dir="ltr">{project.highlight.value}</strong>
                          <span>
                            {isAr ? project.highlight.label_ar : project.highlight.label_en}
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="bwk-card-body">
                        <div className="bwk-card-cat-row">
                          <span className="bwk-card-cat">
                            {filterLabel(project.category)}
                          </span>
                        </div>

                        <h3 className="bwk-card-title">
                          {isAr ? project.title_ar : project.title_en}
                        </h3>
                        <p className="bwk-card-desc">
                          {isAr ? project.desc_ar : project.desc_en}
                        </p>

                        <div className="bwk-tags">
                          {project.tags.map((tag) => (
                            <span key={tag} className="bwk-tag" dir="ltr">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="bwk-card-foot">
                          <button
                            type="button"
                            className="bwk-card-link is-primary"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                          >
                            <span>{t('case_view')}</span>
                            <ArrowIcon size={14} />
                          </button>

                          <button
                            type="button"
                            className="bwk-card-link"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate('/services');
                              window.scrollTo({ top: 0 });
                            }}
                          >
                            <Code2 size={14} />
                            <span>{t('case_tech')}</span>
                          </button>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="bwk-empty">
              <p>{isAr ? 'لا توجد مشاريع في هذا التصنيف حالياً.' : 'No projects in this category yet.'}</p>
              <button
                type="button"
                className="bhx-btn bhx-btn--glass"
                onClick={() => setActiveFilter('All')}
              >
                <RotateCcw size={15} />
                <span>{isAr ? 'عرض جميع المشاريع' : 'Show All Projects'}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── DELIVERY EVOLUTION TIMELINE (2023 → 2025) ── */}
      <section className="bwk-timeline-section">
        <div className="bwk-container">
          <div className="bwk-timeline-head">
            <div className="bwk-eyebrow">
              <span className="bwk-eyebrow-dot" />
              <span>{isAr ? 'تطور خبراتنا' : 'Delivery Evolution'}</span>
            </div>
            <h2 className="bwk-section-title bwk-title-grad">
              {isAr ? 'مسار تنفيذ متصاعد من 2023 إلى 2025' : 'A Proven Build Trajectory from 2023 to 2025'}
            </h2>
          </div>

          <div className="bwk-timeline-grid">
            {WORK_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.year}
                className="bwk-timeline-card"
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: EASE_PREMIUM }}
              >
                <div className="bwk-timeline-year" dir="ltr">{item.year}</div>
                <h3>{isAr ? item.title_ar : item.title_en}</h3>
                <p>{isAr ? item.desc_ar : item.desc_en}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CINEMATIC FINALE CTA (Preserves Marketing Cross-Link) ── */}
      <section className="bwk-cta-section">
        <div className="bwk-cta-bg" aria-hidden="true">
          <div className="bwk-cta-streak bwk-cta-streak--1" />
          <div className="bwk-cta-streak bwk-cta-streak--2" />
          <div className="bwk-cta-aura" />
        </div>

        <div className="bwk-container">
          <motion.div
            className="bwk-cta-card"
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          >
            <div className="bwk-eyebrow bwk-eyebrow--center">
              <span className="bwk-eyebrow-dot" />
              <span>{t('contact_eyebrow')}</span>
            </div>
            <h2 className="bwk-cta-title">
              {isAr ? 'مشروعكم القادم هنا' : 'Your Next Project Starts Here'}
            </h2>
            <p className="bwk-cta-desc">{t('contact_intro')}</p>

            <div className="bwk-cta-actions">
              <MagneticButton>
                <button
                  type="button"
                  className="bhx-btn bhx-btn--primary"
                  onClick={() => {
                    navigate('/start-project');
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <Send size={15} strokeWidth={2.2} className="bhx-btn-icon" />
                  <span>{t('nav_cta')}</span>
                </button>
              </MagneticButton>

              <motion.button
                type="button"
                className="bwk-mkt-pill-btn"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate('/marketing');
                  window.scrollTo({ top: 0 });
                }}
              >
                <span className="bm-pulse-dot" />
                <span>
                  {isAr
                    ? 'استكشف قسم التسويق (Bias Marketing)'
                    : 'Explore Bias Marketing'}
                </span>
                <ArrowIcon size={15} />
              </motion.button>

              <motion.a
                href="https://wa.me/201134223595"
                target="_blank"
                rel="noreferrer"
                className="bhx-btn bhx-btn--glass"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── INTERACTIVE CASE STUDY MODAL ── */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => navigateModal(-1)}
        onNext={() => navigateModal(1)}
        onNavigate={(path) => navigate(path)}
      />
    </Layout>
  );
}
