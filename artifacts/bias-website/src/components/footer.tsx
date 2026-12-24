import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Code2,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  PhoneCall,
  Send,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM } from '@/components/motion/MotionPrimitives';

export function Footer() {
  const { t, lang, setLang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const [location, navigate] = useLocation();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const year = new Date().getFullYear();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (location === path) {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('info@wbias.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts; ignore silently
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const quickLinks = [
    { path: '/', label: isAr ? 'الرئيسية' : 'Home' },
    { path: '/services', label: t('nav_services') },
    { path: '/ai-studio', label: t('nav_ai') },
    { path: '/work', label: t('nav_work') },
    { path: '/start-project', label: t('nav_cta') },
  ];

  const ecosystemLinks = [
    {
      path: '/ai-studio',
      label: isAr ? 'Bias AI Studio' : 'Bias AI Studio',
      sub: isAr ? 'وكلاء AI وأنظمة RAG' : 'AI Agents & RAG Labs',
    },
    {
      path: '/marketing',
      label: isAr ? 'بياس ماركتنج (التسويق)' : 'Bias Marketing',
      sub: isAr ? '12 خدمة نمو وتسويق رقمي' : '12 Digital Growth Services',
      isMarketing: true,
    },
    {
      path: '/marketing/ai-marketing-automation',
      label: isAr ? 'أتمتة التسويق بالـ AI' : 'AI Marketing Automation',
      sub: isAr ? 'مسار النمو الذكي' : 'Smart Growth Track',
      isMarketing: true,
    },
    {
      path: '/services',
      label: isAr ? 'جميع الخدمات (15)' : 'All 15 Services',
      sub: isAr ? 'ويب، جوال، بيانات، سحابة' : 'Web, Mobile, Data & Cloud',
    },
  ];

  return (
    <footer className="bft-footer" role="contentinfo">
      {/* Top Glowing Horizon Beam & Atmosphere */}
      <div className="bft-horizon" aria-hidden="true" />
      <div className="bft-atmosphere" aria-hidden="true">
        <div className="bft-glow bft-glow--1" />
        <div className="bft-glow bft-glow--2" />
        <div className="bft-grid" />
      </div>

      <div className="bft-container">
        {/* ── Executive Mini Conversion Strip ── */}
        <div className="bft-top-strip">
          <div className="bft-top-copy">
            <span className="bft-top-badge">
              <span className="bft-pulse-dot" aria-hidden="true" />
              <span>{isAr ? 'جاهزون لمناقشة مشروعك القادم' : 'Ready for your next build'}</span>
            </span>
            <p className="bft-top-text">
              {isAr
                ? 'حوّل فكرتك إلى خطة عمل تقنية واضحة خلال 48 ساعة عمل.'
                : 'Turn your project idea into a clear technical plan within 48 business hours.'}
            </p>
          </div>

          <div className="bft-top-actions">
            <a
              href="/start-project"
              onClick={(e) => handleLinkClick(e, '/start-project')}
              className="bft-btn-primary"
            >
              <Send size={14} strokeWidth={2.2} className="bhd-cta-icon" aria-hidden="true" />
              <span>{t('nav_cta')}</span>
            </a>

            <button
              type="button"
              className="bft-btn-glass"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('bias:open-assistant', {
                    detail: {
                      prompt: isAr
                        ? 'مرحباً، أريد مساعدة في اختيار الخدمة المناسبة لمشروعي من Bias.tech.'
                        : 'Hi, can you help me pick the right Bias.tech service for my project?',
                    },
                  }),
                )
              }
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{isAr ? 'المستشار الذكي' : 'AI Advisor'}</span>
            </button>
          </div>
        </div>

        {/* ── 4-Column Architectural Grid ── */}
        <div className="bft-grid-cols">
          {/* Col 1: Brand Identity */}
          <div className="bft-brand-col">
            <a
              href="/"
              className="bft-logo"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label={isAr ? 'WBias الرئيسية' : 'WBias Home'}
            >
              <span className="bhd-logo-mark">
                <img
                  src={`${import.meta.env.BASE_URL}logo-b.webp`}
                  alt=""
                  width={34}
                  height={34}
                  loading="lazy"
                  className="bhd-logo-img"
                />
              </span>
              <span className="bft-wordmark" dir="ltr">
                <strong>WBias</strong>
              </span>
            </a>

            <p className="bft-desc">{t('footer_desc')}</p>

            <div className="bft-tagline">
              {isAr ? 'حلول التقنية والذكاء الاصطناعي' : 'Enterprise Tech & AI Solutions'}
            </div>

            <button
              type="button"
              className="bft-lang-pill"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              aria-label={isAr ? 'Switch language to English' : 'التبديل إلى اللغة العربية'}
            >
              <Globe size={14} aria-hidden="true" />
              <span>{isAr ? 'العربية · English' : 'English · العربية'}</span>
            </button>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="bft-col">
            <h3 className="bft-col-title">{t('footer_quicklinks')}</h3>
            <ul className="bft-link-list">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLinkClick(e, link.path)}
                    className={`bft-link ${location === link.path ? 'is-active' : ''}`}
                    aria-current={location === link.path ? 'page' : undefined}
                  >
                    <span>{link.label}</span>
                    <ArrowIcon size={13} className="bft-link-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Ecosystem & Divisions */}
          <div className="bft-col">
            <h3 className="bft-col-title">
              {isAr ? 'المنظومة والأقسام' : 'Ecosystem'}
            </h3>
            <div className="bft-eco-list">
              {ecosystemLinks.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`bft-eco-card ${item.isMarketing ? 'is-marketing' : ''}`}
                >
                  <div className="bft-eco-head">
                    {item.isMarketing && <span className="bhd-mkt-dot" aria-hidden="true" />}
                    <strong>{item.label}</strong>
                  </div>
                  <small>{item.sub}</small>
                </a>
              ))}
            </div>
          </div>

          {/* Col 4: Direct Verified Contact Channels */}
          <div className="bft-col">
            <h3 className="bft-col-title">{t('footer_contact')}</h3>
            <div className="bft-contact-list">
              <div className="bft-contact-item">
                <a href="mailto:info@wbias.com" className="bft-contact-link">
                  <span className="bft-contact-icon" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <span className="bft-contact-body">
                    <small>{t('cc_email')}</small>
                    <strong dir="ltr">info@wbias.com</strong>
                  </span>
                </a>
                <button
                  type="button"
                  className="bft-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label={isAr ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                  title={isAr ? 'نسخ البريد' : 'Copy email'}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="bft-contact-item">
                <a
                  href="https://wa.me/201134223595"
                  target="_blank"
                  rel="noreferrer"
                  className="bft-contact-link"
                >
                  <span className="bft-contact-icon" aria-hidden="true">
                    <MessageCircle size={16} />
                  </span>
                  <span className="bft-contact-body">
                    <small>{t('cc_whatsapp')}</small>
                    <strong dir="ltr">+20 113 422 3595</strong>
                  </span>
                </a>
                <a
                  href="tel:+201134223595"
                  className="bft-copy-btn"
                  aria-label={isAr ? 'اتصال مباشر +20 113 422 3595' : 'Call +20 113 422 3595'}
                  title={isAr ? 'اتصال مباشر' : 'Call now'}
                >
                  <PhoneCall size={14} />
                </a>
              </div>

              <a
                href="https://github.com/hamo23bias-coder"
                target="_blank"
                rel="noreferrer"
                className="bft-contact-item bft-contact-link"
              >
                <span className="bft-contact-icon" aria-hidden="true">
                  <Code2 size={16} />
                </span>
                <span className="bft-contact-body">
                  <small>GitHub</small>
                  <strong dir="ltr">github.com/hamo23bias-coder</strong>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom Legal & Back-to-Top Bar ── */}
        <div className="bft-bottom-bar">
          <div className="bft-legal">
            <span>
              &copy; {year} {isAr ? 'بياس' : 'Bias'} — {t('footer_rights')}
            </span>
          </div>

          <motion.button
            type="button"
            className="bft-top-btn"
            onClick={scrollToTop}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE_PREMIUM }}
            aria-label={isAr ? 'العودة إلى أعلى الصفحة' : 'Back to top'}
          >
            <ArrowUp size={14} strokeWidth={2.3} aria-hidden="true" />
            <span>{isAr ? 'العودة للأعلى' : 'Back to top'}</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
