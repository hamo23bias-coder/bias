import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useI18n } from '@/lib/i18n';
import { useLocation } from 'wouter';
import { AiStudioHero } from '@/components/ai/AiStudioHero';
import { AiArchitectureWorkbench } from '@/components/ai/AiArchitectureWorkbench';
import {
  AiDeliveryRail,
  AiFinaleCTA,
  AiLiveLaunchpad,
  AiStackMatrix,
} from '@/components/ai/AiStudioSections';

export default function AiStudio() {
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const [, navigate] = useLocation();
  const workbenchRef = useRef<HTMLElement>(null);

  const scrollToWorkbench = () => {
    workbenchRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <Layout>
      {/* ── NEURAL COMMAND HERO ── */}
      <AiStudioHero
        onExploreWorkbench={scrollToWorkbench}
        onStartProject={() => {
          navigate('/start-project');
          window.scrollTo({ top: 0 });
        }}
      />

      {/* ── INTERACTIVE AI ARCHITECTURE WORKBENCH ── */}
      <section ref={workbenchRef} id="workbench" className="bai-section bai-section--workbench">
        <div className="bai-bg-orb bai-bg-orb--start" aria-hidden="true" />
        <div className="bai-bg-orb bai-bg-orb--end" aria-hidden="true" />
        <div className="bai-container">
          <div className="bai-head-copy" style={{ marginBottom: '2rem' }}>
            <div className="bai-eyebrow">
              <span className="bai-pulse-dot" />
              <span>{isAr ? 'قدراتنا في الذكاء الاصطناعي' : 'AI Engineering Workbench'}</span>
            </div>
            <h2 className="bai-section-title bai-title-grad">
              {isAr ? 'ما نبنيه لكم داخل Bias AI Studio' : 'What We Engineer Inside Bias AI Studio'}
            </h2>
            <p className="bai-section-sub">
              {isAr
                ? 'استعرض معمارية كل قدرة، مسار المعالجة الهندسي، والتقنيات المستخدمة ثم ناقشها مباشرةً مع مستشار Bias الذكي.'
                : 'Explore each AI system architecture, live signal pipeline, and stack—then launch the live advisor to scope your build.'}
            </p>
          </div>

          <AiArchitectureWorkbench />
        </div>
      </section>

      {/* ── ONE-CLICK LIVE ADVISOR LAUNCHPAD ── */}
      <AiLiveLaunchpad />

      {/* ── AI TECH STACK MATRIX & VERIFIED METRICS ── */}
      <AiStackMatrix />

      {/* ── 4-STAGE NEURAL DELIVERY BLUEPRINT ── */}
      <AiDeliveryRail />

      {/* ── FUTURISTIC AI FINALE CTA ── */}
      <AiFinaleCTA onNavigate={(path) => navigate(path)} />
    </Layout>
  );
}
