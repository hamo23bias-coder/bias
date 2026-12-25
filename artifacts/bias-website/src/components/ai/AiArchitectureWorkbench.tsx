import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Cpu,
  Database,
  Languages,
  Sparkles,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import {
  EASE_PREMIUM,
  MagneticButton,
  SpotlightCard,
} from '@/components/motion/MotionPrimitives';
import {
  AI_CAPABILITIES,
  openBiasAssistant,
  type AiCapabilityId,
} from './aiStudioData';

const CAP_ICONS: Record<AiCapabilityId, React.ReactNode> = {
  agents: <Bot size={18} strokeWidth={1.9} />,
  rag: <Database size={18} strokeWidth={1.9} />,
  llm: <Cpu size={18} strokeWidth={1.9} />,
  nlp: <Languages size={18} strokeWidth={1.9} />,
};

export function AiArchitectureWorkbench() {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeId, setActiveId] = useState<AiCapabilityId>('agents');
  const current = AI_CAPABILITIES.find((c) => c.id === activeId) ?? AI_CAPABILITIES[0];

  return (
    <div className="bai-workbench">
      {/* Selector Rail */}
      <div
        className="bai-wb-tabs"
        role="tablist"
        aria-label={isAr ? 'قدرات الذكاء الاصطناعي' : 'AI capabilities'}
      >
        {AI_CAPABILITIES.map((cap) => {
          const active = cap.id === activeId;
          return (
            <button
              key={cap.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(cap.id)}
              className={`bai-wb-tab ${active ? 'is-active' : ''}`}
            >
              {active && (
                <motion.span
                  layoutId="baiWorkbenchActive"
                  className="bai-wb-tab-glow"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="bai-wb-tab-icon">{CAP_ICONS[cap.id]}</span>
              <span className="bai-wb-tab-text">
                <small dir="ltr">{cap.num} · {cap.code}</small>
                <strong>{cap.short[lang]}</strong>
              </span>
            </button>
          );
        })}
      </div>

      {/* Holographic Dual-Pane Console */}
      <SpotlightCard
        className="bai-wb-console"
        spotlightColor="rgba(0, 210, 255, 0.14)"
        enableTilt={false}
      >
        <div className="bai-wb-topbar">
          <div className="bai-wb-dots" aria-hidden="true">
            <span /><span /><span />
          </div>
          <div className="bai-wb-status" dir="ltr">
            <span className="bai-pulse-dot" />
            <span>WBIAS_AI :: {current.code}</span>
          </div>
          <div className="bai-wb-maturity-pill" dir="ltr">
            {Math.round(current.pct * 100)}%
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            className="bai-wb-body"
          >
            {/* Visual Signal Flow */}
            <div className="bai-wb-flow-pane">
              <div className="bai-wb-pane-label">
                {isAr ? 'مسار المعالجة والتنفيذ الهندسي' : 'System Signal Architecture'}
              </div>

              <div className="bai-flow-track" dir="ltr">
                {current.pipeline.map((step, idx) => (
                  <div key={step.id} className="bai-flow-item">
                    <motion.div
                      className="bai-flow-node"
                      animate={
                        prefersReduced
                          ? undefined
                          : {
                              borderColor: [
                                'rgba(56,175,255,0.22)',
                                'rgba(0,210,255,0.85)',
                                'rgba(56,175,255,0.22)',
                              ],
                              boxShadow: [
                                '0 0 0 rgba(0,210,255,0)',
                                '0 0 22px rgba(0,210,255,0.28)',
                                '0 0 0 rgba(0,210,255,0)',
                              ],
                            }
                      }
                      transition={{
                        duration: 3.8,
                        delay: idx * 0.68,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <span className="bai-flow-idx">0{idx + 1}</span>
                      <strong>{step.label[lang]}</strong>
                      <small>{step.meta[lang]}</small>
                    </motion.div>
                    {idx < current.pipeline.length - 1 && (
                      <div className="bai-flow-link" aria-hidden="true">
                        <motion.span
                          className="bai-flow-pulse"
                          animate={
                            prefersReduced
                              ? undefined
                              : { x: [-12, 16], opacity: [0, 1, 0] }
                          }
                          transition={{
                            duration: 1.5,
                            delay: idx * 0.35,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bai-wb-tools-row">
                {current.tools.map((tool) => (
                  <span key={tool} className="bai-tool-chip" dir="ltr">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Details & Live Advisor Trigger */}
            <div className="bai-wb-info-pane">
              <div className="bai-wb-num-tag">{current.pctLabel[lang]}</div>
              <h3 className="bai-wb-title">{current.name[lang]}</h3>
              <p className="bai-wb-desc">{current.desc[lang]}</p>

              <div className="bai-wb-meter" aria-hidden="true">
                <motion.span
                  key={current.id}
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: current.pct }}
                  transition={{ duration: 0.7, ease: EASE_PREMIUM }}
                />
              </div>

              <ul className="bai-wb-list">
                {current.useCases[lang].map((uc, idx) => (
                  <li key={idx}>
                    <span className="bai-check" aria-hidden="true">
                      <Check size={12} strokeWidth={2.6} />
                    </span>
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>

              <div className="bai-wb-actions">
                <MagneticButton>
                  <button
                    type="button"
                    className="bhx-btn bhx-btn--primary"
                    onClick={() => openBiasAssistant(current.assistantPrompt[lang])}
                  >
                    <Sparkles size={15} />
                    <span>
                      {isAr
                        ? `ناقش ${current.short.ar} مع المستشار`
                        : `Discuss ${current.short.en} Live`}
                    </span>
                    <ArrowIcon size={15} />
                  </button>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
    </div>
  );
}
