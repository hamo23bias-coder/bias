import { useEffect, useState } from 'react';
import { useLocation, useRoute } from 'wouter';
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
        <section className="bm-section-dark" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
          <div className="bm-container" style={{ textAlign: 'center', maxWidth: 560 }}>
            <div style={{ color: '#FF6B35', fontWeight: 800, fontSize: '0.88rem', marginBottom: '0.75rem' }}>
              BIAS / MARKETING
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
      {/* ═══ HERO (#171717 Charcoal) ═══ */}
      <section
        className="bm-section-dark"
        style={{
          paddingTop: '2.75rem',
          paddingBottom: '4rem',
          borderBottom: '1px solid rgba(245, 245, 245, 0.1)',
        }}
      >
        <div className="bm-container">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label={isAr ? 'مسار الصفحة' : 'Breadcrumb'}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.82rem',
              color: '#B5B5B5',
              marginBottom: '1.75rem',
            }}
          >
            <button
              type="button"
              onClick={() => navigate('/')}
              style={{ background: 'transparent', border: 'none', color: '#B5B5B5', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              Bias.tech
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => navigate('/marketing')}
              style={{ background: 'transparent', border: 'none', color: '#B5B5B5', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              Bias Marketing
            </button>
            <span aria-hidden="true">/</span>
            <span style={{ color: '#FF6B35', fontWeight: 700 }}>{service.title[lang]}</span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2.75rem',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem' }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    backgroundColor: '#292929',
                    border: '1px solid rgba(255, 107, 53, 0.35)',
                    color: '#FF6B35',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MarketingIcon name={service.icon} size={22} />
                </div>
                <span className="bm-num" style={{ color: '#FF6B35', fontWeight: 800, fontSize: '0.86rem' }}>
                  {service.index}. {pillar ? pillar.label[lang] : ''}
                </span>
              </div>

              <h1 className="bm-h1" style={{ color: '#F5F5F5', marginBottom: '1rem' }}>
                {service.title[lang]}
              </h1>

              <p style={{ fontSize: '1.08rem', color: '#E2E2E2', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                {service.tagline[lang]}
              </p>

              <div
                className="bm-card-dark"
                style={{
                  padding: '1rem 1.25rem',
                  marginBottom: '1.85rem',
                }}
              >
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#FF6B35', marginBottom: '0.25rem' }}>
                  {isAr ? 'لمن هذه الخدمة؟' : 'Ideal Fit'}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#D4D4D4' }}>
                  {service.idealFor[lang]}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                <button
                  type="button"
                  onClick={jumpToForm}
                  className="bm-btn-primary"
                  style={{ minHeight: 48, paddingInline: '1.5rem' }}
                >
                  <span>{isAr ? 'اطلب استشارة لهذه الخدمة' : 'Book Consultation for This Service'}</span>
                  <ArrowIcon size={17} />
                </button>
                <a
                  href={`${MARKETING_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                    isAr
                      ? `مرحباً فريق Bias Marketing، أرغب في الاستفسار عن خدمة: ${service.title.ar}`
                      : `Hello Bias Marketing team, I would like to inquire about: ${service.title.en}`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bm-btn-secondary-dark"
                  style={{ minHeight: 48 }}
                >
                  <MessageCircle size={17} style={{ color: '#FF6B35' }} />
                  <span>{isAr ? 'اسأل عبر واتساب' : 'Ask on WhatsApp'}</span>
                </a>
              </div>
            </div>

            <div>
              <div
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  border: '1px solid rgba(245, 245, 245, 0.14)',
                  backgroundColor: '#292929',
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${service.image}`}
                  alt={service.title[lang]}
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PROBLEM SOLVED & DELIVERABLES (#F5F5F5 Light Band) ═══ */}
      <section className="bm-section-light">
        <div className="bm-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '2.25rem',
              alignItems: 'start',
            }}
          >
            <div className="bm-card-light" style={{ padding: '2rem' }}>
              <span style={{ display: 'block', color: '#B83D12', fontWeight: 800, fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                {isAr ? 'المشكلة التي نعالجها' : 'The Bottleneck We Solve'}
              </span>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#171717', marginBottom: '0.85rem', lineHeight: 1.3 }}>
                {isAr ? 'لماذا تحتاج الشركات إلى هذه الخدمة الآن؟' : 'Why Teams Invest in This Capability'}
              </h2>
              <p style={{ fontSize: '0.96rem', color: '#333333', lineHeight: 1.85, marginBottom: '1.25rem' }}>
                {service.problemSolved[lang]}
              </p>
              <p style={{ fontSize: '0.92rem', color: '#4D4D4D', lineHeight: 1.8 }}>
                {service.shortDesc[lang]}
              </p>
            </div>

            <div className="bm-card-light" style={{ padding: '2rem', borderTop: '3px solid #FF6B35' }}>
              <span style={{ display: 'block', color: '#B83D12', fontWeight: 800, fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                {isAr ? 'ما الذي تحصل عليه؟' : "What's Included"}
              </span>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#171717', marginBottom: '1.1rem', lineHeight: 1.3 }}>
                {isAr ? 'المخرجات ونطاق التنفيذ' : 'Core Deliverables & Scope'}
              </h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {service.deliverables[lang].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.94rem', color: '#171717', fontWeight: 600 }}>
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        backgroundColor: '#171717',
                        color: '#FF6B35',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      <Check size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WORKFLOW & EXPECTED OUTCOMES (#292929 Dark Grey Band) ═══ */}
      <section className="bm-section-grey">
        <div className="bm-container">
          <div style={{ maxWidth: 660, marginBottom: '2.25rem' }}>
            <span style={{ display: 'block', color: '#FF6B35', fontWeight: 800, fontSize: '0.8rem', marginBottom: '0.45rem' }}>
              {isAr ? 'منهجية التنفيذ' : 'Execution Workflow'}
            </span>
            <h2 className="bm-h2" style={{ color: '#F5F5F5' }}>
              {isAr ? 'كيف ننفّذ الخدمة خطوة بخطوة' : 'How We Deliver in 4 Structured Stages'}
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1.15rem',
              marginBottom: '2.75rem',
            }}
          >
            {service.workflow.map((step) => (
              <div key={step.step} className="bm-card-charcoal" style={{ padding: '1.5rem' }}>
                <div className="bm-num" style={{ color: '#FF6B35', fontWeight: 800, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  {step.step}.
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#F5F5F5', marginBottom: '0.45rem' }}>
                  {step.title[lang]}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#C8C8C8', lineHeight: 1.7 }}>
                  {step.description[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Expected Business Benefits */}
          <div className="bm-card-charcoal" style={{ padding: '1.85rem', borderColor: 'rgba(255,107,53,0.35)' }}>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#F5F5F5', marginBottom: '1rem' }}>
              {isAr ? 'الفوائد العملية المتوقعة لعملك' : 'Practical Business Outcomes'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              {service.benefits[lang].map((benefit, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.92rem', color: '#E2E2E2' }}>
                  <Check size={17} style={{ color: '#FF6B35', flexShrink: 0, marginTop: 3 }} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICE FAQ + PRESELECTED FORM (#171717 Charcoal) ═══ */}
      <section className="bm-section-dark">
        <div className="bm-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(305px, 1fr))',
              gap: '2.75rem',
              alignItems: 'start',
            }}
          >
            <div>
              <span style={{ display: 'block', color: '#FF6B35', fontWeight: 800, fontSize: '0.8rem', marginBottom: '0.45rem' }}>
                {isAr ? 'أسئلة خاصة بالخدمة' : 'Service FAQ'}
              </span>
              <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '1.5rem' }}>
                {isAr ? 'توضيحات مهمة قبل البدء' : 'Common Questions About This Track'}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {service.faq.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="bm-card-dark"
                      style={{ borderColor: isOpen ? 'rgba(255,107,53,0.45)' : 'rgba(245,245,245,0.12)' }}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        style={{
                          width: '100%',
                          padding: '1.05rem 1.2rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.75rem',
                          background: 'transparent',
                          border: 'none',
                          color: '#F5F5F5',
                          fontWeight: 700,
                          fontSize: '0.94rem',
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
                            transition: 'transform 0.2s ease',
                          }}
                        />
                      </button>
                      {isOpen && (
                        <div style={{ padding: '0 1.2rem 1.15rem', fontSize: '0.89rem', color: '#C8C8C8', lineHeight: 1.75 }}>
                          {item.answer[lang]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => navigate('/marketing')}
                className="bm-btn-secondary-dark"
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

      {/* ═══ RELATED SERVICES (#F5F5F5 Light Band) ═══ */}
      <section className="bm-section-light" style={{ paddingBlock: '3.75rem' }}>
        <div className="bm-container">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#171717', marginBottom: '1.5rem' }}>
            {isAr ? 'خدمات مكملة داخل Bias Marketing' : 'Complementary Services Within Bias Marketing'}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.2rem',
            }}
          >
            {relatedServices.map((rel) => (
              <div
                key={rel.id}
                className="bm-card-light"
                style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
              >
                <div>
                  <span className="bm-num" style={{ fontSize: '0.8rem', fontWeight: 800, color: '#B83D12' }}>
                    {rel.index}.
                  </span>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#171717', marginTop: '0.25rem', marginBottom: '0.45rem' }}>
                    {rel.title[lang]}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#4D4D4D', lineHeight: 1.65 }}>
                    {rel.shortDesc[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/marketing/${rel.slug}`)}
                  className="bm-btn-secondary-light"
                  style={{ width: '100%' }}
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
