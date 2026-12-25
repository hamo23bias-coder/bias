import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  PhoneCall,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM } from '@/components/motion/MotionPrimitives';

interface NavItem {
  path: string;
  label: string;
  isActive: boolean;
  isMarketing?: boolean;
}

export function Navbar() {
  const { t, lang, setLang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location, navigate] = useLocation();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Lock body scroll and listen for Escape while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    // Allow standard middle-click / ctrl-click / cmd-click to open in new tab
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileOpen(false);
    if (location === path) {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navItems: NavItem[] = [
    { path: '/', label: isAr ? 'الرئيسية' : 'Home', isActive: location === '/' },
    { path: '/services', label: t('nav_services'), isActive: location === '/services' },
    { path: '/ai-studio', label: t('nav_ai'), isActive: location === '/ai-studio' },
    {
      path: '/marketing',
      label: t('nav_marketing'),
      isActive: location.startsWith('/marketing'),
      isMarketing: true,
    },
    { path: '/work', label: t('nav_work'), isActive: location === '/work' },
  ];

  const slideX = isRTL ? '-100%' : '100%';

  return (
    <>
      <header className={`bhd-header ${scrolled ? 'is-scrolled' : ''}`} role="banner">
        <div className="bhd-bar">
          {/* ── Brand Mark ── */}
          <a
            href="/"
            className="bhd-brand"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label={isAr ? 'العودة إلى الرئيسية — WBias' : 'WBias Home'}
          >
            <span className="bhd-logo-mark">
              <img
                src={`${import.meta.env.BASE_URL}brand/wbias-mark.webp`}
                alt=""
                width={34}
                height={34}
                decoding="async"
                className="bhd-logo-img"
              />
            </span>
            <span className="bhd-wordmark" dir="ltr">
              <strong>WBias</strong>
            </span>
          </a>

          {/* ── Center Glass Nav Pill (Desktop) ── */}
          <nav
            className="bhd-nav"
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
          >
            <ul className="bhd-nav-list">
              {navItems.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    aria-current={item.isActive ? 'page' : undefined}
                    className={`bhd-nav-link ${item.isActive ? 'is-active' : ''} ${
                      item.isMarketing ? 'is-marketing' : ''
                    }`}
                  >
                    {item.isActive && !item.isMarketing && (
                      <motion.span
                        layoutId="bhdActiveNavPill"
                        className="bhd-nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    {item.isActive && item.isMarketing && (
                      <motion.span
                        layoutId="bhdActiveNavPill"
                        className="bhd-nav-active-pill is-marketing"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="bhd-nav-link-inner">
                      {item.isMarketing && <span className="bhd-mkt-dot" aria-hidden="true" />}
                      <span>{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Right / End Actions Cluster ── */}
          <div className="bhd-actions">
            <button
              type="button"
              className="bhd-lang-btn"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              aria-label={isAr ? 'Switch language to English' : 'التبديل إلى اللغة العربية'}
            >
              <Globe size={15} strokeWidth={2} aria-hidden="true" />
              <span>{isAr ? 'EN' : 'العربية'}</span>
            </button>

            <a
              href="/start-project"
              onClick={(e) => handleLinkClick(e, '/start-project')}
              className={`bhd-cta-btn ${location === '/start-project' ? 'is-current' : ''}`}
              aria-current={location === '/start-project' ? 'page' : undefined}
            >
              <Send size={14} strokeWidth={2.2} className="bhd-cta-icon" aria-hidden="true" />
              <span>{t('nav_cta')}</span>
            </a>

            <button
              type="button"
              className="bhd-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="bhd-mobile-drawer"
              aria-label={
                mobileOpen
                  ? isAr
                    ? 'إغلاق القائمة'
                    : 'Close menu'
                  : isAr
                    ? 'فتح القائمة'
                    : 'Open menu'
              }
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Flagship Animated Mobile Glass Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="bhd-drawer-root"
            role="dialog"
            aria-modal="true"
            id="bhd-mobile-drawer"
            aria-label={isAr ? 'قائمة التنقل' : 'Navigation menu'}
          >
            <motion.div
              className="bhd-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
            />

            <motion.aside
              className="bhd-drawer-panel"
              dir={isRTL ? 'rtl' : 'ltr'}
              initial={prefersReduced ? { opacity: 0 } : { x: slideX, opacity: 0.7 }}
              animate={{ x: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { x: slideX, opacity: 0.7 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            >
              {/* Drawer Header */}
              <div className="bhd-drawer-head">
                <a
                  href="/"
                  className="bhd-brand"
                  onClick={(e) => handleLinkClick(e, '/')}
                >
                  <span className="bhd-logo-mark">
                    <img
                      src={`${import.meta.env.BASE_URL}brand/wbias-mark.webp`}
                      alt=""
                      width={32}
                      height={32}
                      decoding="async"
                      className="bhd-logo-img"
                    />
                  </span>
                  <span className="bhd-wordmark" dir="ltr">
                    <strong>WBias</strong>
                  </span>
                </a>

                <button
                  type="button"
                  className="bhd-drawer-close"
                  onClick={() => setMobileOpen(false)}
                  aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Nav Links */}
              <nav className="bhd-drawer-nav" aria-label={isAr ? 'روابط الهاتف' : 'Mobile links'}>
                {navItems.map((item, idx) => (
                  <motion.a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    aria-current={item.isActive ? 'page' : undefined}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: 0.04 + idx * 0.04, ease: EASE_PREMIUM }}
                    className={`bhd-drawer-link ${item.isActive ? 'is-active' : ''} ${
                      item.isMarketing ? 'is-marketing' : ''
                    }`}
                  >
                    <span className="bhd-drawer-link-left">
                      {item.isMarketing ? (
                        <span className="bhd-mkt-dot" aria-hidden="true" />
                      ) : (
                        <span className="bhd-drawer-idx" dir="ltr">
                          0{idx + 1}
                        </span>
                      )}
                      <span>
                        {item.isMarketing
                          ? isAr
                            ? 'قسم التسويق (Bias Marketing)'
                            : 'Bias Marketing Division'
                          : item.label}
                      </span>
                    </span>
                    <ArrowIcon size={15} className="bhd-drawer-arrow" aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>

              {/* Drawer Quick Advisor + CTA */}
              <div className="bhd-drawer-actions">
                <a
                  href="/start-project"
                  onClick={(e) => handleLinkClick(e, '/start-project')}
                  className="bhx-btn bhx-btn--primary bhd-drawer-cta"
                >
                  <Send size={15} strokeWidth={2.2} className="bhx-btn-icon" />
                  <span>{t('nav_cta')}</span>
                </a>

                <button
                  type="button"
                  className="bhx-btn bhx-btn--glass bhd-drawer-cta"
                  onClick={() => {
                    setMobileOpen(false);
                    window.dispatchEvent(
                      new CustomEvent('bias:open-assistant', {
                        detail: {
                          prompt: isAr
                            ? 'مرحباً، أريد استشارة سريعة حول خدمات Bias.tech.'
                            : 'Hi, I would like quick guidance on Bias.tech services.',
                        },
                      }),
                    );
                  }}
                >
                  <Sparkles size={15} />
                  <span>{isAr ? 'مستشار Bias الذكي' : 'Bias AI Advisor'}</span>
                </button>
              </div>

              {/* Drawer Footer Contacts & Language */}
              <div className="bhd-drawer-foot">
                <button
                  type="button"
                  className="bhd-drawer-lang"
                  onClick={() => setLang(isAr ? 'en' : 'ar')}
                >
                  <Globe size={15} />
                  <span>{isAr ? 'Switch to English' : 'التبديل إلى العربية'}</span>
                </button>

                <div className="bhd-drawer-contacts">
                  <a href="mailto:hello@wbias.com" className="bhd-drawer-contact">
                    <Mail size={14} />
                    <span dir="ltr">hello@wbias.com</span>
                  </a>
                  <a
                    href="https://wa.me/201134223595"
                    target="_blank"
                    rel="noreferrer"
                    className="bhd-drawer-contact"
                  >
                    <MessageCircle size={14} />
                    <span dir="ltr">+20 113 422 3595</span>
                  </a>
                  <a
                    href="tel:+201134223595"
                    className="bhd-drawer-contact"
                  >
                    <PhoneCall size={14} />
                    <span dir="ltr">+20 113 422 3595</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
