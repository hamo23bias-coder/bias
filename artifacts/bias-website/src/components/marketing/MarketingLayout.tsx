import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Globe, Menu, X, ArrowUpRight, MessageCircle, PhoneCall } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { MARKETING_CONTACT, MARKETING_SERVICES } from '@/data/marketingData';
import { ScrollProgressBar } from '@/components/motion/MotionPrimitives';

interface MarketingLayoutProps {
  children: ReactNode;
  seoTitle?: string;
  seoDescription?: string;
  onBookClick?: () => void;
}

export function MarketingLayout({
  children,
  seoTitle,
  seoDescription,
  onBookClick,
}: MarketingLayoutProps) {
  const { lang, setLang, isRTL } = useI18n();
  const [location, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    const defaultTitle = isAr
      ? 'بياس ماركتنج — قسم التسويق الرقمي من Bias.tech'
      : 'Bias Marketing — Digital Marketing Division of Bias.tech';
    const defaultDesc = isAr
      ? 'قسم التسويق الرقمي المتكامل داخل Bias.tech: الاستراتيجية، السوشيال ميديا، الإعلانات الممولة، SEO، الإنتاج الإعلامي، وأتمتة التسويق بالذكاء الاصطناعي.'
      : 'Full-service digital marketing division of Bias.tech covering strategy, social media, paid media, SEO, video & podcasts, analytics, and AI marketing automation.';

    const finalTitle = seoTitle || defaultTitle;
    const finalDesc = seoDescription || defaultDesc;

    document.title = finalTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', finalDesc);
    updateMeta('meta[property="og:title"]', finalTitle);
    updateMeta('meta[property="og:description"]', finalDesc);
    updateMeta('meta[name="twitter:title"]', finalTitle);
    updateMeta('meta[name="twitter:description"]', finalDesc);

    return () => {
      const parentTitle = isAr
        ? 'بياس — شركة حلول تقنية متكاملة'
        : 'Bias — Full-Stack Tech Solutions';
      const parentDesc =
        'Bias.tech — AI Systems, Data Analytics, Web & Mobile Software Engineering.';
      document.title = parentTitle;
      updateMeta('meta[name="description"]', parentDesc);
      updateMeta('meta[property="og:title"]', parentTitle);
      updateMeta('meta[property="og:description"]', parentDesc);
      updateMeta('meta[name="twitter:title"]', parentTitle);
      updateMeta('meta[name="twitter:description"]', parentDesc);
    };
  }, [isAr, seoTitle, seoDescription]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location !== '/marketing') {
      navigate(`/marketing#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
      return;
    }
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookConsultation = () => {
    setMobileMenuOpen(false);
    if (onBookClick) {
      onBookClick();
      return;
    }
    const formEl = document.getElementById('marketing-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/marketing#marketing-form');
    }
  };

  const navItems = [
    { label: isAr ? 'الخدمات (12)' : 'Services (12)', action: () => scrollToSection('services-catalog') },
    { label: isAr ? 'الاستوديو الإبداعي' : 'Showcase', action: () => scrollToSection('showcase') },
    { label: isAr ? 'منهجية التنفيذ' : 'Process', action: () => scrollToSection('process') },
    { label: isAr ? 'الأسئلة الشائعة' : 'FAQ', action: () => scrollToSection('faq') },
    { label: 'Bias.tech', action: () => navigate('/') },
  ];

  const featuredFooterServices = MARKETING_SERVICES.slice(0, 6);

  return (
    <div className="bm-root" dir={isRTL ? 'rtl' : 'ltr'}>
      <ScrollProgressBar variant="marketing" />
      <header className="bm-header">
        <div className="bm-container">
          <div className="bm-header-inner">
            {/* Brand wordmark — kept clean without decorative status chips or pills */}
            <a
              href={`${import.meta.env.BASE_URL}marketing`}
              onClick={(e) => {
                e.preventDefault();
                navigate('/marketing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bm-brand"
              aria-label="Bias Marketing Home"
            >
              <img
                src={`${import.meta.env.BASE_URL}logo-b.webp`}
                alt=""
                style={{ width: 30, height: 30, objectFit: 'contain', marginInlineEnd: '-6px' }}
              />
              <span className="bm-brand-mark">
                <span>ias</span>
                <span className="bm-brand-sep">/</span>
                <span className="bm-brand-sub">MARKETING</span>
              </span>
            </a>

            {/* Single-line desktop navigation (5 items) */}
            <nav className="bm-nav" aria-label={isAr ? 'تنقل بياس ماركتنج' : 'Bias Marketing navigation'}>
              {navItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={item.action}
                  className="bm-nav-link"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right controls: 1 primary CTA + Language toggle + mobile menu trigger */}
            <div className="bm-header-actions">
              <button
                type="button"
                onClick={() => setLang(isAr ? 'en' : 'ar')}
                className="bm-lang-btn"
                aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              >
                <Globe size={15} aria-hidden="true" />
                <span>{isAr ? 'EN' : 'العربية'}</span>
              </button>

              <button
                type="button"
                onClick={handleBookConsultation}
                className="bm-btn-primary bm-header-cta"
              >
                {isAr ? 'احجز استشارة' : 'Book Consultation'}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="bm-lang-btn bm-mobile-menu-trigger"
                aria-expanded={mobileMenuOpen}
                aria-label={isAr ? 'فتح القائمة' : 'Toggle menu'}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              background: '#171717',
              borderTop: '1px solid rgba(245,245,245,0.12)',
              padding: '1rem 1.5rem 1.5rem',
            }}
            className="md:hidden"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {navItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={item.action}
                  style={{
                    textAlign: isRTL ? 'right' : 'left',
                    padding: '0.75rem 0.5rem',
                    color: '#F5F5F5',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid rgba(245,245,245,0.08)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleBookConsultation}
                className="bm-btn-primary"
                style={{ marginTop: '0.75rem', width: '100%' }}
              >
                {isAr ? 'احجز استشارة تسويقية' : 'Book Marketing Consultation'}
              </button>
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      {/* Scoped Marketing Footer */}
      <footer
        style={{
          backgroundColor: '#171717',
          borderTop: '1px solid rgba(245, 245, 245, 0.12)',
          paddingBlock: '3.5rem 2.5rem',
          color: '#B5B5B5',
        }}
      >
        <div className="bm-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2.5rem',
              paddingBottom: '2.5rem',
              borderBottom: '1px solid rgba(245, 245, 245, 0.1)',
            }}
          >
            <div>
              <div className="bm-brand" style={{ marginBottom: '1rem' }}>
                <img
                  src={`${import.meta.env.BASE_URL}logo-b.webp`}
                  alt=""
                  style={{ width: 28, height: 28, objectFit: 'contain', marginInlineEnd: '-5px' }}
                />
                <span className="bm-brand-mark">
                  <span>ias</span>
                  <span className="bm-brand-sep">/</span>
                  <span className="bm-brand-sub">MARKETING</span>
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.75, maxWidth: '300px', color: '#B5B5B5' }}>
                {isAr
                  ? 'قسم التسويق الرقمي في شركة Bias.tech — يجمع الاستراتيجية، الإبداع الإنتاجي، الحملات الممولة، وأتمتة الذكاء الاصطناعي.'
                  : 'The digital marketing division of Bias.tech — uniting strategy, creative production, paid growth, and AI workflow automation.'}
              </p>
              <button
                type="button"
                onClick={() => navigate('/')}
                style={{
                  marginTop: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  color: '#FF6B35',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                <span>{isAr ? 'الانتقال إلى Bias.tech الرئيسية' : 'Visit Bias.tech Main Platform'}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>

            <div>
              <h3 style={{ color: '#F5F5F5', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.9rem' }}>
                {isAr ? 'خدمات التسويق' : 'Marketing Services'}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {featuredFooterServices.map((srv) => (
                  <li key={srv.id}>
                    <a
                      href={`${import.meta.env.BASE_URL}marketing/${srv.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/marketing/${srv.slug}`);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      style={{ color: '#B5B5B5', fontSize: '0.84rem', textDecoration: 'none' }}
                      className="hover:text-[#FF6B35] transition-colors"
                    >
                      {srv.title[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ color: '#F5F5F5', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.9rem' }}>
                {isAr ? 'منظومة Bias.tech' : 'Bias.tech Ecosystem'}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li>
                  <button type="button" onClick={() => navigate('/services')} className="bm-nav-link" style={{ paddingBlock: 0, fontSize: '0.84rem' }}>
                    {isAr ? 'الخدمات التقنية والبرمجية' : 'Software & Tech Services'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/ai-studio')} className="bm-nav-link" style={{ paddingBlock: 0, fontSize: '0.84rem' }}>
                    {isAr ? 'استوديو الذكاء الاصطناعي' : 'Bias AI Studio'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/work')} className="bm-nav-link" style={{ paddingBlock: 0, fontSize: '0.84rem' }}>
                    {isAr ? 'معرض الأعمال التقنية' : 'Engineering Portfolio'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/start-project')} className="bm-nav-link" style={{ paddingBlock: 0, fontSize: '0.84rem' }}>
                    {isAr ? 'ابدأ مشروعاً تقنياً' : 'Start a Tech Project'}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 style={{ color: '#F5F5F5', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.9rem' }}>
                {isAr ? 'تواصل مباشر' : 'Direct Contact'}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem' }}>
                <a
                  href={`mailto:${MARKETING_CONTACT.email}`}
                  style={{ color: '#F5F5F5', textDecoration: 'none' }}
                  dir="ltr"
                >
                  {MARKETING_CONTACT.email}
                </a>
                <a
                  href={MARKETING_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#FF6B35', fontWeight: 700, textDecoration: 'none' }}
                  dir="ltr"
                >
                  WhatsApp: {MARKETING_CONTACT.whatsappDisplay}
                </a>
                <span style={{ fontSize: '0.78rem', color: '#9E9E9E' }}>
                  {isAr ? 'الاستجابة خلال 24–48 ساعة عمل' : 'Response within 24–48 business hours'}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              paddingTop: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.78rem',
              color: '#9E9E9E',
            }}
          >
            <span>
              &copy; {new Date().getFullYear()} Bias Marketing — {isAr ? 'قسم التسويق الرقمي من Bias.tech' : 'Digital Marketing Division of Bias.tech'}
            </span>
            <span>
              {isAr ? 'استراتيجية · محتوى · أداء · ذكاء اصطناعي' : 'Strategy · Content · Performance · AI'}
            </span>
          </div>
        </div>
      </footer>

      {/* Compact Sticky Mobile Bar (<= 10% viewport height) */}
      <div className="bm-mobile-bar" role="region" aria-label={isAr ? 'إجراءات سريعة' : 'Quick actions'}>
        <a
          href={MARKETING_CONTACT.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="bm-btn-secondary-dark"
          style={{ minHeight: 44, paddingInline: '0.75rem', fontSize: '0.82rem' }}
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
        </a>
        <button
          type="button"
          onClick={handleBookConsultation}
          className="bm-btn-primary"
          style={{ minHeight: 44, paddingInline: '0.75rem', fontSize: '0.82rem' }}
        >
          <PhoneCall size={16} aria-hidden="true" />
          <span>{isAr ? 'احجز استشارة' : 'Consult'}</span>
        </button>
      </div>
    </div>
  );
}
