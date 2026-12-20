import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  CAMPAIGN_TRACKS,
  LAUNCH_WORKFLOW_STEPS,
  MARKETING_CONTACT,
  MARKETING_HUB_FAQ,
  MARKETING_PILLARS,
  MARKETING_SERVICES,
  MarketingPillarId,
  WHY_BIAS_MARKETING,
  resolveCampaignTrack,
} from '@/data/marketingData';
import { MarketingLayout } from '@/components/marketing/MarketingLayout';
import { MarketingLeadForm } from '@/components/marketing/MarketingLeadForm';
import { CreativeShowcase } from '@/components/marketing/CreativeShowcase';
import { MarketingIcon } from '@/components/marketing/MarketingIcon';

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

  return (
    <MarketingLayout
      onBookClick={() => jumpToFormWithService(selectedServiceSlug)}
      seoTitle={
        isAr
          ? 'بياس ماركتنج — خدمات التسويق الرقمي المتكاملة من Bias.tech'
          : 'Bias Marketing — Digital Marketing & AI Growth Division of Bias.tech'
      }
      seoDescription={
        isAr
          ? '12 خدمة تسويق رقمي متكاملة من Bias.tech: استراتيجية التسويق، السوشيال ميديا، الإعلانات الممولة، SEO، المحتوى، الهوية، الفيديو، البودكاست، المؤثرين، التحليلات، وأتمتة AI.'
          : 'Explore 12 specialized digital marketing services by Bias Marketing: Strategy, Social Media, Paid Ads, SEO, Content, Branding, Video, Podcasts, UGC, Campaigns, Analytics & AI Automation.'
      }
    >
      {/* ═══ 1. HERO SECTION (#171717 Charcoal) ═══ */}
      <section
        className="bm-section-dark"
        style={{
          paddingTop: '3.25rem',
          paddingBottom: '4.25rem',
          borderBottom: '1px solid rgba(245, 245, 245, 0.08)',
        }}
      >
        <div className="bm-container">
          {/* Interactive Track Selector Bar */}
          <div
            role="group"
            aria-label={isAr ? 'اختر مسار الحملة' : 'Select campaign track'}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.55rem',
              marginBottom: '2rem',
            }}
          >
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#B5B5B5',
                marginInlineEnd: '0.35rem',
              }}
            >
              {isAr ? 'المسار:' : 'Track:'}
            </span>
            {CAMPAIGN_TRACKS.map((track) => {
              const active = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(track.id)}
                  aria-pressed={active}
                  style={{
                    minHeight: 38,
                    padding: '0.4rem 0.9rem',
                    borderRadius: 8,
                    border: active ? '1px solid #FF6B35' : '1px solid rgba(245,245,245,0.14)',
                    backgroundColor: active ? '#FF6B35' : '#292929',
                    color: active ? '#171717' : '#F5F5F5',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {track.chipLabel[lang]}
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '3rem',
              alignItems: 'center',
            }}
          >
            {/* Left Copy & Primary Action */}
            <div>
              <p
                style={{
                  color: '#FF6B35',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  marginBottom: '0.9rem',
                }}
              >
                {activeTrack.eyebrow[lang]}
              </p>

              <h1 className="bm-h1" style={{ color: '#F5F5F5', marginBottom: '1.25rem' }}>
                {activeTrack.headline[lang]}
              </h1>

              <p
                style={{
                  fontSize: '1.05rem',
                  lineHeight: 1.8,
                  color: '#D4D4D4',
                  maxWidth: 590,
                  marginBottom: '2rem',
                }}
              >
                {activeTrack.subheadline[lang]}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '2.5rem' }}>
                <button
                  type="button"
                  onClick={() => jumpToFormWithService(activeTrack.defaultServiceSlug)}
                  className="bm-btn-primary"
                  style={{ minHeight: 48, paddingInline: '1.6rem', fontSize: '0.95rem' }}
                >
                  <span>{isAr ? 'احجز استشارة مجانية' : 'Book Free Consultation'}</span>
                  <ArrowIcon size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('services-catalog')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="bm-btn-secondary-dark"
                  style={{ minHeight: 48, paddingInline: '1.4rem', fontSize: '0.95rem' }}
                >
                  {isAr ? 'استعرض الـ 12 خدمة' : 'Explore All 12 Services'}
                </button>
              </div>

              {/* Honest Structural Scope Highlights (no fabricated historical ROI claims) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '1rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid rgba(245, 245, 245, 0.12)',
                }}
              >
                {[
                  {
                    num: '12',
                    label: isAr ? 'خدمة تسويقية متخصصة' : 'Specialized Services',
                  },
                  {
                    num: '4',
                    label: isAr ? 'ركائز نمو مترابطة' : 'Growth Pillars',
                  },
                  {
                    num: 'AR / EN',
                    label: isAr ? 'تنفيذ ثنائي اللغة' : 'Bilingual Execution',
                  },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div
                      className="bm-num"
                      style={{
                        fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)',
                        fontWeight: 800,
                        color: '#FF6B35',
                        lineHeight: 1.1,
                      }}
                    >
                      {item.num}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#B5B5B5', marginTop: '0.3rem' }}>
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Dominant 16:9 / Editorial Studio Visual Frame */}
            <div>
              <div
                style={{
                  borderRadius: 20,
                  overflow: 'hidden',
                  border: '1px solid rgba(245, 245, 245, 0.14)',
                  backgroundColor: '#292929',
                  boxShadow: '0 28px 64px rgba(0,0,0,0.45)',
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}marketing/hero-studio.webp`}
                  alt={
                    isAr
                      ? 'استوديو العمل الإبداعي والتسويقي في Bias Marketing'
                      : 'Bias Marketing creative strategy workspace'
                  }
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    display: 'block',
                  }}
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
                    backgroundColor: '#292929',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FF6B35' }}>
                      BIAS / MARKETING
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#F5F5F5' }}>
                      {isAr
                        ? 'قسم التسويق الرقمي المدعوم بهندسة Bias.tech'
                        : 'Marketing Division Backed by Bias.tech Engineering'}
                    </div>
                  </div>
                  <button
                    type="button"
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
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 2. INTEGRATED CONSULTATION FORM (#292929 Dark Grey Band) ═══ */}
      <section className="bm-section-grey">
        <div className="bm-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '2.75rem',
              alignItems: 'start',
            }}
          >
            <div>
              <span
                style={{
                  display: 'block',
                  color: '#FF6B35',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.6rem',
                }}
              >
                {isAr ? 'ابدأ بخطوة واضحة' : 'Start With Clarity'}
              </span>
              <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '1rem' }}>
                {isAr
                  ? 'ما هي Bias Marketing وكيف تعمل مع مشروعك؟'
                  : 'What Is Bias Marketing & How Does It Work With Your Business?'}
              </h2>
              <p style={{ fontSize: '0.98rem', color: '#D4D4D4', lineHeight: 1.85, marginBottom: '1.75rem' }}>
                {isAr
                  ? 'تأسس قسم Bias Marketing ليكون الذراع التسويقي والنمو الرقمي لعملاء Bias.tech والشركات الطموحة. بدلاً من فصل التطوير التقني عن الحملات التسويقية، نعمل كفريق واحد يبني الرسالة، الإبداع، الإعلان، وصفحة التحويل معاً.'
                  : 'Bias Marketing is the specialized digital marketing and demand-generation arm of Bias.tech. Instead of separating web engineering from creative campaigns, one unified squad handles positioning, production, paid acquisition, analytics, and AI follow-up.'}
              </p>

              {/* 4 Pillar Quick Index */}
              <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '2rem' }}>
                {MARKETING_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="bm-card-charcoal"
                    style={{
                      padding: '1rem 1.2rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.9rem',
                    }}
                  >
                    <span
                      className="bm-num"
                      style={{
                        color: '#FF6B35',
                        fontWeight: 800,
                        fontSize: '0.92rem',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      {pillar.index}.
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, color: '#F5F5F5', fontSize: '0.95rem' }}>
                        {pillar.label[lang]}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: '#B5B5B5', marginTop: '0.2rem' }}>
                        {pillar.summary[lang]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct Contact Channels */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href={MARKETING_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bm-btn-secondary-dark"
                >
                  <MessageCircle size={17} style={{ color: '#FF6B35' }} />
                  <span dir="ltr">{MARKETING_CONTACT.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${MARKETING_CONTACT.email}`}
                  className="bm-btn-secondary-dark"
                >
                  <Mail size={17} style={{ color: '#FF6B35' }} />
                  <span dir="ltr">{MARKETING_CONTACT.email}</span>
                </a>
              </div>
            </div>

            <MarketingLeadForm
              defaultServiceSlug={selectedServiceSlug}
              campaignTrackId={activeTrack.id}
            />
          </div>
        </div>
      </section>

      {/* ═══ 3. COMPLETE 12-SERVICE CATALOG (#F5F5F5 Off-White Light Band) ═══ */}
      <section id="services-catalog" className="bm-section-light">
        <div className="bm-container">
          <div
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
              <span
                style={{
                  display: 'block',
                  color: '#B83D12',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem',
                }}
              >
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
                ? 'اضغط على أي خدمة لاستعراض خطة التنفيذ والمخرجات والأسئلة الشائعة، أو اطلبها مباشرة.'
                : 'Open any service card for scope deliverables, workflow, and FAQs, or select it straight into the consultation form.'}
            </p>
          </div>

          {/* Pillar Filter Tabs */}
          <div
            role="tablist"
            aria-label={isAr ? 'تصفية الخدمات حسب الركيزة' : 'Filter services by pillar'}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.55rem',
              marginBottom: '2.25rem',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={pillarFilter === 'all'}
              onClick={() => setPillarFilter('all')}
              style={{
                minHeight: 42,
                padding: '0.5rem 1.05rem',
                borderRadius: 10,
                border: pillarFilter === 'all' ? '1px solid #171717' : '1px solid rgba(23,23,23,0.18)',
                backgroundColor: pillarFilter === 'all' ? '#171717' : '#FFFFFF',
                color: pillarFilter === 'all' ? '#F5F5F5' : '#171717',
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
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
                  style={{
                    minHeight: 42,
                    padding: '0.5rem 1.05rem',
                    borderRadius: 10,
                    border: active ? '1px solid #171717' : '1px solid rgba(23,23,23,0.18)',
                    backgroundColor: active ? '#171717' : '#FFFFFF',
                    color: active ? '#F5F5F5' : '#171717',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  <span className="bm-num" style={{ color: active ? '#FF6B35' : '#B83D12', marginInlineEnd: '0.35rem' }}>
                    {pillar.index}.
                  </span>
                  {pillar.label[lang]}
                </button>
              );
            })}
          </div>

          {/* 12 Service Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(305px, 1fr))',
              gap: '1.35rem',
            }}
          >
            {filteredServices.map((srv) => {
              const pillar = MARKETING_PILLARS.find((p) => p.id === srv.pillar);
              return (
                <article
                  key={srv.id}
                  className="bm-card-light"
                  style={{
                    padding: '1.65rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.25rem',
                    transition: 'border-color 0.2s ease, transform 0.2s ease',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1rem',
                      }}
                    >
                      <span
                        className="bm-num"
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          color: '#B83D12',
                        }}
                      >
                        {srv.index}. {pillar ? pillar.label[lang] : ''}
                      </span>

                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          backgroundColor: '#171717',
                          color: '#FF6B35',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <MarketingIcon name={srv.icon} size={20} />
                      </div>
                    </div>

                    <h3
                      style={{
                        fontSize: '1.18rem',
                        fontWeight: 800,
                        color: '#171717',
                        lineHeight: 1.3,
                        marginBottom: '0.55rem',
                      }}
                    >
                      {srv.title[lang]}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: '#4D4D4D',
                        lineHeight: 1.7,
                        marginBottom: '1rem',
                      }}
                    >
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
                      {srv.deliverables[lang].slice(0, 2).map((item, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.45rem',
                            fontSize: '0.82rem',
                            color: '#292929',
                            fontWeight: 600,
                          }}
                        >
                          <Check size={15} style={{ color: '#B83D12', flexShrink: 0, marginTop: 3 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      paddingTop: '0.5rem',
                    }}
                  >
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
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 4. INTERACTIVE CREATIVE STUDIO SHOWCASE (#171717 Charcoal) ═══ */}
      <CreativeShowcase
        onSelectTrack={(slug) => jumpToFormWithService(slug)}
        onOpenDetail={(slug) => openServiceDetail(slug)}
      />

      {/* ═══ 5. WHY BIAS MARKETING & ENGINEERING SYNERGY (#292929 Dark Grey) ═══ */}
      <section className="bm-section-grey">
        <div className="bm-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
              marginBottom: '2.75rem',
            }}
          >
            <div>
              <span
                style={{
                  display: 'block',
                  color: '#FF6B35',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem',
                }}
              >
                {isAr ? 'الميزة التنافسية في Bias Marketing' : 'Why Bias Marketing'}
              </span>
              <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '1rem' }}>
                {isAr
                  ? 'وكالة تسويق ولدت من قلب شركة برمجة وذكاء اصطناعي'
                  : 'A Marketing Division Built Inside a Software & AI Engineering Firm'}
              </h2>
              <p style={{ fontSize: '0.98rem', color: '#D4D4D4', lineHeight: 1.8 }}>
                {isAr
                  ? 'أغلب الوكالات تتوقف عند حدود التصميم والإعلان. داخل Bias.tech، يعمل فريق التسويق جنباً إلى جنب مع مهندسي الويب، محللي البيانات، ومطوري وكلاء الذكاء الاصطناعي — لتخرج كل حملة مدعومة بسرعة موقع عالية وتتبع وأتمتة متكاملة.'
                  : 'Most agencies stop at static assets and ad manager buttons. Inside Bias.tech, marketing strategists sit alongside web engineers, analytics architects, and AI developers—so campaigns connect cleanly to fast landing pages and automated pipelines.'}
              </p>
            </div>

            <div
              className="bm-card-charcoal"
              style={{
                padding: '1.75rem',
                borderColor: 'rgba(255, 107, 53, 0.35)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#FF6B35', fontWeight: 800, fontSize: '0.88rem', marginBottom: '0.65rem' }}>
                <Sparkles size={18} />
                <span>{isAr ? 'تكامل مباشر مع Bias AI Studio' : 'Direct Bias AI Studio Synergy'}</span>
              </div>
              <h3 style={{ fontSize: '1.22rem', fontWeight: 800, color: '#F5F5F5', marginBottom: '0.6rem' }}>
                {isAr
                  ? 'هل تحتاج إلى صفحة هبوط مخصصة أو وكيل AI لتأهيل عملاء حملاتك؟'
                  : 'Need Custom Landing Pages or an AI Lead Qualifier Wired to Your Ads?'}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#C8C8C8', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {isAr
                  ? 'يمكنك دمج خدمات التسويق الرقمي لدينا مع تطوير الويب والذكاء الاصطناعي في Bias.tech دون وسطاء.'
                  : 'Pair our marketing execution directly with Bias.tech web engineering and custom AI agents in one cohesive delivery.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                <button
                  type="button"
                  onClick={() => openServiceDetail('ai-marketing-automation')}
                  className="bm-btn-primary"
                  style={{ fontSize: '0.85rem' }}
                >
                  {isAr ? 'استكشف التسويق بالـ AI' : 'Explore AI Marketing'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/ai-studio')}
                  className="bm-btn-secondary-dark"
                  style={{ fontSize: '0.85rem' }}
                >
                  {isAr ? 'زيارة Bias AI Studio' : 'Visit Bias AI Studio'}
                </button>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.2rem',
            }}
          >
            {WHY_BIAS_MARKETING.map((item) => (
              <div key={item.index} className="bm-card-charcoal" style={{ padding: '1.6rem' }}>
                <div className="bm-num" style={{ color: '#FF6B35', fontWeight: 800, fontSize: '0.92rem', marginBottom: '0.6rem' }}>
                  {item.index}.
                </div>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#F5F5F5', marginBottom: '0.55rem' }}>
                  {item.title[lang]}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#C2C2C2', lineHeight: 1.75 }}>
                  {item.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 6. 4-STEP EXECUTION & ONBOARDING WORKFLOW (#F5F5F5 Light Band) ═══ */}
      <section id="process" className="bm-section-light">
        <div className="bm-container">
          <div style={{ maxWidth: 680, marginBottom: '2.5rem' }}>
            <span
              style={{
                display: 'block',
                color: '#B83D12',
                fontSize: '0.82rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}
            >
              {isAr ? 'كيف نبدأ العمل خلال 7 أيام' : '7-Day Structured Onboarding'}
            </span>
            <h2 className="bm-h2" style={{ color: '#171717', marginBottom: '0.75rem' }}>
              {isAr
                ? 'من جلسة التشخيص إلى الإطلاق المنظم في 4 مراحل واضحة'
                : 'From Diagnostic Audit to Live Execution in 4 Structured Phases'}
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {LAUNCH_WORKFLOW_STEPS.map((step) => (
              <div
                key={step.step}
                className="bm-card-light"
                style={{
                  padding: '1.75rem',
                  borderTop: '3px solid #FF6B35',
                }}
              >
                <div className="bm-num" style={{ fontSize: '0.85rem', fontWeight: 800, color: '#B83D12', marginBottom: '0.55rem' }}>
                  {step.step}
                </div>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#171717', marginBottom: '0.6rem', lineHeight: 1.35 }}>
                  {step.title[lang]}
                </h3>
                <p style={{ fontSize: '0.89rem', color: '#4D4D4D', lineHeight: 1.75 }}>
                  {step.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 7. FAQ ACCORDION & CLOSING CTA (#171717 Charcoal) ═══ */}
      <section id="faq" className="bm-section-dark">
        <div className="bm-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '3rem',
              alignItems: 'start',
            }}
          >
            <div>
              <span
                style={{
                  display: 'block',
                  color: '#FF6B35',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem',
                }}
              >
                {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
              </span>
              <h2 className="bm-h2" style={{ color: '#F5F5F5', marginBottom: '1rem' }}>
                {isAr
                  ? 'إجابات مباشرة قبل حجز استشارتك'
                  : 'Clear Answers Before You Book Your Strategy Call'}
              </h2>
              <p style={{ fontSize: '0.94rem', color: '#C8C8C8', lineHeight: 1.8, marginBottom: '1.75rem' }}>
                {isAr
                  ? 'إذا كان لديك سؤال خاص بطبيعة نشاطك أو الميزانية، تواصل معنا عبر النموذج أو واتساب مباشرة.'
                  : 'Have a specific question about your industry, timeline, or budget? Message us directly or request a diagnostic call.'}
              </p>

              <div className="bm-card-dark" style={{ padding: '1.6rem' }}>
                <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#F5F5F5', marginBottom: '0.5rem' }}>
                  {isAr ? 'جاهز لمراجعة حضورك التسويقي؟' : 'Ready to Audit Your Marketing Pipeline?'}
                </div>
                <p style={{ fontSize: '0.88rem', color: '#B5B5B5', marginBottom: '1.1rem' }}>
                  {isAr
                    ? 'احجز استشارة مجانية أو راسلنا مباشرة عبر واتساب.'
                    : 'Request a tailored consultation or chat directly on WhatsApp.'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                  <button
                    type="button"
                    onClick={() => jumpToFormWithService(selectedServiceSlug)}
                    className="bm-btn-primary"
                  >
                    {isAr ? 'تعبئة طلب الاستشارة' : 'Open Consultation Form'}
                  </button>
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
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {MARKETING_HUB_FAQ.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="bm-card-dark"
                    style={{
                      borderColor: isOpen ? 'rgba(255, 107, 53, 0.5)' : 'rgba(245, 245, 245, 0.12)',
                      overflow: 'hidden',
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
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: '0 1.3rem 1.2rem',
                          fontSize: '0.9rem',
                          color: '#C8C8C8',
                          lineHeight: 1.8,
                        }}
                      >
                        {item.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
