import { useEffect, useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  MARKETING_CONTACT,
  MARKETING_PILLARS,
  MARKETING_SERVICES,
  getServiceBySlug,
} from '@/data/marketingData';
import { MarketingLayout } from '@/components/marketing/MarketingLayout';
import { MarketingLeadForm } from '@/components/marketing/MarketingLeadForm';
import { MarketingIcon } from '@/components/marketing/MarketingIcon';
import { DisciplineShowcase } from '@/components/marketing/DisciplineShowcase';
import {
  EASE_PREMIUM,
  MagneticButton,
  MaskedRevealText,
  ParallaxFrame,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';

export default function MarketingServiceDetail() {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const [, navigate] = useLocation();
  const [, params] = useRoute('/marketing/:slug');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const service = getServiceBySlug(params?.slug);
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setOpenFaqIdx(0);
  }, [params?.slug]);

  if (!service) {
    return (
      <MarketingLayout
        seoTitle={isAr ? 'الخدمة غير موجودة — بياس ماركتنج' : 'Service Not Found — Bias Marketing'}
      >
        <section className="bm-section-dark bm-ambient-stage" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
          <div className="bm-orb bm-orb--primary" aria-hidden="true" />
          <div className="bm-container" style={{ textAlign: 'center', maxWidth: 560 }}>
            <div style={{ color: '#FF6B35', fontWeight: 800, fontSize: '0.88rem', marginBottom: '0.75rem' }}>
              BIAS MARKETING
            </div>
            <h1 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '1rem' }}>
              {isAr ? 'لم يتم العثور على هذه الخدمة' : 'Marketing Service Not Found'}
            </h1>
            <p style={{ color: '#B5B5B5', marginBottom: '1.75rem' }}>
              {isAr
                ? 'يمكنك العودة إلى صفحة Bias Marketing الرئيسية لاستعراض جميع الخدمات الـ 12.'
                : 'Return to the Bias Marketing hub to explore all 12 digital marketing services.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/marketing')}
              className="bm-btn-primary"
            >
              <BackArrow size={17} />
              <span>{isAr ? 'العودة إلى Bias Marketing' : 'Back to Bias Marketing'}</span>
            </button>
          </div>
        </section>
      </MarketingLayout>
    );
  }

  const serviceIdx = MARKETING_SERVICES.findIndex((s) => s.slug === service.slug);
  const prevService =
    MARKETING_SERVICES[(serviceIdx - 1 + MARKETING_SERVICES.length) % MARKETING_SERVICES.length];
  const nextService =
    MARKETING_SERVICES[(serviceIdx + 1) % MARKETING_SERVICES.length];

  const pillar = MARKETING_PILLARS.find((p) => p.id === service.pillar);
  const relatedServices = MARKETING_SERVICES.filter((s) => s.slug !== service.slug)
    .sort((a, b) => (a.pillar === service.pillar ? -1 : b.pillar === service.pillar ? 1 : 0))
    .slice(0, 3);

  const jumpToForm = () => {
    document
      .getElementById('service-lead-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MarketingLayout
      seoTitle={`${service.title[lang]} — ${isAr ? 'بياس ماركتنج' : 'Bias Marketing'}`}
      seoDescription={service.shortDesc[lang]}
      onBookClick={jumpToForm}
    >
      {/* ═══ DISCIPLINE-ADAPTIVE HERO ═══ */}
      <section className={`bmd-hero bmd-pillar--${service.pillar}`}>
        <div className="bmd-hero-atmosphere" aria-hidden="true">
          <div className="bmd-hero-glow" />
          <div className="bmd-hero-grid" />
        </div>

        <div className="bm-container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Breadcrumb */}
          <nav aria-label={isAr ? 'مسار الصفحة' : 'Breadcrumb'} className="bmd-breadcrumb">
            <button type="button" onClick={() => navigate('/')}>Bias.tech</button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => navigate('/marketing')}>Bias Marketing</button>
            <span aria-hidden="true">/</span>
            <span className="is-current">{service.title[lang]}</span>
          </nav>

          <div className="bmd-hero-split">
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            >
              <div className="bmd-hero-meta">
                <span className="bmd-hero-icon" aria-hidden="true">
                  <MarketingIcon name={service.icon} size={22} />
                </span>
                <span className="bmd-hero-pill">
                  <span dir="ltr">{service.index}</span>
                  <span>·</span>
                  <span>{pillar ? pillar.label[lang] : ''}</span>
                </span>
              </div>

              <h1 className="bmd-hero-title">
                <MaskedRevealText as="div">{service.title[lang]}</MaskedRevealText>
              </h1>

              <p className="bmd-hero-tagline">{service.tagline[lang]}</p>

              <div className="bmd-fit-card">
                <div className="bmd-fit-head">
                  <span className="bm-pulse-dot" />
                  <span>{isAr ? 'لمن هذه الخدمة؟' : 'Ideal Fit'}</span>
                </div>
                <p>{service.idealFor[lang]}</p>
              </div>

              <div className="bmd-hero-actions">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={jumpToForm}
                    className="bmx-cta-btn bmd-hero-btn"
                  >
                    <span>{isAr ? 'اطلب استشارة لهذه الخدمة' : 'Book Consultation for This Service'}</span>
                    <ArrowIcon size={16} />
                  </button>
                </MagneticButton>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={`${MARKETING_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                    isAr
                      ? `مرحباً فريق Bias Marketing، أرغب في الاستفسار عن خدمة: ${service.title.ar}`
                      : `Hello Bias Marketing team, I would like to inquire about: ${service.title.en}`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bmx-ghost-btn bmd-hero-btn"
                >
                  <MessageCircle size={16} style={{ color: '#FF6B35' }} />
                  <span>{isAr ? 'اسأل عبر واتساب' : 'Ask on WhatsApp'}</span>
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_PREMIUM }}
            >
              <ParallaxFrame offset={18}>
                <div className="bmd-hero-media">
                  <img
                    src={`${import.meta.env.BASE_URL}${service.image}`}
                    alt={service.title[lang]}
                    loading="eager"
                    className="bm-showcase-img"
                  />
                  <div className="bmd-media-caption">
                    <span className="bmd-media-brand" dir="ltr">
                      <img
                        src={`${import.meta.env.BASE_URL}brand/wbias-mark-marketing.webp`}
                        alt=""
                        width={22}
                        height={22}
                        decoding="async"
                        className="bmd-media-brand-mark"
                      />
                      <span>BIAS MARKETING</span>
                    </span>
                    <span>{pillar ? pillar.label[lang] : ''}</span>
                  </div>
                </div>
              </ParallaxFrame>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ BESPOKE INTERACTIVE DISCIPLINE EXPERIENCE ═══ */}
      <section className="bmd-showcase-section">
        <div className="bm-container">
          <DisciplineShowcase slug={service.slug} serviceTitle={service.title[lang]} />
          <p className="bmd-disclaimer">
            {isAr
              ? '* عرض تفاعلي يوضح هيكلة العمل والمخرجات النموذجية لهذه الخدمة — تُخصّص التفاصيل الكاملة بعد جلسة التشخيص.'
              : '* Interactive blueprint illustrating how this discipline is structured — exact artifacts are tailored after discovery.'}
          </p>
        </div>
      </section>

      {/* ═══ PROBLEM SOLVED & DELIVERABLES (Warm Editorial Cream Band) ═══ */}
      <section className="bmd-cream-band">
        <div className="bm-container">
          <div className="bmd-two-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            >
              <SpotlightCard
                className="bmd-cream-card"
                spotlightColor="rgba(255, 107, 53, 0.1)"
                maxTilt={2}
              >
                <span className="bmd-kicker-dark">
                  {isAr ? 'المشكلة التي نعالجها' : 'The Bottleneck We Solve'}
                </span>
                <h2>
                  {isAr ? 'لماذا تحتاج الشركات إلى هذه الخدمة الآن؟' : 'Why Teams Invest in This Capability'}
                </h2>
                <p className="bmd-p-strong">{service.problemSolved[lang]}</p>
                <p className="bmd-p-muted">{service.shortDesc[lang]}</p>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_PREMIUM }}
            >
              <SpotlightCard
                className="bmd-cream-card is-accent"
                spotlightColor="rgba(255, 107, 53, 0.1)"
                maxTilt={2}
              >
                <span className="bmd-kicker-dark">
                  {isAr ? 'ما الذي تحصل عليه؟' : "What's Included"}
                </span>
                <h2>{isAr ? 'المخرجات ونطاق التنفيذ' : 'Core Deliverables & Scope'}</h2>
                <ul className="bmd-deliv-list">
                  {service.deliverables[lang].map((item, idx) => (
                    <li key={idx}>
                      <span className="bmd-deliv-check" aria-hidden="true">
                        <Check size={14} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ 4-STAGE EXECUTION WORKFLOW & BUSINESS OUTCOMES ═══ */}
      <section className="bmd-obsidian-band">
        <div className="bm-container">
          <div className="bmd-band-head">
            <span className="bmd-kicker-orange">
              {isAr ? 'منهجية التنفيذ' : 'Execution Workflow'}
            </span>
            <h2>
              {isAr ? 'كيف ننفّذ الخدمة خطوة بخطوة' : 'How We Deliver in 4 Structured Stages'}
            </h2>
          </div>

          <div className="bmd-workflow-grid">
            {service.workflow.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_PREMIUM }}
                className="bmd-step-card"
              >
                <div className="bmd-step-num" dir="ltr">{step.step}</div>
                <h3>{step.title[lang]}</h3>
                <p>{step.description[lang]}</p>
              </motion.div>
            ))}
          </div>

          <div className="bmd-outcomes-box">
            <h3>{isAr ? 'الفوائد العملية المتوقعة لعملك' : 'Practical Business Outcomes'}</h3>
            <div className="bmd-outcomes-grid">
              {service.benefits[lang].map((benefit, idx) => (
                <div key={idx} className="bmd-outcome-item">
                  <Check size={16} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FAQ & PRESELECTED CONSULTATION FORM ═══ */}
      <section className="bmd-form-band">
        <div className="bm-container">
          <div className="bmd-form-split">
            <div>
              <span className="bmd-kicker-orange">
                {isAr ? 'أسئلة خاصة بالخدمة' : 'Service FAQ'}
              </span>
              <h2 className="bmd-faq-title">
                {isAr ? 'توضيحات مهمة قبل البدء' : 'Common Questions About This Track'}
              </h2>

              <div className="bmd-faq-list">
                {service.faq.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={idx} className={`bmd-faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="bmd-faq-btn"
                      >
                        <span>{item.question[lang]}</span>
                        <ChevronDown size={18} className={isOpen ? 'is-open' : ''} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="bmd-faq-ans">{item.answer[lang]}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => navigate('/marketing')}
                className="bmx-ghost-btn"
              >
                <BackArrow size={16} />
                <span>{isAr ? 'العودة إلى جميع الخدمات (12)' : 'Back to All 12 Services'}</span>
              </button>
            </div>

            <MarketingLeadForm
              formId="service-lead-form"
              defaultServiceSlug={service.slug}
              campaignTrackId={service.pillar}
            />
          </div>
        </div>
      </section>

      {/* ═══ PREV / NEXT SERVICE RAIL + RELATED ═══ */}
      <section className="bmd-cream-band bmd-cream-band--tight">
        <div className="bm-container">
          <div className="bmd-pager">
            <button
              type="button"
              onClick={() => navigate(`/marketing/${prevService.slug}`)}
              className="bmd-pager-btn"
            >
              <BackArrow size={16} />
              <span>
                <small>{isAr ? 'الخدمة السابقة' : 'Previous Service'}</small>
                <strong>{prevService.title[lang]}</strong>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate(`/marketing/${nextService.slug}`)}
              className="bmd-pager-btn is-end"
            >
              <span>
                <small>{isAr ? 'الخدمة التالية' : 'Next Service'}</small>
                <strong>{nextService.title[lang]}</strong>
              </span>
              <ArrowIcon size={16} />
            </button>
          </div>

          <h2 className="bmd-related-heading">
            {isAr ? 'خدمات مكملة داخل Bias Marketing' : 'Complementary Services Within Bias Marketing'}
          </h2>
          <div className="bmd-related-grid">
            {relatedServices.map((rel) => (
              <div key={rel.id} className="bmd-related-card">
                <div>
                  <span className="bmd-rel-idx" dir="ltr">{rel.index}.</span>
                  <h3>{rel.title[lang]}</h3>
                  <p>{rel.shortDesc[lang]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/marketing/${rel.slug}`)}
                  className="bmd-rel-btn"
                >
                  <span>{isAr ? 'عرض الخدمة' : 'View Service'}</span>
                  <ArrowIcon size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
