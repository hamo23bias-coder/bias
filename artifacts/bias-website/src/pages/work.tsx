import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';
import { EASE_PREMIUM, SpotlightCard } from '@/components/motion/MotionPrimitives';

const FALLBACK_PROJECTS = [
  {
    id: '1', title_ar: 'مساعد مبيعات بالذكاء الاصطناعي', title_en: 'AI Sales Assistant',
    desc_ar: 'وكيل ذكاء اصطناعي يؤهل العملاء المحتملين، يجيب على أسئلة المنتج ويحجز الاجتماعات بشكل مستقل عبر WhatsApp والويب.',
    desc_en: 'An intelligent AI agent that qualifies leads, answers product questions, and books meetings autonomously across WhatsApp and web chat.',
    category: 'AI Agents', tags: ['AI', 'LLM', 'Automation', 'Sales'], year: 2025, featured: true,
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4c0 1.1-.4 2.1-1.1 2.9L12 12l-2.9-3.1A4 4 0 0 1 12 2z"/><path d="M12 12l-2.9 3.1A4 4 0 0 0 12 22a4 4 0 0 0 2.9-6.9L12 12z"/></svg>,
  },
  {
    id: '2', title_ar: 'لوحة تحليلات البيانات', title_en: 'Data Analytics Dashboard',
    desc_ar: 'منصة ذكاء أعمال متكاملة مع تتبع KPI في الوقت الفعلي، توقعات تنبؤية وتقارير أسبوعية تلقائية لسلسلة تجزئة إقليمية.',
    desc_en: 'End-to-end business intelligence platform with real-time KPI tracking, predictive forecasting, and automated weekly reports for a regional retail chain.',
    category: 'Data Analytics', tags: ['Power BI', 'Python', 'ETL', 'PostgreSQL'], year: 2025, featured: true,
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  },
  {
    id: '3', title_ar: 'منصة التجارة الإلكترونية', title_en: 'E-Commerce Platform',
    desc_ar: 'سوق B2C كامل مع إدارة مخزون وتكامل بوابة دفع وتطبيق جوال — يتعامل مع أكثر من 10,000 معاملة شهرياً.',
    desc_en: 'Full-stack B2C marketplace with inventory management, payment gateway integration, and mobile app — handling 10K+ transactions monthly.',
    category: 'Web Applications', tags: ['React', 'Node.js', 'Stripe', 'Mobile'], year: 2024, featured: true,
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>,
  },
  {
    id: '4', title_ar: 'نظام أتمتة الموارد البشرية', title_en: 'HR Automation System',
    desc_ar: 'وحدة ERP مخصصة تؤتمت الإعداد الوظيفي، معالجة كشوف المرتبات، وإدارة الإجازات — تقليل عبء العمل بنسبة 60%.',
    desc_en: 'Custom ERP module that automates onboarding, payroll processing, and leave management — reducing HR workload by 60%.',
    category: 'Business Automation', tags: ['Automation', 'ERP', 'Node.js', 'PostgreSQL'], year: 2024, featured: false,
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  },
  {
    id: '5', title_ar: 'وكيل ذكاء المستندات', title_en: 'Document Intelligence Agent',
    desc_ar: 'نظام AI مدعوم بـ RAG يقرأ ويلخص ويجيب على أسئلة من أرشيف قانوني ضخم باللغتين العربية والإنجليزية.',
    desc_en: 'RAG-powered AI system that reads, summarizes, and answers questions from a 50,000-document legal archive in Arabic and English.',
    category: 'AI Solutions', tags: ['RAG', 'LLM', 'Arabic NLP', 'Vector DB'], year: 2024, featured: false,
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  },
  {
    id: '6', title_ar: 'تطبيق البنك الجوال', title_en: 'Mobile Banking App',
    desc_ar: 'مصاحب بنكي لـ iOS وAndroid مع مصادقة بيومترية، تحويلات فورية وتحليلات إنفاق — 4.8 نجوم على متجري التطبيقات.',
    desc_en: 'iOS & Android banking companion with biometric auth, instant transfers, and spending analytics — 4.8 stars on both app stores.',
    category: 'Mobile Applications', tags: ['Flutter', 'iOS', 'Android', 'FinTech'], year: 2023, featured: false,
    icon: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  },
];

const CATEGORIES = ['All', 'AI Agents', 'AI Solutions', 'Web Applications', 'Mobile Applications', 'Data Analytics', 'Business Automation'];

const CATEGORY_AR: Record<string, string> = {
  'All': 'الكل',
  'AI Agents': 'وكلاء AI',
  'AI Solutions': 'حلول AI',
  'Web Applications': 'تطبيقات الويب',
  'Mobile Applications': 'تطبيقات الجوال',
  'Data Analytics': 'تحليل البيانات',
  'Business Automation': 'أتمتة الأعمال',
};

export default function Work() {
  const { t, lang } = useI18n();
  const [, navigate] = useLocation();
  const [activeFilter, setActiveFilter] = useState('All');
  const isAr = lang === 'ar';

  const projects = FALLBACK_PROJECTS;

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  const filterLabel = (cat: string) => isAr ? (CATEGORY_AR[cat] ?? cat) : cat;

  return (
    <Layout>
      <section className="b-section" style={{ background: 'var(--navy-900)', paddingTop: '10rem' }}>
        <div className="b-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          >
            <div className="b-sec-eyebrow">{t('work_eyebrow')}</div>
            <h1 className="b-sec-title"><span className="b-grad-text">{t('work_title')}</span></h1>
            <p className="b-sec-subtitle">{t('work_subtitle')}</p>
          </motion.div>

          {/* Filter bar */}
          <div className="b-filter-bar">
            {CATEGORIES.map(cat => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.96 }}
                className={`b-filter-btn${activeFilter === cat ? ' active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {filterLabel(cat)}
              </motion.button>
            ))}
          </div>

          {/* Case grid */}
          <motion.div layout className="b-case-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.2), ease: EASE_PREMIUM }}
                >
                  <SpotlightCard className="b-case-card" spotlightColor="rgba(0, 210, 255, 0.16)" maxTilt={4} style={{ height: '100%' }}>
                    <div className="b-case-thumb">
                      <div className="b-thumb-pattern" />
                      <div className="b-thumb-glow" />
                      {project.icon}
                      {project.featured && (
                        <div style={{
                          position: 'absolute', top: 12, insetInlineEnd: 12,
                          background: 'var(--accent-gradient)',
                          padding: '0.15rem 0.5rem',
                          borderRadius: 'var(--radius-old-sm)',
                          fontSize: '0.58rem', fontWeight: 700, color: '#fff',
                          letterSpacing: '0.06em',
                        }}>
                          {isAr ? 'مميز' : 'FEATURED'}
                        </div>
                      )}
                    </div>
                    <div className="b-case-body">
                      <div className="b-case-tags">
                        {project.tags.map((tag: string) => (
                          <span key={tag} className="b-case-tag">{tag}</span>
                        ))}
                      </div>
                      <div className="b-case-name">{isAr ? project.title_ar : project.title_en}</div>
                      <div className="b-case-desc">{isAr ? project.desc_ar : project.desc_en}</div>
                      <div style={{ marginTop: '0.8rem', fontSize: '0.65rem', color: 'var(--muted-color)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        {isAr ? (CATEGORY_AR[project.category] ?? project.category) : project.category} · {project.year}
                      </div>
                      <div className="b-case-footer">
                        <span className="b-case-link" onClick={() => navigate('/start-project')}>{t('case_view')}</span>
                        <span className="b-case-link" onClick={() => navigate('/services')}>{t('case_tech')}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: '5rem' }}>
            <h3 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 900, color: 'var(--text-bright)', marginBottom: '1.2rem', letterSpacing: '-0.03em' }}>
              {isAr ? 'مشروعكم القادم هنا' : 'Your Next Project Starts Here'}
            </h3>
            <div style={{ display: 'flex', gap: '0.9rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="b-btn-main" onClick={() => navigate('/start-project')}>
                {t('nav_cta')}
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate('/marketing');
                  window.scrollTo({ top: 0 });
                }}
                style={{
                  backgroundColor: '#171717',
                  color: '#FF6B35',
                  border: '1px solid rgba(255, 107, 53, 0.45)',
                  borderRadius: 'var(--radius-old-md)',
                  padding: '0.85rem 1.7rem',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {isAr ? 'استكشف قسم التسويق (Bias Marketing)' : 'Explore Bias Marketing'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
