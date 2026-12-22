import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';
import { KineticTicker } from '@/components/motion/MotionPrimitives';
import { HomeHeroSection } from '@/components/home/HomeHeroSection';
import {
  HomeMetricsRibbon,
  HomeServicesShowcase,
  HomeTelemetrySection,
} from '@/components/home/HomeShowcaseSections';
import { TechBentoEcosystem } from '@/components/home/TechBentoEcosystem';
import { ProjectPathFinder } from '@/components/home/ProjectPathFinder';
import { StickyEngineeringProcess } from '@/components/home/StickyEngineeringProcess';
import {
  HomeSelectedWork,
  HomeCompanyManifesto,
  HomeTrustStandards,
  HomeMarketingBridge,
  HomeFinaleCTA,
} from '@/components/home/HomeNarrativeSections';

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

const techTickerItems = [
  'React', 'TypeScript', 'Node.js', 'Python', 'LLM / RAG', 'AI Agents',
  'Flutter', 'Next.js', 'PostgreSQL', 'FastAPI', 'Power BI', 'n8n Automation',
];

export default function Home() {
  const { lang } = useI18n();
  const [, navigate] = useLocation();
  const go = (path: string) => navigate(path);

  return (
    <Layout>
      {/* ── HERO (Approved Flagship Design — Untouched) ── */}
      <HomeHeroSection onNavigate={go} />

      {/* ── KINETIC TECH TICKER ── */}
      <div className="bhs-ticker-wrap">
        <KineticTicker items={techTickerItems} variant="tech" speedSeconds={30} />
      </div>

      {/* ── COMPACT GLASS METRICS RIBBON ── */}
      <HomeMetricsRibbon />

      {/* ── CORE CAPABILITIES SHOWCASE ── */}
      <HomeServicesShowcase onNavigate={go} />

      {/* ── GLASS TELEMETRY & DELIVERY PROFILE ── */}
      <HomeTelemetrySection />

      {/* ── ENGINEERING BENTO ECOSYSTEM (User Favorite #1 — Concept & Overlapping Fan Preserved) ── */}
      <section className="bhs-section bhs-section--ecosystem">
        <div className="bhs-bg-glow bhs-bg-glow--center" aria-hidden="true" />
        <div className="bhs-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            className="bhs-head-copy"
            style={{ maxWidth: 740, marginBottom: '2.5rem' }}
          >
            <div className="bhs-eyebrow">
              <span className="bhs-eyebrow-dot" />
              <span>{lang === 'ar' ? 'منظومة Bias.tech الهندسية' : 'The Bias.tech Ecosystem'}</span>
            </div>
            <h2 className="bhs-title bhs-title-grad">
              {lang === 'ar'
                ? 'هندسة برمجية وذكاء اصطناعي يعملان كمنظومة واحدة'
                : 'Engineering, Data & AI Built as One Connected System'}
            </h2>
            <p className="bhs-subtitle" style={{ marginBottom: 0 }}>
              {lang === 'ar'
                ? 'من وكلاء الذكاء الاصطناعي ولوحات التحليلات إلى منصات الويب وتطبيقات الجوال الجاهزة للتوسع.'
                : 'From production AI agents and analytics dashboards to scalable web and mobile software.'}
            </p>
          </motion.div>

          <TechBentoEcosystem
            onOpenAiStudio={() => {
              go('/ai-studio');
              window.scrollTo({ top: 0 });
            }}
            onOpenServices={() => {
              go('/services');
              window.scrollTo({ top: 0 });
            }}
            onStartProject={() => {
              go('/start-project');
              window.scrollTo({ top: 0 });
            }}
          />
        </div>
      </section>

      {/* ── INTERACTIVE PROJECT PATH FINDER ── */}
      <section className="bhs-section bhs-section--finder">
        <div className="bhs-container">
          <ProjectPathFinder onNavigate={go} />
        </div>
      </section>

      {/* ── STICKY SCROLL ENGINEERING PROCESS (User Favorite #2 — Concept & Overlapping Cards Preserved) ── */}
      <section className="bhs-section bhs-section--process">
        <div className="bhs-bg-glow bhs-bg-glow--start" aria-hidden="true" />
        <div className="bhs-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            className="bhs-head-copy"
            style={{ maxWidth: 700, marginBottom: '2.75rem' }}
          >
            <div className="bhs-eyebrow">
              <span className="bhs-eyebrow-dot" />
              <span>{lang === 'ar' ? 'منهجية التنفيذ' : 'How We Build'}</span>
            </div>
            <h2 className="bhs-title bhs-title-grad">
              {lang === 'ar'
                ? 'من الفكرة إلى الإطلاق الرسمي في 4 مراحل واضحة'
                : 'From First Discovery Call to Production Launch in 4 Phases'}
            </h2>
          </motion.div>

          <StickyEngineeringProcess />
        </div>
      </section>

      {/* ── SELECTED PROJECTS SHOWCASE ── */}
      <HomeSelectedWork onNavigate={go} />

      {/* ── COMPANY MANIFESTO & VALUES ── */}
      <HomeCompanyManifesto />

      {/* ── TRUST & ENGINEERING STANDARDS ── */}
      <HomeTrustStandards />

      {/* ── BIAS MARKETING DIVISION BRIDGE ── */}
      <HomeMarketingBridge onNavigate={go} />

      {/* ── CINEMATIC FINALE CTA ── */}
      <HomeFinaleCTA onNavigate={go} />
    </Layout>
  );
}
