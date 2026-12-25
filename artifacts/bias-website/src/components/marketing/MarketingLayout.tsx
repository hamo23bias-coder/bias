import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  PhoneCall,
  Send,
  X,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  MARKETING_CONTACT,
  MARKETING_PILLARS,
  MARKETING_SERVICES,
} from '@/data/marketingData';
import { EASE_PREMIUM, ScrollProgressBar } from '@/components/motion/MotionPrimitives';
import { MarketingIcon } from './MarketingIcon';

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
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const [location, navigate] = useLocation();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
  }, [location]);

  // Click outside to close Services mega menu
  useEffect(() => {
    if (!megaOpen) return;
    const onDown = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [megaOpen]);

  // Body scroll lock & Escape for mobile drawer
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const defaultTitle = isAr
      ? 'بياس ماركتنج — قسم التسويق الرقمي من WBias'
      : 'Bias Marketing — Digital Marketing Division of WBias';
    const defaultDesc = isAr
      ? 'قسم التسويق الرقمي المتكامل داخل WBias: الاستراتيجية، السوشيال ميديا، الإعلانات الممولة، SEO، الإنتاج الإعلامي، وأتمتة التسويق بالذكاء الاصطناعي.'
      : 'Full-service digital marketing division of WBias covering strategy, social media, paid media, SEO, video & podcasts, analytics, and AI marketing automation.';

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
        ? 'بياس — شركة حلول تقنية متكاملة | WBias'
        : 'WBias — Full-Stack Tech Solutions';
      const parentDesc =
        'WBias — AI Systems, Data Analytics, Web & Mobile Software Engineering.';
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
    setMegaOpen(false);
    if (location !== '/marketing') {
      navigate(`/marketing#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }, 90);
      return;
    }
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleBookConsultation = () => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
    if (onBookClick) {
      onBookClick();
      return;
    }
    const formEl = document.getElementById('marketing-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    } else {
      navigate('/marketing#marketing-form');
    }
  };

  const openRoute = (path: string) => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(MARKETING_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const slideX = isRTL ? '-100%' : '100%';
  const isDetailPage = location.startsWith('/marketing/') && location !== '/marketing/';

  return (
    <div className="bm-root" dir={isRTL ? 'rtl' : 'ltr'}>
      <ScrollProgressBar variant="marketing" />

      {/* ═══ FLAGSHIP ADAPTIVE ORANGE HEADER ═══ */}
      <header className={`bmx-header ${scrolled ? 'is-scrolled' : ''}`} role="banner">
        <div className="bmx-header-bar">
          {/* Brand Lockup */}
          <div className="bmx-brand-group">
            <a
              href={`${import.meta.env.BASE_URL}marketing`}
              onClick={(e) => {
                e.preventDefault();
                openRoute('/marketing');
              }}
              className="bmx-brand"
              aria-label="Bias Marketing Home"
            >
              <span className="bmx-logo-frame">
                <img
                  src={`${import.meta.env.BASE_URL}brand/wbias-mark-marketing.webp`}
                  alt=""
                  width={30}
                  height={30}
                  decoding="async"
                  className="bmx-logo-img"
                />
              </span>
              <span className="bmx-wordmark" dir="ltr">
                <strong>Bias</strong>
                <span className="bmx-wordmark-tag">MARKETING</span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => openRoute('/')}
              className="bmx-parent-pill"
              title={isAr ? 'العودة إلى منصة WBias' : 'Back to WBias main platform'}
            >
              <span className="bmx-parent-dot" aria-hidden="true" />
              <span dir="ltr">WBias</span>
            </button>
          </div>

          {/* Center Desktop Navigation with Mega Dropdown */}
          <nav
            className="bmx-nav"
            aria-label={isAr ? 'تنقل بياس ماركتنج' : 'Bias Marketing navigation'}
          >
            {/* Interactive Services Mega Menu Trigger */}
            <div ref={megaRef} className="bmx-mega-wrap">
              <button
                type="button"
                className={`bmx-nav-item ${megaOpen || isDetailPage ? 'is-active' : ''}`}
                aria-expanded={megaOpen}
                aria-haspopup="menu"
                onClick={() => setMegaOpen((prev) => !prev)}
              >
                <span>{isAr ? 'الخدمات (12)' : 'Services (12)'}</span>
                <ChevronDown
                  size={14}
                  className={`bmx-chev ${megaOpen ? 'is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    className="bmx-mega-panel"
                    role="menu"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                  >
                    <div className="bmx-mega-grid">
                      {MARKETING_PILLARS.map((pillar) => {
                        const items = MARKETING_SERVICES.filter((s) => s.pillar === pillar.id);
                        return (
                          <div key={pillar.id} className="bmx-mega-col">
                            <div className="bmx-mega-col-head">
                              <span dir="ltr">{pillar.index}</span>
                              <strong>{pillar.label[lang]}</strong>
                            </div>
                            <div className="bmx-mega-items">
                              {items.map((srv) => (
                                <button
                                  key={srv.id}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => openRoute(`/marketing/${srv.slug}`)}
                                  className={`bmx-mega-link ${
                                    location === `/marketing/${srv.slug}` ? 'is-current' : ''
                                  }`}
                                >
                                  <span className="bmx-mega-icon" aria-hidden="true">
                                    <MarketingIcon name={srv.icon} size={14} />
                                  </span>
                                  <span>{srv.title[lang]}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bmx-mega-foot">
                      <button
                        type="button"
                        onClick={() => scrollToSection('services-catalog')}
                        className="bmx-mega-all"
                      >
                        <span>{isAr ? 'تصفح الدليل الكامل ومقارنة المسارات' : 'Browse Full 12-Service Catalog'}</span>
                        <ArrowIcon size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToSection('service-finder')}
                        className="bmx-mega-quiz"
                      >
                        {isAr ? 'محتار؟ جرّب محدّد الخدمة السريع' : 'Take 3-Question Service Finder'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('showcase')}
              className="bmx-nav-item"
            >
              {isAr ? 'الاستوديو الإبداعي' : 'Showcase'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('process')}
              className="bmx-nav-item"
            >
              {isAr ? 'منهجية التنفيذ' : 'Process'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('faq')}
              className="bmx-nav-item"
            >
              {isAr ? 'الأسئلة الشائعة' : 'FAQ'}
            </button>
          </nav>

          {/* Actions */}
          <div className="bmx-actions">
            <button
              type="button"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="bmx-lang-btn"
              aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe size={14} aria-hidden="true" />
              <span>{isAr ? 'EN' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={handleBookConsultation}
              className="bmx-cta-btn"
            >
              <Send size={13} strokeWidth={2.2} className="bhd-cta-icon" aria-hidden="true" />
              <span>{isAr ? 'احجز استشارة' : 'Book Consultation'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="bmx-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="bmx-mobile-drawer"
              aria-label={isAr ? 'فتح القائمة' : 'Toggle menu'}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ═══ MOBILE GLASS DRAWER (Zero fragile md:hidden) ═══ */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            id="bmx-mobile-drawer"
            className="bmx-drawer-root"
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'قائمة Bias Marketing' : 'Bias Marketing menu'}
          >
            <motion.div
              className="bmx-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.aside
              className="bmx-drawer-panel"
              dir={isRTL ? 'rtl' : 'ltr'}
              initial={prefersReduced ? { opacity: 0 } : { x: slideX, opacity: 0.7 }}
              animate={{ x: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { x: slideX, opacity: 0.7 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            >
              <div className="bmx-drawer-head">
                <a
                  href={`${import.meta.env.BASE_URL}marketing`}
                  onClick={(e) => {
                    e.preventDefault();
                    openRoute('/marketing');
                  }}
                  className="bmx-brand"
                  aria-label="Bias Marketing Home"
                >
                  <span className="bmx-logo-frame">
                    <img
                      src={`${import.meta.env.BASE_URL}brand/wbias-mark-marketing.webp`}
                      alt=""
                      width={30}
                      height={30}
                      decoding="async"
                      className="bmx-logo-img"
                    />
                  </span>
                  <span className="bmx-wordmark" dir="ltr">
                    <strong>Bias</strong>
                    <span className="bmx-wordmark-tag">MARKETING</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="bmx-drawer-close"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="bmx-drawer-links">
                <button type="button" onClick={() => openRoute('/marketing')} className="bmx-drawer-link">
                  <span>{isAr ? 'الرئيسية — Bias Marketing' : 'Bias Marketing Home'}</span>
                  <ArrowIcon size={15} />
                </button>
                <button type="button" onClick={() => scrollToSection('services-catalog')} className="bmx-drawer-link">
                  <span>{isAr ? 'دليل الخدمات (12)' : 'All 12 Services'}</span>
                  <ArrowIcon size={15} />
                </button>
                <button type="button" onClick={() => scrollToSection('showcase')} className="bmx-drawer-link">
                  <span>{isAr ? 'الاستوديو الإبداعي' : 'Creative Showcase'}</span>
                  <ArrowIcon size={15} />
                </button>
                <button type="button" onClick={() => scrollToSection('process')} className="bmx-drawer-link">
                  <span>{isAr ? 'منهجية التنفيذ' : 'Execution Process'}</span>
                  <ArrowIcon size={15} />
                </button>
                <button type="button" onClick={() => scrollToSection('faq')} className="bmx-drawer-link">
                  <span>{isAr ? 'الأسئلة الشائعة' : 'FAQ'}</span>
                  <ArrowIcon size={15} />
                </button>
                <button type="button" onClick={() => openRoute('/')} className="bmx-drawer-link is-parent">
                  <span className="bmx-drawer-parent-label">
                    <span className="bmx-parent-dot" aria-hidden="true" />
                    <span>{isAr ? 'العودة إلى Bias.tech' : 'Back to Bias.tech'}</span>
                  </span>
                  <ArrowUpRight size={15} />
                </button>
              </div>

              {/* Compact Services List Inside Drawer */}
              <div className="bmx-drawer-services">
                <div className="bmx-drawer-sec-label">
                  {isAr ? 'وصول سريع إلى الخدمات' : 'Quick Service Access'}
                </div>
                <div className="bmx-drawer-srv-grid">
                  {MARKETING_SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => openRoute(`/marketing/${srv.slug}`)}
                      className={`bmx-drawer-srv-pill ${
                        location === `/marketing/${srv.slug}` ? 'is-current' : ''
                      }`}
                    >
                      <span>{srv.index}</span>
                      <strong>{srv.title[lang]}</strong>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bmx-drawer-foot">
                <button type="button" onClick={handleBookConsultation} className="bmx-cta-btn bmx-drawer-cta">
                  <Send size={14} className="bhd-cta-icon" />
                  <span>{isAr ? 'احجز استشارة تسويقية' : 'Book Marketing Consultation'}</span>
                </button>
                <button
                  type="button"
                  className="bmx-drawer-lang"
                  onClick={() => setLang(isAr ? 'en' : 'ar')}
                >
                  <Globe size={14} />
                  <span>{isAr ? 'Switch to English' : 'التبديل إلى العربية'}</span>
                </button>
                <div className="bmx-drawer-contacts">
                  <a href={`mailto:${MARKETING_CONTACT.email}`} dir="ltr">
                    <Mail size={13} />
                    <span>{MARKETING_CONTACT.email}</span>
                  </a>
                  <a href={MARKETING_CONTACT.whatsappUrl} target="_blank" rel="noreferrer" dir="ltr">
                    <MessageCircle size={13} />
                    <span>{MARKETING_CONTACT.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <main>{children}</main>

      {/* ═══ EXECUTIVE BIAS MARKETING FOOTER ═══ */}
      <footer className="bmx-footer" role="contentinfo">
        <div className="bmx-footer-horizon" aria-hidden="true" />
        <div className="bmx-footer-glow" aria-hidden="true" />

        <div className="bm-container bmx-footer-inner">
          {/* Top Conversion Banner */}
          <div className="bmx-footer-strip">
            <div>
              <div className="bmx-footer-badge">
                <span className="bm-pulse-dot" aria-hidden="true" />
                <span>{isAr ? 'جاهز لتطوير نمو علامتك؟' : 'Ready to scale your brand growth?'}</span>
              </div>
              <p>
                {isAr
                  ? 'احصل على جلسة تشخيص تسويقية مجانية وخارطة طريق مخصصة خلال 24–48 ساعة.'
                  : 'Book a free marketing diagnostic and tailored roadmap within 24–48 hours.'}
              </p>
            </div>
            <div className="bmx-footer-strip-actions">
              <button type="button" onClick={handleBookConsultation} className="bmx-cta-btn">
                <Send size={13} className="bhd-cta-icon" />
                <span>{isAr ? 'احجز استشارة' : 'Book Consultation'}</span>
              </button>
              <a
                href={MARKETING_CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bmx-ghost-btn"
              >
                <MessageCircle size={14} />
                <span>{isAr ? 'واتساب مباشر' : 'WhatsApp'}</span>
              </a>
            </div>
          </div>

          {/* Structured Footer Grid */}
          <div className="bmx-footer-grid">
            {/* Brand Column */}
            <div className="bmx-footer-brand">
              <a
                href={`${import.meta.env.BASE_URL}marketing`}
                onClick={(e) => {
                  e.preventDefault();
                  openRoute('/marketing');
                }}
                className="bmx-brand"
              >
                <span className="bmx-logo-frame">
                  <img
                    src={`${import.meta.env.BASE_URL}brand/wbias-mark-marketing.webp`}
                    alt=""
                    width={30}
                    height={30}
                    loading="lazy"
                    decoding="async"
                    className="bmx-logo-img"
                  />
                </span>
                <span className="bmx-wordmark" dir="ltr">
                  <strong>Bias</strong>
                  <span className="bmx-wordmark-tag">MARKETING</span>
                </span>
              </a>

              <p className="bmx-footer-desc">
                {isAr
                  ? 'قسم التسويق الرقمي في شركة Bias.tech — يجمع الاستراتيجية، الإبداع الإنتاجي، الحملات الممولة، وأتمتة الذكاء الاصطناعي.'
                  : 'The digital marketing division of Bias.tech — uniting strategy, creative production, paid growth, and AI workflow automation.'}
              </p>

              <button
                type="button"
                onClick={() => openRoute('/')}
                className="bmx-return-card"
              >
                <span className="bmx-parent-dot" aria-hidden="true" />
                <span>{isAr ? 'الانتقال إلى منصة Bias.tech الأم' : 'Visit Bias.tech Main Platform'}</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            {/* All 12 Services in 2 neat sub-columns */}
            <div className="bmx-footer-col bmx-footer-col--wide">
              <h3 className="bmx-footer-title">
                {isAr ? 'جميع خدمات التسويق (12)' : 'All 12 Marketing Services'}
              </h3>
              <ul className="bmx-footer-srv-grid">
                {MARKETING_SERVICES.map((srv) => (
                  <li key={srv.id}>
                    <a
                      href={`${import.meta.env.BASE_URL}marketing/${srv.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openRoute(`/marketing/${srv.slug}`);
                      }}
                      className={`bmx-footer-link ${
                        location === `/marketing/${srv.slug}` ? 'is-current' : ''
                      }`}
                    >
                      <span dir="ltr">{srv.index}</span>
                      <strong>{srv.title[lang]}</strong>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bias.tech Ecosystem + Direct Contact */}
            <div className="bmx-footer-col">
              <h3 className="bmx-footer-title">
                {isAr ? 'تواصل مباشر' : 'Direct Contact'}
              </h3>
              <div className="bmx-footer-contacts">
                <div className="bmx-contact-box">
                  <a href={`mailto:${MARKETING_CONTACT.email}`} className="bmx-contact-main">
                    <Mail size={14} />
                    <span dir="ltr">{MARKETING_CONTACT.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="bmx-copy-btn"
                    aria-label={isAr ? 'نسخ البريد الإلكتروني' : 'Copy email'}
                  >
                    {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                </div>

                <div className="bmx-contact-box">
                  <a
                    href={MARKETING_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bmx-contact-main"
                  >
                    <MessageCircle size={14} />
                    <span dir="ltr">{MARKETING_CONTACT.whatsappDisplay}</span>
                  </a>
                  <a
                    href={MARKETING_CONTACT.phoneUrl}
                    className="bmx-copy-btn"
                    aria-label={isAr ? `اتصال مباشر ${MARKETING_CONTACT.whatsappDisplay}` : `Call ${MARKETING_CONTACT.whatsappDisplay}`}
                    title={isAr ? 'اتصال مباشر' : 'Call now'}
                  >
                    <PhoneCall size={13} />
                  </a>
                </div>

                <p className="bmx-contact-note">
                  {isAr ? 'الاستجابة خلال 24–48 ساعة عمل' : 'Response within 24–48 business hours'}
                </p>
              </div>

              <div className="bmx-footer-eco-links">
                <button type="button" onClick={() => openRoute('/services')}>
                  {isAr ? 'الخدمات التقنية' : 'Tech Services'}
                </button>
                <button type="button" onClick={() => openRoute('/ai-studio')}>
                  {isAr ? 'Bias AI Studio' : 'Bias AI Studio'}
                </button>
                <button type="button" onClick={() => openRoute('/work')}>
                  {isAr ? 'معرض الأعمال' : 'Our Work'}
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="bmx-footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} Bias Marketing —{' '}
              {isAr ? 'قسم التسويق الرقمي من WBias' : 'Digital Marketing Division of WBias'}
            </span>

            <button type="button" onClick={scrollToTop} className="bmx-top-btn">
              <ArrowUp size={13} />
              <span>{isAr ? 'العودة للأعلى' : 'Back to top'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Sticky Mobile Bar */}
      <div className="bm-mobile-bar" role="region" aria-label={isAr ? 'إجراءات سريعة' : 'Quick actions'}>
        <a
          href={MARKETING_CONTACT.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="bmx-ghost-btn"
          style={{ minHeight: 44, paddingInline: '0.75rem', fontSize: '0.82rem' }}
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
        </a>
        <button
          type="button"
          onClick={handleBookConsultation}
          className="bmx-cta-btn"
          style={{ minHeight: 44, paddingInline: '0.75rem', fontSize: '0.82rem' }}
        >
          <PhoneCall size={15} aria-hidden="true" />
          <span>{isAr ? 'احجز استشارة' : 'Consult'}</span>
        </button>
      </div>
    </div>
  );
}
