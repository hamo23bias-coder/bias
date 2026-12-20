import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export function Navbar() {
  const { t, lang, setLang, isRTL } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location, navigate] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (path: string) => {
    setMobileOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActive = (path: string) => location === path;

  return (
    <>
      <nav className={`b-nav${scrolled ? ' scrolled' : ''}${isRTL ? '' : ' ltr'}`} id="nav">
        <div className="b-nav-inner">
          <a className="b-logo" onClick={() => goto('/')} style={{ cursor: 'pointer' }}>
            <img className="b-logo-img" src={`${import.meta.env.BASE_URL}logo-b.webp`} alt="Bias logo" width={36} height={36} style={{ margin: 0, padding: 0, display: 'block', marginInlineEnd: '-8px' }} />
            <span style={{ margin: 0, padding: 0, lineHeight: 1 }}>{t('logo')}</span>
          </a>

          <ul className="b-nav-links">
            <li className="desktop-link">
              <span
                className={`b-nav-link${isActive('/') ? ' active' : ''}`}
                onClick={() => goto('/')}
              >
                {lang === 'ar' ? 'الرئيسية' : 'Home'}
              </span>
            </li>
            <li className="desktop-link">
              <span
                className={`b-nav-link${isActive('/services') ? ' active' : ''}`}
                onClick={() => goto('/services')}
              >
                {t('nav_services')}
              </span>
            </li>
            <li className="desktop-link">
              <span
                className={`b-nav-link${isActive('/ai-studio') ? ' active' : ''}`}
                onClick={() => goto('/ai-studio')}
              >
                {t('nav_ai')}
              </span>
            </li>
            <li className="desktop-link">
              <span
                className={`b-nav-link${location.startsWith('/marketing') ? ' active' : ''}`}
                onClick={() => goto('/marketing')}
                style={{ color: '#FF6B35', fontWeight: 700 }}
              >
                {t('nav_marketing')}
              </span>
            </li>
            <li className="desktop-link">
              <span
                className={`b-nav-link${isActive('/work') ? ' active' : ''}`}
                onClick={() => goto('/work')}
              >
                {t('nav_work')}
              </span>
            </li>
            <li>
              <span className="b-nav-cta" onClick={() => goto('/start-project')}>
                {t('nav_cta')}
              </span>
            </li>
            <li>
              <button
                className="b-lang-switch"
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              >
                <span style={{ fontSize: '0.85rem' }}>🌐</span>
                <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="b-mobile-menu-btn"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {mobileOpen && (
        <div className="b-mobile-drawer" dir={isRTL ? 'rtl' : 'ltr'}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontWeight: 800, color: '#f8fafc', fontSize: '1.1rem' }}>Bias.tech</span>
            <button
              type="button"
              className="b-mobile-menu-btn"
              onClick={() => setMobileOpen(false)}
              aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
            >
              <X size={18} />
            </button>
          </div>
          {[
            { path: '/', label: lang === 'ar' ? 'الرئيسية' : 'Home' },
            { path: '/services', label: t('nav_services') },
            { path: '/ai-studio', label: t('nav_ai') },
            { path: '/marketing', label: lang === 'ar' ? 'قسم التسويق (Bias Marketing)' : 'Bias Marketing', highlight: true },
            { path: '/work', label: t('nav_work') },
            { path: '/start-project', label: t('nav_cta') },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => goto(item.path)}
              style={{
                textAlign: isRTL ? 'right' : 'left',
                padding: '0.9rem 0.75rem',
                borderRadius: 10,
                border: item.highlight ? '1px solid rgba(255,107,53,0.45)' : '1px solid rgba(56,102,255,0.14)',
                background: item.highlight ? 'rgba(255,107,53,0.1)' : 'rgba(15,23,42,0.7)',
                color: item.highlight ? '#FF6B35' : '#f8fafc',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

