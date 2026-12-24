import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  MessageCircle,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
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
  ALL_SERVICES,
  SERVICE_CATEGORIES,
  splitServiceSummary,
  type ServiceCategory,
  type ServiceItem,
} from '@/components/services/servicesData';
import { ServicesHero } from '@/components/services/ServicesHero';
import { ServiceCardVisual } from '@/components/services/ServiceCardVisual';
import { ServiceDetailDrawer } from '@/components/services/ServiceDetailDrawer';

export default function Services() {
  const { t, lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const [, navigate] = useLocation();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const catalogRef = useRef<HTMLElement>(null);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SERVICES.filter((svc) => {
      const catOk = activeCategory === 'all' || svc.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const name = t(svc.nameKey).toLowerCase();
      const tools = t(svc.toolsKey).toLowerCase();
      const tags = svc.tags.join(' ').toLowerCase();
      return name.includes(q) || tools.includes(q) || tags.includes(q) || svc.num.includes(q);
    });
  }, [activeCategory, query, t]);

  const scrollToCatalog = (cat: ServiceCategory) => {
    setActiveCategory(cat);
    catalogRef.current?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const getCategoryCount = (cat: ServiceCategory) =>
    cat === 'all'
      ? ALL_SERVICES.length
      : ALL_SERVICES.filter((s) => s.category === cat).length;

  const engagementModels = [
    {
      icon: <Wrench size={20} strokeWidth={1.9} />,
      num: '01',
      title: isAr ? 'بناء منتج متكامل' : 'End-to-End Product Build',
      desc: isAr
        ? 'من الاستكشاف والتصميم وحتى تطوير الواجهة والخلفية والنشر السحابي والتوثيق الكامل.'
        : 'From discovery and UX prototyping through full-stack engineering, deployment, and docs.',
    },
    {
      icon: <Bot size={20} strokeWidth={1.9} />,
      num: '02',
      title: isAr ? 'دمج AI وأتمتة العمليات' : 'AI & Workflow Integration',
      desc: isAr
        ? 'ربط وكلاء الذكاء الاصطناعي وأنظمة RAG وأتمتة المهام مباشرةً مع موقعك وأدوات شركتك القائمة.'
        : 'Plugging AI agents, RAG retrieval, and automated workflows into your existing tools.',
    },
    {
      icon: <ShieldCheck size={20} strokeWidth={1.9} />,
      num: '03',
      title: isAr ? 'تطوير مستمر وتحسين الأداء' : 'Ongoing Engineering Support',
      desc: isAr
        ? 'مرافقة تقنية مرنة لإضافة مزايا جديدة، تعزيز الأمان، ومراقبة استقرار النظام مع نمو المستخدمين.'
        : 'Flexible engineering partnership for new features, hardening, and reliability as you grow.',
    },
  ];

  const marketingTracks = isAr
    ? ['استراتيجية التسويق', 'الإعلانات الممولة', 'تحسين محركات البحث', 'التسويق بالـ AI والأتمتة']
    : ['Marketing Strategy', 'Paid Advertising', 'SEO & Search', 'AI Marketing Automation'];

  return (
    <Layout>
      {/* ── SERVICES HERO & INTERACTIVE DOMAIN HUB ── */}
      <ServicesHero
        onSelectCategory={scrollToCatalog}
        onStartProject={() => {
          navigate('/start-project');
          window.scrollTo({ top: 0 });
        }}
      />

      {/* ── INTERACTIVE 15-SERVICE CATALOG ── */}
      <section ref={catalogRef} id="catalog" className="bsv-catalog-section">
        <div className="bsv-bg-orb bsv-bg-orb--start" aria-hidden="true" />
        <div className="bsv-bg-orb bsv-bg-orb--end" aria-hidden="true" />

        <div className="bsv-container">
          <div className="bsv-catalog-head">
            <div>
              <div className="bsv-eyebrow">
                <span className="bsv-eyebrow-dot" />
                <span>{t('svc_eyebrow')}</span>
              </div>
              <h2 className="bsv-section-title bsv-title-grad">{t('svc_title')}</h2>
              <p className="bsv-section-sub">
                {isAr
                  ? 'اضغط على أي خدمة لعرض تفاصيل المخرجات والتقنيات الأساسية والخطوة التالية.'
                  : 'Click any service card to inspect typical deliverables, stack details, and next steps.'}
              </p>
            </div>

            <div className="bsv-count-pill" aria-live="polite">
              <Sparkles size={14} />
              <span>
                {isAr
                  ? `عرض ${filteredServices.length} من ${ALL_SERVICES.length} خدمة`
                  : `Showing ${filteredServices.length} of ${ALL_SERVICES.length} services`}
              </span>
            </div>
          </div>

          {/* ── FILTER BAR & LIVE SEARCH ── */}
          <div className="bsv-filter-bar">
            <div
              className="bsv-tabs"
              role="tablist"
              aria-label={isAr ? 'تصنيفات الخدمات' : 'Service categories'}
            >
              {SERVICE_CATEGORIES.map((cat) => {
                const active = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`bsv-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="bsvActiveTabPill"
                        className="bsv-tab-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="bsv-tab-label">{cat.short[lang]}</span>
                    <span className="bsv-tab-count">{getCategoryCount(cat.id)}</span>
                  </button>
                );
              })}
            </div>

            <div className="bsv-search-wrap">
              <Search size={15} className="bsv-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isAr ? 'ابحث باسم الخدمة أو التقنية...' : 'Search service or tech stack...'
                }
                aria-label={isAr ? 'بحث في الخدمات' : 'Search services'}
                className="bsv-search-input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="bsv-search-clear"
                  aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* ── SERVICES GRID ── */}
          {filteredServices.length > 0 ? (
            <motion.div layout className="bsv-grid">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((svc, idx) => (
                  <motion.div
                    key={svc.id}
                    layout
                    initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.36,
                      delay: Math.min(idx * 0.03, 0.24),
                      ease: EASE_PREMIUM,
                    }}
                    className={svc.featured && activeCategory === 'all' && !query ? 'bsv-card-cell is-featured' : 'bsv-card-cell'}
                  >
                    <SpotlightCard
                      className={`bsv-card bsv-tone--${svc.tone}`}
                      spotlightColor="rgba(0, 210, 255, 0.16)"
                      maxTilt={2.8}
                      onClick={() => setSelectedService(svc)}
                    >
                      {/* Card Visual Header */}
                      <div className="bsv-card-banner">
                        <div className="bsv-card-grid-bg" aria-hidden="true" />
                        <div className="bsv-card-meta-top">
                          <span className="bsv-card-num">{svc.num}</span>
                          <span className="bsv-card-cat">
                            {SERVICE_CATEGORIES.find((c) => c.id === svc.category)?.short[lang]}
                          </span>
                        </div>
                        <ServiceCardVisual id={svc.id} />
                      </div>

                      {/* Card Body */}
                      <div className="bsv-card-body">
                        <h3 className="bsv-card-title">{t(svc.nameKey)}</h3>
                        <p className="bsv-card-desc">
                          {splitServiceSummary(t(svc.toolsKey))}
                        </p>

                        <div className="bsv-tags">
                          {svc.tags.slice(0, 4).map((tag) => (
                            <span key={tag} className="bsv-tag">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="bsv-card-foot">
                          <div className="bsv-maturity">
                            <div className="bsv-maturity-bars" aria-hidden="true">
                              {Array.from({ length: 5 }).map((_, sIdx) => (
                                <span
                                  key={sIdx}
                                  className={`bsv-seg ${sIdx < svc.filledSegments ? 'is-on' : ''}`}
                                />
                              ))}
                            </div>
                            <span className="bsv-maturity-label">{t(svc.pctKey)}</span>
                          </div>

                          <button
                            type="button"
                            className="bsv-card-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedService(svc);
                            }}
                          >
                            <span>{isAr ? 'التفاصيل' : 'Details'}</span>
                            <ArrowIcon size={14} />
                          </button>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="bsv-empty">
              <Search size={28} />
              <h3>{isAr ? 'لم نجد خدمة مطابقة لبحثك' : 'No matching services found'}</h3>
              <p>
                {isAr
                  ? 'جرّب كلمات أخرى مثل AI أو React أو Flutter أو أعد عرض جميع الخدمات.'
                  : 'Try another keyword like AI, React, Flutter, or reset filters to view all 15 services.'}
              </p>
              <button
                type="button"
                className="bhx-btn bhx-btn--glass"
                onClick={() => {
                  setActiveCategory('all');
                  setQuery('');
                }}
              >
                <RotateCcw size={15} />
                <span>{isAr ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── HOW WE ENGAGE (3 GLASS CARDS — ZERO FAKE PRICES/METRICS) ── */}
      <section className="bsv-engage-section">
        <div className="bsv-container">
          <div className="bsv-engage-head">
            <div className="bsv-eyebrow">
              <span className="bsv-eyebrow-dot" />
              <span>{isAr ? 'أنماط التعاون' : 'How We Engage'}</span>
            </div>
            <h2 className="bsv-section-title bsv-title-grad">
              {isAr ? 'مرونة هندسية تناسب مرحلة مشروعك' : 'Flexible Engineering Models Built Around Your Stage'}
            </h2>
          </div>

          <div className="bsv-engage-grid">
            {engagementModels.map((mod, idx) => (
              <motion.div
                key={mod.num}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_PREMIUM }}
              >
                <SpotlightCard
                  className="bsv-engage-card"
                  spotlightColor="rgba(0, 210, 255, 0.14)"
                  maxTilt={3}
                >
                  <div className="bsv-engage-top">
                    <span className="bsv-engage-icon" aria-hidden="true">{mod.icon}</span>
                    <span className="bsv-engage-num">{mod.num}</span>
                  </div>
                  <h3 className="bsv-engage-title">{mod.title}</h3>
                  <p className="bsv-engage-desc">{mod.desc}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BIAS MARKETING CROSS-DIVISION BRIDGE (Preserves #171717 + #FF6B35 identity) ── */}
      <section className="bhs-mkt-section bm-ambient-stage">
        <div className="bm-orb bm-orb--primary" aria-hidden="true" />
        <div className="bm-orb bm-orb--secondary" aria-hidden="true" />
        <div className="bsv-container">
          <SpotlightCard
            className="bhs-mkt-card"
            spotlightColor="rgba(255, 107, 53, 0.16)"
            maxTilt={1.6}
          >
            <div className="bhs-mkt-copy">
              <div className="bhs-mkt-kicker">
                <span className="bm-pulse-dot" />
                <span>BIAS / MARKETING</span>
              </div>
              <h2 className="bhs-mkt-title">
                {isAr
                  ? 'هل تبحث عن نمو تسويقي ومحتوى وإعلانات ممولة لمنتجك التقني؟'
                  : 'Looking for Growth, Content, SEO & Paid Acquisition for Your Product?'}
              </h2>
              <p className="bhs-mkt-desc">
                {isAr
                  ? 'تصفح 12 خدمة تسويقية متخصصة ضمن قسم Bias Marketing — مبنية لتتكامل مع مشاريع الويب والذكاء الاصطناعي.'
                  : 'Explore 12 dedicated digital marketing services inside Bias Marketing — engineered to pair with web builds and AI automation.'}
              </p>
            </div>

            <div className="bhs-mkt-panel">
              <div className="bhs-mkt-tracks">
                {marketingTracks.map((item, idx) => (
                  <div key={idx} className="bhs-mkt-track">
                    <span className="bhs-mkt-track-num">0{idx + 1}.</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="bhs-mkt-actions">
                <motion.button
                  type="button"
                  className="bhs-mkt-btn-primary"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    navigate('/marketing');
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <span>{isAr ? 'دخول قسم Bias Marketing' : 'Explore Bias Marketing'}</span>
                  <ArrowIcon size={16} />
                </motion.button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* ── CINEMATIC FINALE CTA ── */}
      <section className="bhs-cta-section">
        <div className="bhs-cta-atmosphere" aria-hidden="true">
          <div className="bhs-cta-streak bhs-cta-streak--1" />
          <div className="bhs-cta-streak bhs-cta-streak--2" />
          <div className="bhs-cta-grid" />
          <div className="bhs-cta-aura" />
        </div>

        <div className="bsv-container">
          <motion.div
            className="bhs-cta-card"
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          >
            <div className="bhs-eyebrow bhs-eyebrow--center">
              <span className="bhs-eyebrow-dot" />
              <span>{t('contact_eyebrow')}</span>
            </div>
            <h2 className="bhs-cta-title">{t('contact_title')}</h2>
            <p className="bhs-cta-desc">{t('contact_intro')}</p>

            <div className="bhs-cta-actions">
              <MagneticButton>
                <button
                  type="button"
                  className="bhx-btn bhx-btn--primary"
                  onClick={() => {
                    navigate('/start-project');
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <Send size={16} strokeWidth={2.2} className="bhx-btn-icon" />
                  <span>{t('nav_cta')}</span>
                </button>
              </MagneticButton>
              <motion.a
                href="https://wa.me/201134223595"
                target="_blank"
                rel="noreferrer"
                className="bhx-btn bhx-btn--glass"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle size={17} strokeWidth={2} />
                <span>{isAr ? 'تواصل عبر WhatsApp' : 'WhatsApp'}</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── INTERACTIVE SERVICE DETAIL DRAWER ── */}
      <ServiceDetailDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onNavigate={(path) => navigate(path)}
      />
    </Layout>
  );
}
