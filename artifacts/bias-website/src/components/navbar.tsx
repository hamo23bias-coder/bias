import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { useI18n } from '@/lib/i18n';

export function Navbar() {
  const { t, lang, setLang, isRTL } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [location, navigate] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (path: string) => { navigate(path); };

  const isActive = (path: string) => location === path;

  return (
    <nav className={`b-nav${scrolled ? ' scrolled' : ''}${isRTL ? '' : ' ltr'}`} id="nav">
      <div className="b-nav-inner">
        <a className="b-logo" onClick={() => goto('/')} style={{ cursor: 'pointer' }}>
          <img className="b-logo-img" src={`${import.meta.env.BASE_URL}logo-b.png`} alt="Bias logo" style={{ margin: 0, padding: 0, display: 'block', marginInlineEnd: '-8px' }} />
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
        </ul>
      </div>
    </nav>
  );
}
