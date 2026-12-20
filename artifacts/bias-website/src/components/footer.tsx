import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';

export function Footer() {
  const { t, lang } = useI18n();
  const [, navigate] = useLocation();
  const year = new Date().getFullYear();

  return (
    <footer className="b-footer">
      <div className="b-footer-inner">
        <div>
          <div className="b-footer-logo">
            <img src={`${import.meta.env.BASE_URL}logo-b.webp`} alt="Bias" width={36} height={36} loading="lazy" className="b-logo-img" style={{ marginInlineEnd: '-8px' }} />
            <span>ias</span>
          </div>
          <p className="b-footer-desc">{t('footer_desc')}</p>
        </div>

        <div className="b-footer-links">
          <h4>{t('footer_quicklinks')}</h4>
          <ul>
            <li><a onClick={() => navigate('/')}>{lang === 'ar' ? 'الرئيسية' : 'Home'}</a></li>
            <li><a onClick={() => navigate('/services')}>{t('nav_services')}</a></li>
            <li><a onClick={() => navigate('/ai-studio')}>{t('nav_ai')}</a></li>
            <li><a onClick={() => { navigate('/marketing'); window.scrollTo({ top: 0 }); }} style={{ color: '#FF6B35', fontWeight: 700 }}>{lang === 'ar' ? 'بياس ماركتنج (التسويق)' : 'Bias Marketing'}</a></li>
            <li><a onClick={() => navigate('/work')}>{t('nav_work')}</a></li>
            <li><a onClick={() => navigate('/start-project')}>{t('nav_cta')}</a></li>
          </ul>
        </div>

        <div className="b-footer-legal">
          <div className="copyright">
            &copy; {year} {lang === 'ar' ? 'بياس' : 'Bias'} — {t('footer_rights')}
          </div>
          <div>{lang === 'ar' ? 'حلول التقنية والذكاء الاصطناعي' : 'Enterprise Tech & AI Solutions'}</div>
          <div style={{ marginTop: '0.8rem' }}>
            <a href="mailto:hamo23bias@gmail.com" style={{ color: 'var(--neon-cyan-light)', textDecoration: 'none', fontSize: '0.78rem' }}>
              hamo23bias@gmail.com
            </a>
          </div>
          <div style={{ marginTop: '0.3rem' }}>
            <a href="https://wa.me/249914700024" target="_blank" rel="noreferrer" style={{ color: 'var(--muted-light)', textDecoration: 'none', fontSize: '0.78rem' }}>
              +249 914 700 024
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
