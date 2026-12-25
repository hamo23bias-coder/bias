import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Database,
  Layers,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM, MagneticButton, SpotlightCard } from '@/components/motion/MotionPrimitives';

interface TechBentoEcosystemProps {
  onOpenAiStudio: () => void;
  onOpenServices: () => void;
  onStartProject: () => void;
}

const ANALYTICS_BARS = [30, 44, 38, 58, 52, 70, 66, 82, 78, 95];

export function TechBentoEcosystem({
  onOpenAiStudio,
  onOpenServices,
  onStartProject,
}: TechBentoEcosystemProps) {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="bh-bento-grid">
      {/* 1. WIDE LIVE AI & RAG ARCHITECTURE PIPELINE */}
      <motion.div
        className="bh-bento-cell bh-bento-span-2"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bh-bento-card"
          spotlightColor="rgba(0, 210, 255, 0.16)"
          maxTilt={2}
        >
          <div className="bh-bento-top-row">
            <span className="bh-bento-kicker">
              <Bot size={15} />
              <span>{isAr ? 'معمارية حية: أنظمة RAG ووكلاء AI' : 'Live Architecture: RAG & AI Agents'}</span>
            </span>
            <span className="bh-bento-live-pill">
              <span className="bh-pulse-dot" />
              <span>WBIAS AI</span>
            </span>
          </div>

          <h3 className="bh-bento-title">
            {isAr
              ? 'حوّل بيانات شركتك إلى وكلاء ذكاء اصطناعي يعملون بدقة وأمان'
              : 'Turn Company Knowledge Into Accurate, Production-Ready AI Agents'}
          </h3>
          <p className="bh-bento-desc">
            {isAr
              ? 'نصمّم مسارات ذكاء اصطناعي كاملة من استيعاب المستندات والفهرسة المتجهية وحتى التكامل الفوري مع موقعك وواتساب وواجهات API.'
              : 'We engineer end-to-end AI pipelines—from document ingestion and vector indexing to live deployment across web, WhatsApp, and APIs.'}
          </p>

          <div className="bh-pipeline-track" aria-hidden="true">
            {[
              { icon: <Database size={16} />, label: isAr ? 'بياناتك' : 'Your Data' },
              { icon: <Layers size={16} />, label: isAr ? 'فهرسة RAG' : 'RAG Index' },
              { icon: <Sparkles size={16} />, label: isAr ? 'وكيل AI' : 'AI Agent' },
              { icon: <Workflow size={16} />, label: isAr ? 'API / ويب' : 'API / Web' },
            ].map((node, idx) => (
              <div key={idx} className="bh-pipeline-step">
                <motion.div
                  className="bh-pipeline-node"
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          borderColor: [
                            'rgba(56,102,255,0.2)',
                            'rgba(0,210,255,0.78)',
                            'rgba(56,102,255,0.2)',
                          ],
                          boxShadow: [
                            '0 0 0 rgba(0,210,255,0)',
                            '0 0 22px rgba(0,210,255,0.24)',
                            '0 0 0 rgba(0,210,255,0)',
                          ],
                        }
                  }
                  transition={{
                    duration: 3.6,
                    delay: idx * 0.78,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <span className="bh-pipeline-icon">{node.icon}</span>
                  <span className="bh-pipeline-label">{node.label}</span>
                </motion.div>
                {idx < 3 && (
                  <div className="bh-pipeline-connector">
                    <motion.span
                      className="bh-pipeline-pulse"
                      animate={
                        prefersReduced
                          ? undefined
                          : isRTL
                            ? { x: [18, -18], opacity: [0, 1, 0] }
                            : { x: [-18, 18], opacity: [0, 1, 0] }
                      }
                      transition={{
                        duration: 1.65,
                        delay: idx * 0.55,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bh-bento-actions">
            <MagneticButton>
              <button
                type="button"
                onClick={onOpenAiStudio}
                className="b-btn-main"
                style={{ padding: '0.78rem 1.4rem', fontSize: '0.88rem' }}
              >
                <span>{isAr ? 'استكشف WBIAS Studio' : 'Explore WBIAS Studio'}</span>
                <ArrowIcon size={16} />
              </button>
            </MagneticButton>
            <button
              type="button"
              onClick={onStartProject}
              className="b-btn-ghost"
              style={{ padding: '0.78rem 1.3rem', fontSize: '0.86rem' }}
            >
              {isAr ? 'اطلب نموذجاً مخصصاً' : 'Request Custom Build'}
            </button>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 2. DATA ANALYTICS & BI CARD */}
      <motion.div
        className="bh-bento-cell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bh-bento-card"
          spotlightColor="rgba(56, 102, 255, 0.18)"
          maxTilt={3}
        >
          <span className="bh-bento-kicker">
            <Activity size={15} />
            <span>{isAr ? 'تحليل البيانات وذكاء الأعمال' : 'Analytics & BI'}</span>
          </span>
          <h3 className="bh-bento-title-sm">
            {isAr ? 'لوحات مؤشرات واضحة لدعم قراراتك في الوقت الفعلي' : 'Real-Time KPI Dashboards Built for Decisions'}
          </h3>
          <p className="bh-bento-desc-sm">
            {isAr
              ? 'نربط مصادر البيانات المتفرقة في لوحة موحّدة وتقارير تنفيذية آلية.'
              : 'Unifying fragmented data sources into clear executive views and automated reporting.'}
          </p>

          <div className="bh-mini-bars" aria-hidden="true">
            {ANALYTICS_BARS.map((h, i) => (
              <motion.div
                key={i}
                className={`bh-mini-bar ${i >= 7 ? 'is-peak' : ''}`}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: i * 0.045, ease: EASE_PREMIUM }}
              />
            ))}
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 3. SYSTEM SCALABILITY CURVE CARD */}
      <motion.div
        className="bh-bento-cell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.12, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bh-bento-card"
          spotlightColor="rgba(0, 210, 255, 0.16)"
          maxTilt={3}
        >
          <span className="bh-bento-kicker">
            <Cpu size={15} />
            <span>{isAr ? 'أداء وقابلية للتوسع' : 'Cloud & Scalability'}</span>
          </span>
          <h3 className="bh-bento-title-sm">
            {isAr ? 'بنية برمجية متينة تنمو بسلاسة مع حجم عملائك' : 'Clean Architecture Engineered to Scale'}
          </h3>

          <div className="bh-curve-box" aria-hidden="true">
            <svg viewBox="0 0 260 92" fill="none" className="bh-curve-svg">
              <defs>
                <linearGradient id="bhCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#3866ff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="bhCurveStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3866ff" />
                  <stop offset="100%" stopColor="#00d2ff" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 4 84 C 55 78, 92 64, 134 48 C 176 32, 208 16, 256 8 L 256 88 L 4 88 Z"
                fill="url(#bhCurveFill)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.25 }}
              />
              <motion.path
                d="M 4 84 C 55 78, 92 64, 134 48 C 176 32, 208 16, 256 8"
                stroke="url(#bhCurveStroke)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.15, ease: EASE_PREMIUM }}
              />
              <motion.circle
                cx="252"
                cy="9"
                r="5"
                fill="#00d2ff"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 1.05 }}
              />
            </svg>
          </div>
          <p className="bh-bento-note">
            {isAr ? '* رسم توضيحي لمنهجية التوسع الهندسي' : '* Illustrative architectural scaling profile'}
          </p>
        </SpotlightCard>
      </motion.div>

      {/* 4. FULL-STACK STACKED LAYERS CARD */}
      <motion.div
        className="bh-bento-cell bh-bento-span-2"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.16, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bh-bento-card bh-bento-split"
          spotlightColor="rgba(56, 102, 255, 0.16)"
          maxTilt={2}
        >
          <div>
            <span className="bh-bento-kicker">
              <Code2 size={15} />
              <span>{isAr ? 'تطوير متكامل تحت سقف واحد' : 'End-to-End Engineering'}</span>
            </span>
            <h3 className="bh-bento-title">
              {isAr
                ? 'من تطبيقات الويب والموبايل وحتى الأتمتة والسحابة'
                : 'Web Platforms, Mobile Apps, Data & Automation in Sync'}
            </h3>
            <p className="bh-bento-desc">
              {isAr
                ? 'نُسلّم منتجات جاهزة للإنتاج بأحدث التقنيات (React, TypeScript, Node.js, Flutter, Python, PostgreSQL) بأمان عالٍ وأداء متميز.'
                : 'Production-grade software built with modern stacks (React, TypeScript, Node.js, Flutter, Python, PostgreSQL), hardened for security and speed.'}
            </p>
            <div style={{ marginTop: '1.15rem' }}>
              <button
                type="button"
                onClick={onOpenServices}
                className="b-btn-ghost"
                style={{ padding: '0.68rem 1.25rem', fontSize: '0.84rem' }}
              >
                <span>{isAr ? 'تصفح جميع الخدمات (15)' : 'Browse All 15 Services'}</span>
                <ArrowIcon size={15} />
              </button>
            </div>
          </div>

          <div className="bh-stack-fan" aria-hidden="true">
            <div className="bh-fan-card bh-fan-card--back">
              <Database size={14} />
              <span>{isAr ? 'الخلفية وقواعد البيانات' : 'Backend & Cloud'}</span>
            </div>
            <div className="bh-fan-card bh-fan-card--mid">
              <Smartphone size={14} />
              <span>{isAr ? 'تطبيقات Flutter' : 'Flutter Mobile'}</span>
            </div>
            <div className="bh-fan-card bh-fan-card--front">
              <div className="bh-fan-accent" />
              <strong>{isAr ? 'منصة ويب + ذكاء اصطناعي' : 'Web Platform + AI'}</strong>
              <small>{isAr ? 'تصميم، برمجة، ونشر موحّد' : 'Design, engineering & launch'}</small>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}
