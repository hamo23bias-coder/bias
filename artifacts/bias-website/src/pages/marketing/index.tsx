import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Zap,
  TrendingUp,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  CAMPAIGN_TRACKS,
  MARKETING_CONTACT,
  MARKETING_HUB_FAQ,
  MARKETING_PILLARS,
  MARKETING_SERVICES,
  MarketingPillarId,
  resolveCampaignTrack,
} from '@/data/marketingData';
import { MarketingLayout } from '@/components/marketing/MarketingLayout';
import { MarketingLeadForm } from '@/components/marketing/MarketingLeadForm';
import { CreativeShowcase } from '@/components/marketing/CreativeShowcase';
import { MarketingIcon } from '@/components/marketing/MarketingIcon';
import { ServiceRecommenderQuiz } from '@/components/marketing/ServiceRecommenderQuiz';
import { MarketingBentoGrid } from '@/components/marketing/MarketingBentoGrid';
import { StickyScrollProcess } from '@/components/marketing/StickyScrollProcess';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  KineticTicker,
  MagneticButton,
  MaskedRevealText,
  ParallaxFrame,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';

export default function MarketingHub() {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const [, navigate] = useLocation();

  const [activeTrackId, setActiveTrackId] = useState<string>(() => {
    if (typeof window === 'undefined') return 'growth';
    return resolveCampaignTrack(window.location.hash, window.location.search).id;
  });

  const activeTrack =
    CAMPAIGN_TRACKS.find((tr) => tr.id === activeTrackId) || CAMPAIGN_TRACKS[0];

  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>(
    activeTrack.defaultServiceSlug,
  );
  const [pillarFilter, setPillarFilter] = useState<'all' | MarketingPillarId>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    const syncFromUrl = () => {
      const resolved = resolveCampaignTrack(window.location.hash, window.location.search);
      setActiveTrackId(resolved.id);
      setSelectedServiceSlug(resolved.defaultServiceSlug);

      if (window.location.hash) {
        const targetId = window.location.hash.replace(/^#/, '');
        const el = document.getElementById(targetId);
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        }
      }
    };

    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    return () => window.removeEventListener('hashchange', syncFromUrl);
  }, []);

  const handleSelectTrack = (trackId: string) => {
    const track = CAMPAIGN_TRACKS.find((tr) => tr.id === trackId);
    if (!track) return;
    setActiveTrackId(track.id);
    setSelectedServiceSlug(track.defaultServiceSlug);
  };

  const jumpToFormWithService = (slug: string) => {
    setSelectedServiceSlug(slug);
    const formEl = document.getElementById('marketing-form');
    formEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openServiceDetail = (slug: string) => {
    navigate(`/marketing/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredServices =
    pillarFilter === 'all'
      ? MARKETING_SERVICES
      : MARKETING_SERVICES.filter((srv) => srv.pillar === pillarFilter);

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const tickerItems = isAr
    ? [
        'استراتيجية التسويق',
        'إدارة السوشيال ميديا',
        'الإعلانات الممولة',
        'تحسين محركات البحث SEO',
        'صناعة المحتوى',
        'الهوية البصرية والتصميم',
        'إنتاج الفيديو والمونتاج',
        'البودكاست والإنتاج الإعلامي',
        'تسويق المؤثرين وUGC',
        'إدارة الحملات الرقمية',
        'التحليلات والتقارير',
        'أتمتة التسويق بالذكاء الاصطناعي',
      ]
    : [
        'Marketing Strategy',
        'Social Media Growth',
        'Paid Acquisition',
        'SEO & Organic',
        'Content Creation',
        'Brand Identity',
        'Video Production',
        'Media & Podcasts',
        'Influencer & UGC',
        'Digital Campaigns',
        'Analytics & Attribution',
        'AI Growth Automation',
      ];

  return (
    <MarketingLayout
      onBookClick={() => jumpToFormWithService(selectedServiceSlug)}
      seoTitle={
        isAr
          ? 'بياس ماركتنج — خدمات التسويق الرقمي المتكاملة من WBias'
          : 'Bias Marketing — Digital Marketing & AI Growth Division of WBias'
      }
      seoDescription={
        isAr
          ? '12 خدمة تسويق رقمي متكاملة من WBias: استراتيجية التسويق، السوشيال ميديا، الإعلانات الممولة، SEO، المحتوى، الهوية، الفيديو، البودكاست، المؤثرين، التحليلات، وأتمتة AI.'
          : 'Explore 12 specialized digital marketing services by Bias Marketing: Strategy, Social Media, Paid Ads, SEO, Content, Branding, Video, Podcasts, UGC, Campaigns, Analytics & AI Automation.'
      }
    >
      {/* ═══ 1. HERO SECTION (#171717 Charcoal + Ambient Glows + Grain) ═══ */}
      <section
        className="bm-section-dark bm-ambient-stage"
        style={{ paddingTop: '3.25rem', paddingBottom: '4.5rem' }}
      >
        <div className="bm-orb bm-orb--primary" aria-hidden="true" />
        <div className="bm-orb bm-orb--secondary" aria-hidden="true" />

        <div className="bm-container">
          {/* Interactive Track Selector Bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            role="group"
            aria-label={isAr ? 'اختر مسار الحملة' : 'Select campaign track'}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.55rem',
              marginBottom: '2.2rem',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#B5B5B5',
                marginInlineEnd: '0.4rem',
              }}
            >
              <span className="bm-pulse-dot" />
              <span>{isAr ? 'المسار:' : 'Track:'}</span>
            </span>
            {CAMPAIGN_TRACKS.map((track) => {
              const active = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(track.id)}
                  aria-pressed={active}
                  className="bm-track-pill"
                  style={{
                    minHeight: 38,
                    padding: '0.42rem 0.95rem',
                    borderRadius: 9,
                    border: active ? '1px solid #FF6B35' : '1px solid rgba(245,245,245,0.14)',
                    backgroundColor: 'transparent',
                    color: active ? '#171717' : '#F5F5F5',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                  }}
                >
                  {active ? (
                    <motion.span
                      layoutId="hero-track-pill"
                      className="bm-track-pill-bg"
                      style={{ backgroundColor: '#FF6B35' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span
                      className="bm-track-pill-bg"
                      style={{ backgroundColor: '#292929' }}
                      aria-hidden="true"
                    />
                  )}
                  {track.chipLabel[lang]}
                </button>
              );
            })}
          </motion.div>

          <div className="bm-split-hero">
            {/* Left Copy with Cinematic Masked Headline Reveal */}
            <div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeTrack.id}-${lang}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                >
                  <p
                    style={{
                      color: '#FF6B35',
                      fontSize: '0.84rem',
                      fontWeight: 800,
                      letterSpacing: '0.07em',
                      marginBottom: '0.9rem',
                    }}
                  >
                    {activeTrack.eyebrow[lang]}
                  </p>

                  <h1 className="bm-h1" style={{ color: '#F5F5F5', marginBottom: '1.25rem' }}>
                    <MaskedRevealText as="div" delay={0.04}>
                      {activeTrack.headline[lang]}
                    </MaskedRevealText>
                  </h1>

                  <p
                    style={{
                      fontSize: '1.05rem',
                      lineHeight: 1.82,
                      color: '#D4D4D4',
                      maxWidth: 590,
                      marginBottom: '2rem',
                    }}
                  >
                    {activeTrack.subheadline[lang]}
                  </p>
                </motion.div>
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE_PREMIUM }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '2.5rem' }}
              >
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => jumpToFormWithService(activeTrack.defaultServiceSlug)}
                    className="bm-btn-primary"
                    style={{ minHeight: 48, paddingInline: '1.65rem', fontSize: '0.95rem' }}
                  >
                    <span>{isAr ? 'احجز استشارة مجانية' : 'Book Free Consultation'}</span>
                    <ArrowIcon size={18} />
                  </button>
                </MagneticButton>
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    document
                      .getElementById('services-catalog')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="bm-btn-secondary-dark"
                  style={{ minHeight: 48, paddingInline: '1.4rem', fontSize: '0.95rem' }}
                >
                  {isAr ? 'استعرض الـ 12 خدمة' : 'Explore All 12 Services'}
                </motion.button>
              </motion.div>

              {/* Honest Structural Scope Metrics */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '1rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid rgba(245, 245, 245, 0.12)',
                }}
              >
                <div>
                  <div className="bm-num" style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', fontWeight: 800, color: '#FF6B35', lineHeight: 1.1 }}>
                    <AnimatedCounter value={12} duration={1.1} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#B5B5B5', marginTop: '0.3rem' }}>
                    {isAr ? 'خدمة تسويقية متخصصة' : 'Specialized Services'}
                  </div>
                </div>
                <div>
                  <div className="bm-num" style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', fontWeight: 800, color: '#FF6B35', lineHeight: 1.1 }}>
                    <AnimatedCounter value={4} duration={0.95} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#B5B5B5', marginTop: '0.3rem' }}>
                    {isAr ? 'ركائز نمو مترابطة' : 'Growth Pillars'}
                  </div>
                </div>
                <div>
                  <div className="bm-num" style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', fontWeight: 800, color: '#FF6B35', lineHeight: 1.1 }}>
                    <AnimatedCounter value={7} duration={1.2} />
                    <span style={{ fontSize: '0.85em', marginInlineStart: '0.2rem' }}>
                      {isAr ? 'أيام' : 'd'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#B5B5B5', marginTop: '0.3rem' }}>
                    {isAr ? 'تجهيز وإطلاق منظم' : 'Structured Onboarding'}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Parallax Studio Visual Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE_PREMIUM }}
              style={{ position: 'relative' }}
            >
              <ParallaxFrame offset={20}>
                <div
                  className="bm-showcase-img-wrap"
                  style={{
                    borderRadius: 22,
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 107, 53, 0.28)',
                    backgroundColor: '#292929',
                    boxShadow: '0 32px 72px rgba(0,0,0,0.52), 0 0 0 1px rgba(245,245,245,0.04)',
                    position: 'relative',
                  }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}marketing/hero-studio.webp`}
                    alt={isAr ? 'استوديو العمل الإبداعي والتسويقي في Bias Marketing' : 'Bias Marketing creative strategy workspace'}
                    width={1376}
                    height={768}
                    loading="eager"
                    fetchPriority="high"
                    className="bm-showcase-img"
                    style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      padding: '1.15rem 1.4rem',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      borderTop: '1px solid rgba(245, 245, 245, 0.1)',
                      backgroundColor: '#242424',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.68rem' }}>
                      <img
                        src={`${import.meta.env.BASE_URL}brand/wbias-mark-marketing.webp`}
                        alt=""
                        width={30}
                        height={30}
                        decoding="async"
                        style={{ width: 30, height: 30, objectFit: 'contain', display: 'block', flexShrink: 0 }}
                      />
                      <div>
                        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FF6B35' }}>
                          BIAS / MARKETING
                        </div>
                        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#F5F5F5' }}>
                          {isAr ? 'قسم التسويق الرقمي المدعوم بهندسة Bias.tech' : 'Marketing Division Backed by Bias.tech Engineering'}
                        </div>
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => navigate('/')}
                      style={{
                        background: 'transparent',
                        border: '1px solid rgba(245,245,245,0.2)',
                        color: '#F5F5F5',
                        borderRadius: 8,
                        padding: '0.45rem 0.85rem',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      {isAr ? 'Bias.tech الرئيسية' : 'Bias.tech Main'}
                    </motion.button>
                  </div>
                </div>

                {/* Floating kinetic studio micro-badges */}
                <motion.div
                  className="hidden md:flex"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    top: 16,
                    insetInlineStart: -16,
                    background: 'rgba(23,23,23,0.9)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,107,53,0.45)',
                    borderRadius: 12,
                    padding: '0.6rem 0.9rem',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
                    pointerEvents: 'none',
                  }}
                >
                  <Zap size={16} style={{ color: '#FF6B35' }} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#F5F5F5' }}>
                    {isAr ? 'استراتيجية + AI + تنفيذ' : 'Strategy + AI + Execution'}
                  </span>
                </motion.div>

                <motion.div
                  className="hidden md:flex"
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5.1, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    bottom: 84,
                    insetInlineEnd: -14,
                    background: 'rgba(23,23,23,0.9)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(245,245,245,0.16)',
                    borderRadius: 12,
                    padding: '0.6rem 0.9rem',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
                    pointerEvents: 'none',
                  }}
                >
                  <TrendingUp size={16} style={{ color: '#FF6B35' }} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#F5F5F5' }}>
                    {isAr ? 'استجابة خلال 24–48 ساعة' : '24–48h Response SLA'}
                  </span>
                </motion.div>
              </ParallaxFrame>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ KINETIC CAPABILITIES TICKER RIBBON ═══ */}
      <KineticTicker items={tickerItems} variant="marketing" speedSeconds={32} />

      {/* ═══ 2. COMPLETE 12-SERVICE CATALOG WITH BESPOKE VISUAL COVERS (#F5F5F5 Light Band) ═══ */}
      <section id="services-catalog" className="bm-section-light">
        <div className="bm-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.25rem',
            }}
          >
            <div style={{ maxWidth: 660 }}>
              <span className="bm-eyebrow-tag bm-eyebrow-tag--light">
                {isAr ? 'دليل الخدمات المتكامل' : 'Full Service Architecture'}
              </span>
              <h2 className="bm-h2" style={{ color: '#171717' }}>
                {isAr
                  ? '12 خدمة تسويقية تغطي دورة النمو بالكامل'
                  : '12 Specialized Services Covering the Complete Growth Stack'}
              </h2>
            </div>

            <p style={{ maxWidth: 420, fontSize: '0.92rem', color: '#4D4D4D', lineHeight: 1.7 }}>
              {isAr
                ? 'تصفح الخدمات حسب الركيزة، أو استخدم الموجّه الذكي بالأسفل لاختيار الأنسب لمشروعك خلال 30 ثانية.'
                : 'Filter by pillar, open any service for full deliverables, or jump to our 30-second Service Finder below.'}
            </p>
          </motion.div>

          {/* Animated Pillar Filter Tabs */}
          <div
            role="tablist"
            aria-label={isAr ? 'تصفية الخدمات حسب الركيزة' : 'Filter services by pillar'}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '2.25rem' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={pillarFilter === 'all'}
              onClick={() => setPillarFilter('all')}
              className="bm-track-pill"
              style={{
                minHeight: 42,
                padding: '0.5rem 1.05rem',
                borderRadius: 10,
                border: pillarFilter === 'all' ? '1px solid #171717' : '1px solid rgba(23,23,23,0.18)',
                backgroundColor: 'transparent',
                color: pillarFilter === 'all' ? '#F5F5F5' : '#171717',
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'color 0.2s ease',
              }}
            >
              {pillarFilter === 'all' ? (
                <motion.span
                  layoutId="catalog-filter-pill"
                  className="bm-track-pill-bg"
                  style={{ backgroundColor: '#171717' }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              ) : (
                <span className="bm-track-pill-bg" style={{ backgroundColor: '#FFFFFF' }} aria-hidden="true" />
              )}
              {isAr ? 'جميع الخدمات (12)' : 'All Services (12)'}
            </button>
            {MARKETING_PILLARS.map((pillar) => {
              const active = pillarFilter === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPillarFilter(pillar.id)}
                  className="bm-track-pill"
                  style={{
                    minHeight: 42,
                    padding: '0.5rem 1.05rem',
                    borderRadius: 10,
                    border: active ? '1px solid #171717' : '1px solid rgba(23,23,23,0.18)',
                    backgroundColor: 'transparent',
                    color: active ? '#F5F5F5' : '#171717',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {active ? (
                    <motion.span
                      layoutId="catalog-filter-pill"
                      className="bm-track-pill-bg"
                      style={{ backgroundColor: '#171717' }}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  ) : (
                    <span className="bm-track-pill-bg" style={{ backgroundColor: '#FFFFFF' }} aria-hidden="true" />
                  )}
                  <span className="bm-num" style={{ color: active ? '#FF6B35' : '#B83D12', marginInlineEnd: '0.35rem' }}>
                    {pillar.index}.
                  </span>
                  {pillar.label[lang]}
                </button>
              );
            })}
          </div>

          {/* 12 Service Cards Grid with Bespoke Visual Covers */}
          <motion.div layout className="bm-services-grid">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((srv, idx) => {
                const pillar = MARKETING_PILLARS.find((p) => p.id === srv.pillar);
                return (
                  <motion.div
                    layout
                    key={srv.id}
                    initial={{ opacity: 0, scale: 0.96, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.035, 0.24), ease: EASE_PREMIUM }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <SpotlightCard
                      className="bm-card-light bm-service-card-hover"
                      spotlightColor="rgba(255, 107, 53, 0.11)"
                      maxTilt={3}
                      style={{
                        height: '100%',
                        padding: '1.65rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '1.15rem',
                      }}
                    >
                      <div>
                        {/* Bespoke editorial thumbnail cover */}
                        <div className="bm-service-thumb">
                          <img
                            src={`${import.meta.env.BASE_URL}${srv.image}`}
                            alt={srv.title[lang]}
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="bm-service-thumb-overlay" />
                          <span className="bm-service-thumb-badge bm-num">
                            {srv.index}. {pillar ? pillar.label[lang] : ''}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.55rem' }}>
                          <h3 style={{ fontSize: '1.16rem', fontWeight: 800, color: '#171717', lineHeight: 1.3 }}>
                            {srv.title[lang]}
                          </h3>
                          <div
                            style={{
                              width: 38,
                              height: 38,
                              borderRadius: 10,
                              backgroundColor: '#171717',
                              color: '#FF6B35',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <MarketingIcon name={srv.icon} size={18} />
                          </div>
                        </div>

                        <p style={{ fontSize: '0.9rem', color: '#4D4D4D', lineHeight: 1.7, marginBottom: '0.95rem' }}>
                          {srv.shortDesc[lang]}
                        </p>

                        <ul
                          style={{
                            listStyle: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.45rem',
                            paddingTop: '0.85rem',
                            borderTop: '1px solid rgba(23,23,23,0.08)',
                          }}
                        >
                          {srv.deliverables[lang].slice(0, 2).map((item, dIdx) => (
                            <li key={dIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', color: '#292929', fontWeight: 600 }}>
                              <Check size={15} style={{ color: '#B83D12', flexShrink: 0, marginTop: 3 }} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', paddingTop: '0.35rem' }}>
                        <button
                          type="button"
                          onClick={() => openServiceDetail(srv.slug)}
                          className="bm-btn-primary"
                          style={{ flex: 1, fontSize: '0.84rem', paddingInline: '0.9rem' }}
                        >
                          <span>{isAr ? 'تفاصيل الخدمة' : 'Service Details'}</span>
                          <ArrowIcon size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => jumpToFormWithService(srv.slug)}
                          className="bm-btn-secondary-light"
                          style={{ fontSize: '0.84rem', paddingInline: '0.95rem' }}
                        >
                          {isAr ? 'اطلبها' : 'Select'}
                        </button>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ═══ 3. SMART 3-QUESTION SERVICE RECOMMENDER (#292929 Dark Grey Band) ═══ */}
      <section id="service-finder" className="bm-section-grey">
        <div className="bm-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            style={{ maxWidth: 680, marginBottom: '2rem' }}
          >
            <span className="bm-eyebrow-tag bm-eyebrow-tag--dark">
              <span className="bm-pulse-dot" />
              <span>{isAr ? 'محتار من أين تبدأ؟' : 'Not Sure Where to Start?'}</span>
            </span>
            <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '0.6rem' }}>
              {isAr
                ? 'أجب على 3 أسئلة سريعة لنرشّح لك المسار الأنسب'
                : 'Answer 3 Quick Questions to Match Your Ideal Track'}
            </h2>
            <p style={{ fontSize: '0.96rem', color: '#C8C8C8', lineHeight: 1.75 }}>
              {isAr
                ? 'توصية فورية تربط هدفك الحالي والمرحلة بالخدمة الأنسب مع إمكانية تعبئة نموذج الاستشارة تلقائياً بنقرة واحدة.'
                : 'Instant tailored recommendation mapped straight to our 12 services, with one-click consultation pre-fill.'}
            </p>
          </motion.div>

          <ServiceRecommenderQuiz
            onSelectService={(slug) => jumpToFormWithService(slug)}
            onViewService={(slug) => openServiceDetail(slug)}
          />
        </div>
      </section>

      {/* ═══ 4. INTERACTIVE CREATIVE STUDIO SHOWCASE (#171717 Charcoal) ═══ */}
      <CreativeShowcase
        onSelectTrack={(slug) => jumpToFormWithService(slug)}
        onOpenDetail={(slug) => openServiceDetail(slug)}
      />

      {/* ═══ 5. LIVE INTERACTIVE BENTO GRID ("Why Bias Marketing") (#292929 Dark Grey) ═══ */}
      <section className="bm-section-grey">
        <div className="bm-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            style={{ maxWidth: 720, marginBottom: '2.5rem' }}
          >
            <span className="bm-eyebrow-tag bm-eyebrow-tag--dark">
              {isAr ? 'الميزة التنافسية في Bias Marketing' : 'Why Bias Marketing'}
            </span>
            <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '0.75rem' }}>
              {isAr
                ? 'وكالة تسويق ولدت من قلب شركة برمجة وذكاء اصطناعي'
                : 'A Marketing Division Built Inside a Software & AI Engineering Firm'}
            </h2>
            <p style={{ fontSize: '0.98rem', color: '#D4D4D4', lineHeight: 1.8 }}>
              {isAr
                ? 'يعمل فريق التسويق جنباً إلى جنب مع مهندسي الويب، محللي البيانات، ومطوري وكلاء AI — لتتحول كل حملة إلى منظومة نمو متكاملة.'
                : 'Our strategists sit beside web engineers, data analysts, and AI builders—turning every campaign into a connected growth system.'}
            </p>
          </motion.div>

          <MarketingBentoGrid
            onExploreAiMarketing={() => openServiceDetail('ai-marketing-automation')}
            onVisitAiStudio={() => navigate('/ai-studio')}
          />
        </div>
      </section>

      {/* ═══ 6. STICKY SCROLL-TELLING 4-PHASE ONBOARDING (#F5F5F5 Light Band) ═══ */}
      <section id="process" className="bm-section-light">
        <div className="bm-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            style={{ maxWidth: 680, marginBottom: '2.75rem' }}
          >
            <span className="bm-eyebrow-tag bm-eyebrow-tag--light">
              {isAr ? 'كيف نبدأ العمل خلال 7 أيام' : '7-Day Structured Onboarding'}
            </span>
            <h2 className="bm-h2" style={{ color: '#171717', marginBottom: '0.75rem' }}>
              {isAr
                ? 'من جلسة التشخيص إلى الإطلاق المنظم في 4 مراحل واضحة'
                : 'From Diagnostic Audit to Live Execution in 4 Structured Phases'}
            </h2>
          </motion.div>

          <StickyScrollProcess />
        </div>
      </section>

      {/* ═══ 7. CONSULTATION FORM (#292929 Dark Grey — Placed After Discovery) ═══ */}
      <section className="bm-section-grey">
        <div className="bm-container">
          <div className="bm-split-form">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE_PREMIUM }}
            >
              <span className="bm-eyebrow-tag bm-eyebrow-tag--dark">
                <span className="bm-pulse-dot" />
                <span>{isAr ? 'الخطوة الأخيرة للانطلاق' : 'Ready to Launch'}</span>
              </span>
              <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '1rem' }}>
                {isAr
                  ? 'احجز استشارتك التسويقية المجانية واحصل على خطة عملية واضحة'
                  : 'Book Your Free Marketing Consultation & Tailored Action Plan'}
              </h2>
              <p style={{ fontSize: '0.98rem', color: '#D4D4D4', lineHeight: 1.85, marginBottom: '1.75rem' }}>
                {isAr
                  ? 'أخبرنا عن نشاطك والخدمة الأقرب لاحتياجك، وسيعود إليك فريق Bias Marketing خلال 24–48 ساعة عمل بتوصيات مخصصة دون أي التزام.'
                  : 'Share your business goal and preferred track. Our team responds within 24–48 business hours with structured next steps—no obligation.'}
              </p>

              {/* 4 Pillar Quick Index */}
              <div style={{ display: 'grid', gap: '0.8rem', marginBottom: '2rem' }}>
                {MARKETING_PILLARS.map((pillar) => (
                  <SpotlightCard
                    key={pillar.id}
                    className="bm-card-charcoal"
                    spotlightColor="rgba(255, 107, 53, 0.12)"
                    enableTilt={false}
                    style={{
                      padding: '0.95rem 1.15rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.85rem',
                    }}
                  >
                    <span className="bm-num" style={{ color: '#FF6B35', fontWeight: 800, fontSize: '0.9rem', flexShrink: 0, marginTop: 2 }}>
                      {pillar.index}.
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, color: '#F5F5F5', fontSize: '0.94rem' }}>
                        {pillar.label[lang]}
                      </div>
                      <div style={{ fontSize: '0.83rem', color: '#B5B5B5', marginTop: '0.18rem' }}>
                        {pillar.summary[lang]}
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={MARKETING_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bm-btn-secondary-dark"
                >
                  <MessageCircle size={17} style={{ color: '#FF6B35' }} />
                  <span dir="ltr">{MARKETING_CONTACT.whatsappDisplay}</span>
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={`mailto:${MARKETING_CONTACT.email}`}
                  className="bm-btn-secondary-dark"
                >
                  <Mail size={17} style={{ color: '#FF6B35' }} />
                  <span dir="ltr">{MARKETING_CONTACT.email}</span>
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_PREMIUM }}
            >
              <MarketingLeadForm
                defaultServiceSlug={selectedServiceSlug}
                campaignTrackId={activeTrack.id}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ 8. FAQ ACCORDION & CLOSING CTA (#171717 Charcoal + Grain) ═══ */}
      <section id="faq" className="bm-section-dark bm-ambient-stage">
        <div className="bm-orb bm-orb--primary" aria-hidden="true" />
        <div className="bm-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            >
              <span className="bm-eyebrow-tag bm-eyebrow-tag--dark">
                {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
              </span>
              <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '1rem' }}>
                {isAr ? 'إجابات مباشرة قبل حجز استشارتك' : 'Clear Answers Before You Book Your Strategy Call'}
              </h2>
              <p style={{ fontSize: '0.94rem', color: '#C8C8C8', lineHeight: 1.8, marginBottom: '1.75rem' }}>
                {isAr
                  ? 'إذا كان لديك سؤال خاص بطبيعة نشاطك أو الميزانية، تواصل معنا عبر النموذج أو واتساب مباشرة.'
                  : 'Have a specific question about your industry, timeline, or budget? Message us directly or request a diagnostic call.'}
              </p>

              <SpotlightCard
                className="bm-card-dark"
                spotlightColor="rgba(255, 107, 53, 0.16)"
                maxTilt={2.5}
                style={{ padding: '1.6rem', borderColor: 'rgba(255, 107, 53, 0.35)' }}
              >
                <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#F5F5F5', marginBottom: '0.5rem' }}>
                  {isAr ? 'جاهز لمراجعة حضورك التسويقي؟' : 'Ready to Audit Your Marketing Pipeline?'}
                </div>
                <p style={{ fontSize: '0.88rem', color: '#B5B5B5', marginBottom: '1.1rem' }}>
                  {isAr ? 'احجز استشارة مجانية أو راسلنا مباشرة عبر واتساب.' : 'Request a tailored consultation or chat directly on WhatsApp.'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={() => jumpToFormWithService(selectedServiceSlug)}
                      className="bm-btn-primary"
                    >
                      {isAr ? 'تعبئة طلب الاستشارة' : 'Open Consultation Form'}
                    </button>
                  </MagneticButton>
                  <a
                    href={MARKETING_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bm-btn-secondary-dark"
                  >
                    <MessageCircle size={17} style={{ color: '#FF6B35' }} />
                    <span>{isAr ? 'واتساب مباشر' : 'WhatsApp'}</span>
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {MARKETING_HUB_FAQ.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_PREMIUM }}
                    className="bm-card-dark"
                    style={{
                      borderColor: isOpen ? 'rgba(255, 107, 53, 0.55)' : 'rgba(245, 245, 245, 0.12)',
                      overflow: 'hidden',
                      transition: 'border-color 0.25s ease',
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '1.15rem 1.3rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        background: 'transparent',
                        border: 'none',
                        color: '#F5F5F5',
                        fontWeight: 700,
                        fontSize: '0.96rem',
                        textAlign: isRTL ? 'right' : 'left',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      <span>{item.question[lang]}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          color: '#FF6B35',
                          flexShrink: 0,
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                        }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div style={{ padding: '0 1.3rem 1.2rem', fontSize: '0.9rem', color: '#C8C8C8', lineHeight: 1.8 }}>
                            {item.answer[lang]}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
