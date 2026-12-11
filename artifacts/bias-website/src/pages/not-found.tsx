import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';

export default function NotFound() {
  const { lang } = useI18n();
  const [, navigate] = useLocation();

  return (
    <Layout>
      <section className="b-section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: 'var(--navy-900)' }}>
        <div>
          <div style={{ fontSize: '6rem', fontWeight: 900, background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, marginBottom: '1.5rem' }}>404</div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-bright)', marginBottom: '1rem' }}>
            {lang === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
          </h1>
          <p style={{ color: 'var(--muted-light)', marginBottom: '2rem' }}>
            {lang === 'ar' ? 'الصفحة التي تبحث عنها غير موجودة.' : 'The page you are looking for does not exist.'}
          </p>
          <button className="b-btn-main" onClick={() => navigate('/')}>
            {lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
          </button>
        </div>
      </section>
    </Layout>
  );
}
