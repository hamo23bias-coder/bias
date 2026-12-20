import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';
import { EASE_PREMIUM, SpotlightCard } from '@/components/motion/MotionPrimitives';

const allServices = [
  {
    num: '01',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.1-.4 2.1-1.1 2.9L12 12l-2.9-3.1A4 4 0 0 1 12 2z"/><path d="M12 12l-2.9 3.1A4 4 0 0 0 12 22a4 4 0 0 0 2.9-6.9L12 12z"/></svg>,
    nameKey: 'svc1_name' as const, toolsKey: 'svc1_tools' as const, pctKey: 'svc1_pct' as const, pct: 0.95,
  },
  {
    num: '02',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    nameKey: 'svc2_name' as const, toolsKey: 'svc2_tools' as const, pctKey: 'svc2_pct' as const, pct: 0.90,
  },
  {
    num: '03',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>,
    nameKey: 'svc3_name' as const, toolsKey: 'svc3_tools' as const, pctKey: 'svc3_pct' as const, pct: 0.95,
  },
  {
    num: '04',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
    nameKey: 'svc4_name' as const, toolsKey: 'svc4_tools' as const, pctKey: 'svc4_pct' as const, pct: 0.88,
  },
  {
    num: '05',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    nameKey: 'svc5_name' as const, toolsKey: 'svc5_tools' as const, pctKey: 'svc5_pct' as const, pct: 0.92,
  },
  {
    num: '06',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    nameKey: 'svc6_name' as const, toolsKey: 'svc6_tools' as const, pctKey: 'svc6_pct' as const, pct: 0.88,
  },
  {
    num: '07',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    nameKey: 'svc7_name' as const, toolsKey: 'svc7_tools' as const, pctKey: 'svc7_pct' as const, pct: 0.85,
  },
  {
    num: '08',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    nameKey: 'svc8_name' as const, toolsKey: 'svc8_tools' as const, pctKey: 'svc8_pct' as const, pct: 0.80,
  },
  {
    num: '09',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>,
    nameKey: 'svc9_name' as const, toolsKey: 'svc9_tools' as const, pctKey: 'svc9_pct' as const, pct: 0.90,
  },
  {
    num: '10',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>,
    nameKey: 'svc10_name' as const, toolsKey: 'svc10_tools' as const, pctKey: 'svc10_pct' as const, pct: 0.88,
  },
  {
    num: '11',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
    nameKey: 'svc11_name' as const, toolsKey: 'svc11_tools' as const, pctKey: 'svc11_pct' as const, pct: 0.90,
  },
  {
    num: '12',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    nameKey: 'svc12_name' as const, toolsKey: 'svc12_tools' as const, pctKey: 'svc12_pct' as const, pct: 0.85,
  },
  {
    num: '13',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    nameKey: 'svc13_name' as const, toolsKey: 'svc13_tools' as const, pctKey: 'svc13_pct' as const, pct: 0.92,
  },
  {
    num: '14',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
    nameKey: 'svc14_name' as const, toolsKey: 'svc14_tools' as const, pctKey: 'svc14_pct' as const, pct: 0.90,
  },
  {
    num: '15',
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
    nameKey: 'svc15_name' as const, toolsKey: 'svc15_tools' as const, pctKey: 'svc15_pct' as const, pct: 0.93,
  },
];

export default function Services() {
  const { t, lang } = useI18n();
  const [, navigate] = useLocation();

  return (
    <Layout>
      <section className="b-section" style={{ background: 'var(--navy-800)', paddingTop: '10rem' }}>
        <div className="b-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          >
            <div className="b-sec-eyebrow">{t('svc_eyebrow')}</div>
            <h2 className="b-sec-title b-grad-text">{t('svc_title')}</h2>
            <p className="b-sec-subtitle">{t('svc_subtitle')}</p>
          </motion.div>

          <div className="b-svc-grid">
            {allServices.map((svc, i) => (
              <motion.div
                key={svc.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: (i % 3) * 0.07, ease: EASE_PREMIUM }}
              >
                <SpotlightCard className="b-svc-card" spotlightColor="rgba(56, 102, 255, 0.18)" maxTilt={4}>
                  <div className="b-svc-num">{svc.num}</div>
                  <div className="b-svc-icon">{svc.icon}</div>
                  <div className="b-svc-name">{t(svc.nameKey)}</div>
                  <div className="b-svc-tools">{t(svc.toolsKey)}</div>
                  <div className="b-svc-bar-track">
                    <motion.div
                      className="b-svc-bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${svc.pct * 100}%` }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.85, delay: 0.12, ease: EASE_PREMIUM }}
                    />
                  </div>
                  <div className="b-svc-pct">{t(svc.pctKey)}</div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* ── BIAS MARKETING CROSS-DIVISION CALLOUT ── */}
          <SpotlightCard
            spotlightColor="rgba(255, 107, 53, 0.16)"
            maxTilt={2}
            style={{
              marginTop: '3.5rem',
              background: '#171717',
              border: '1px solid rgba(255, 107, 53, 0.4)',
              borderRadius: 20,
              padding: '2rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.12em', color: '#FF6B35', marginBottom: '0.4rem' }}>
                BIAS / MARKETING
              </div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#F5F5F5', marginBottom: '0.45rem' }}>
                {lang === 'ar'
                  ? 'هل تبحث عن نمو تسويقي ومحتوى وإعلانات ممولة لمنتجك التقني؟'
                  : 'Looking for Growth, Content, SEO & Paid Acquisition for Your Product?'}
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#C8C8C8', lineHeight: 1.75 }}>
                {lang === 'ar'
                  ? 'تصفح 12 خدمة تسويقية متخصصة ضمن قسم Bias Marketing — مبنية لتتكامل مع مشاريع الويب والذكاء الاصطناعي.'
                  : 'Explore 12 dedicated digital marketing services inside Bias Marketing—engineered to pair with web builds and AI automation.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigate('/marketing');
                window.scrollTo({ top: 0 });
              }}
              style={{
                backgroundColor: '#FF6B35',
                color: '#171717',
                fontWeight: 800,
                fontSize: '0.9rem',
                padding: '0.85rem 1.6rem',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                flexShrink: 0,
              }}
            >
              {lang === 'ar' ? 'دخول قسم Bias Marketing' : 'Explore Bias Marketing'}
            </button>
          </SpotlightCard>

          <div style={{ marginTop: '5rem', textAlign: 'center' }}>
            <div className="b-sec-eyebrow" style={{ justifyContent: 'center' }}>
              {t('contact_eyebrow')}
            </div>
            <h3 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: 'var(--text-bright)', marginBottom: '1.5rem', letterSpacing: '-0.03em' }}>
              {t('contact_title')}
            </h3>
            <button className="b-btn-main" onClick={() => navigate('/start-project')}>
              {t('nav_cta')}
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
