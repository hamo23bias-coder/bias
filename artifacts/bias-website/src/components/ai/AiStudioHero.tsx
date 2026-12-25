import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  Bot,
  Cpu,
  Database,
  Languages,
  Send,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  EASE_PREMIUM,
  MagneticButton,
  MaskedRevealText,
} from '@/components/motion/MotionPrimitives';
import { openBiasAssistant } from './aiStudioData';

interface AiStudioHeroProps {
  onExploreWorkbench: () => void;
  onStartProject: () => void;
}

export function AiStudioHero({ onExploreWorkbench, onStartProject }: AiStudioHeroProps) {
  const { t, lang } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();

  const orbChips = [
    {
      id: 'agents',
      posClass: 'bai-orb-chip--tl',
      icon: <Bot size={14} />,
      label: isAr ? 'وكلاء AI مستقلون' : 'Autonomous Agents',
      prompt: isAr
        ? 'أريد بناء وكيل AI مستقل ينفذ مهام متعددة الخطوات لشركتي.'
        : 'I want to build an autonomous AI agent for multi-step workflows.',
      duration: 5.2,
    },
    {
      id: 'rag',
      posClass: 'bai-orb-chip--tr',
      icon: <Database size={14} />,
      label: isAr ? 'أنظمة RAG الموثّقة' : 'Verified RAG',
      prompt: isAr
        ? 'كيف نبني نظام RAG للبحث في مستنداتنا بدقة عالية؟'
        : 'How can we build a verified RAG search system over our documents?',
      duration: 6.1,
    },
    {
      id: 'nlp',
      posClass: 'bai-orb-chip--bl',
      icon: <Languages size={14} />,
      label: isAr ? 'معالجة اللغة العربية' : 'Arabic NLP',
      prompt: isAr
        ? 'أريد حلول معالجة لغة عربية (NLP) لتحليل النصوص واستخراج الكيانات.'
        : 'I need Arabic NLP solutions for analysis and entity extraction.',
      duration: 5.7,
    },
  ];

  return (
    <section className="bai-hero" aria-label={t('ai_eyebrow')}>
      {/* Futuristic Neural Grid & Ambient Streaks */}
      <div className="bai-hero-bg" aria-hidden="true">
        <div className="bai-beam bai-beam--1" />
        <div className="bai-beam bai-beam--2" />
        <div className="bai-aura bai-aura--core" />
        <div className="bai-aura bai-aura--side" />
        <div className="bai-matrix-bg" />
      </div>

      <div className="bai-container">
        <div className="bai-hero-layout">
          {/* ── COPY COLUMN ── */}
          <motion.div
            className="bai-hero-copy"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
          >
            <div className="bai-eyebrow">
              <span className="bai-pulse-dot" />
              <span>
                {isAr
                  ? 'WBIAS Studio — مختبر WBIAS Labs لهندسة الذكاء الاصطناعي'
                  : 'WBIAS Studio — WBIAS Labs Neural Engineering'}
              </span>
            </div>

            <h1 className="bai-hero-title">
              <MaskedRevealText as="span" delay={0.05}>
                {isAr ? 'مستقبل' : 'The Future'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.13}>
                {isAr ? 'التقنية الذكية' : 'of Applied AI'}
              </MaskedRevealText>
              <br />
              <MaskedRevealText as="span" delay={0.21}>
                <span className="bai-title-accent">
                  {isAr ? 'يبدأ من هنا.' : 'Starts Here.'}
                </span>
              </MaskedRevealText>
            </h1>

            <p className="bai-hero-desc">
              {isAr
                ? 'نبني حلول ذكاء اصطناعي مخصصة من الصفر — من وكلاء AI المستقلين وأنظمة RAG المتقدمة إلى تخصيص النماذج اللغوية ومعالجة اللغة العربية، جاهزة للإنتاج والتكامل مع أنظمتكم.'
                : 'We engineer custom AI systems from scratch — autonomous agents, advanced RAG retrieval, fine-tuned LLMs, and Arabic NLP built for production integration.'}
            </p>

            <div className="bai-hero-actions">
              <MagneticButton>
                <button
                  type="button"
                  className="bhx-btn bhx-btn--primary"
                  onClick={() =>
                    openBiasAssistant(
                      isAr
                        ? 'أريد بناء حل ذكاء اصطناعي أو وكيل AI مخصص لشركتي، كيف نبدأ؟'
                        : 'I want to build a custom AI agent or RAG system for my business—where should we start?',
                    )
                  }
                >
                  <Sparkles size={16} strokeWidth={2.2} />
                  <span>{isAr ? 'جرّب مستشار WBIAS AI الذكي' : 'Launch Live AI Advisor'}</span>
                </button>
              </MagneticButton>

              <motion.button
                type="button"
                className="bhx-btn bhx-btn--glass"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onExploreWorkbench}
              >
                <ArrowDown size={15} strokeWidth={2.2} />
                <span>{isAr ? 'استكشف المختبر التفاعلي' : 'Explore AI Workbench'}</span>
              </motion.button>
            </div>

            <button
              type="button"
              className="bai-inline-link"
              onClick={onStartProject}
            >
              <Send size={13} className="bhx-btn-icon" />
              <span>
                {isAr
                  ? 'لديك متطلبات محددة؟ اطلب استشارة مشروع AI خلال 48 ساعة'
                  : 'Have a defined scope? Request an AI build plan within 48 hours'}
              </span>
            </button>
          </motion.div>

          {/* ── NEURAL CONSTELLATION ORB (Distinctive AI Visual) ── */}
          <motion.div
            className="bai-orb-col"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE_PREMIUM }}
          >
            <div className="bai-orb-stage">
              <div className="bai-orb-glow" aria-hidden="true" />
              <div className="bai-orbit bai-orbit--1" aria-hidden="true" />
              <div className="bai-orbit bai-orbit--2" aria-hidden="true" />
              <div className="bai-orbit bai-orbit--3" aria-hidden="true" />

              {/* Geometric Neural Mesh SVG */}
              <svg viewBox="0 0 360 360" className="bai-neural-svg" aria-hidden="true">
                <defs>
                  <linearGradient id="baiSynapse" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#3866ff" stopOpacity="0.25" />
                  </linearGradient>
                  <radialGradient id="baiCoreFill" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.95" />
                    <stop offset="48%" stopColor="#0095ff" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#081a4a" stopOpacity="0.1" />
                  </radialGradient>
                </defs>
                <g stroke="url(#baiSynapse)" strokeWidth="1.2" fill="none" opacity="0.72">
                  <line x1="180" y1="180" x2="72" y2="96" />
                  <line x1="180" y1="180" x2="290" y2="108" />
                  <line x1="180" y1="180" x2="298" y2="232" />
                  <line x1="180" y1="180" x2="88" y2="262" />
                  <line x1="180" y1="180" x2="180" y2="48" />
                  <line x1="180" y1="180" x2="180" y2="308" />
                  <polygon points="72,96 180,48 290,108 298,232 180,308 88,262" strokeOpacity="0.36" />
                </g>
                <circle cx="180" cy="180" r="68" fill="url(#baiCoreFill)" />
                {[
                  [72, 96, 5],
                  [180, 48, 4.5],
                  [290, 108, 5.5],
                  [298, 232, 4.5],
                  [180, 308, 4],
                  [88, 262, 5],
                ].map(([cx, cy, r], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r={r} fill="#67e8f9" className="bai-node-dot" />
                ))}
              </svg>

              {/* Glowing Central Neural Core */}
              <div className="bai-core-badge">
                <Cpu size={24} strokeWidth={1.7} />
                <strong dir="ltr">WBIAS AI</strong>
                <span>{isAr ? 'جاهز للإنتاج' : 'PRODUCTION'}</span>
              </div>

              {/* Interactive Prompt Launch Chips Orbiting the Core (Desktop) */}
              <div className="bai-orb-chips-desktop">
                {orbChips.map((chip) => (
                  <motion.button
                    key={chip.id}
                    type="button"
                    className={`bai-orb-chip ${chip.posClass}`}
                    onClick={() => openBiasAssistant(chip.prompt)}
                    animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                    transition={{
                      duration: chip.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={prefersReduced ? undefined : { scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span className="bai-orb-chip-icon">{chip.icon}</span>
                    <span>{chip.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Mobile/Tablet neat row under orb */}
            <div className="bai-orb-chips-mobile">
              {orbChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className="bai-orb-chip bai-orb-chip--static"
                  onClick={() => openBiasAssistant(chip.prompt)}
                >
                  <span className="bai-orb-chip-icon">{chip.icon}</span>
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
