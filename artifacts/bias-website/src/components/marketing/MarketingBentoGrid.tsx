import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Bot,
  Layers,
  Search,
  Sparkles,
  TrendingUp,
  ArrowLeft,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM, SpotlightCard } from '@/components/motion/MotionPrimitives';

interface MarketingBentoGridProps {
  onExploreAiMarketing: () => void;
  onVisitAiStudio: () => void;
}

const BARS = [28, 42, 36, 56, 48, 66, 61, 78, 74, 92];

export function MarketingBentoGrid({
  onExploreAiMarketing,
  onVisitAiStudio,
}: MarketingBentoGridProps) {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const prefersReduced = useReducedMotion();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="bm-bento-grid">
      {/* 1. WIDE LIVE AI AUTOMATION PIPELINE CARD */}
      <motion.div
        className="bm-bento-cell bm-bento-span-2"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bm-bento-card bm-card-charcoal"
          spotlightColor="rgba(255, 107, 53, 0.18)"
          maxTilt={2}
        >
          <div className="bm-bento-top-row">
            <span className="bm-bento-kicker">
              <Bot size={15} />
              <span>{isAr ? 'مثال معماري: تدفق أتمتة العملاء' : 'Workflow Preview: AI Lead Pipeline'}</span>
            </span>
            <span className="bm-bento-live-pill">
              <span className="bm-pulse-dot" />
              <span>Bias AI</span>
            </span>
          </div>

          <h3 className="bm-bento-title">
            {isAr
              ? 'اربط إعلاناتك مباشرةً بوكيل AI يؤهل العملاء ويتابعهم تلقائياً'
              : 'Wire Every Campaign Directly Into an AI Qualifier & Follow-Up Loop'}
          </h3>
          <p className="bm-bento-desc">
            {isAr
              ? 'داخل Bias.tech، لا يتوقف العمل عند نقرة الإعلان — نمضي بالعميل من الحملة إلى التأهيل والتسجيل في لوحة التحكم تلقائياً.'
              : 'Inside Bias.tech, execution continues beyond the ad click—routing every inquiry cleanly through AI qualification and automated CRM tracking.'}
          </p>

          {/* Animated Node Pipeline */}
          <div className="bm-pipeline-track" aria-hidden="true">
            {[
              { icon: <Zap size={16} />, label: isAr ? 'إعلان ممول' : 'Paid Ad' },
              { icon: <Sparkles size={16} />, label: isAr ? 'وكيل AI' : 'AI Qualifier' },
              { icon: <Layers size={16} />, label: isAr ? 'لوحة CRM' : 'CRM Sync' },
              { icon: <TrendingUp size={16} />, label: isAr ? 'متابعة 48س' : '48h Follow-Up' },
            ].map((node, idx) => (
              <div key={idx} className="bm-pipeline-step">
                <motion.div
                  className="bm-pipeline-node"
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          borderColor: [
                            'rgba(245,245,245,0.14)',
                            'rgba(255,107,53,0.75)',
                            'rgba(245,245,245,0.14)',
                          ],
                          boxShadow: [
                            '0 0 0 rgba(255,107,53,0)',
                            '0 0 22px rgba(255,107,53,0.28)',
                            '0 0 0 rgba(255,107,53,0)',
                          ],
                        }
                  }
                  transition={{
                    duration: 3.4,
                    delay: idx * 0.75,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <span className="bm-pipeline-icon">{node.icon}</span>
                  <span className="bm-pipeline-label">{node.label}</span>
                </motion.div>
                {idx < 3 && (
                  <div className="bm-pipeline-connector">
                    <motion.span
                      className="bm-pipeline-pulse"
                      animate={
                        prefersReduced
                          ? undefined
                          : isRTL
                            ? { x: [18, -18], opacity: [0, 1, 0] }
                            : { x: [-18, 18], opacity: [0, 1, 0] }
                      }
                      transition={{
                        duration: 1.6,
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

          <div className="bm-bento-actions">
            <button
              type="button"
              onClick={onExploreAiMarketing}
              className="bm-btn-primary"
            >
              <span>{isAr ? 'استكشف التسويق بالـ AI' : 'Explore AI Marketing'}</span>
              <ArrowIcon size={15} />
            </button>
            <button
              type="button"
              onClick={onVisitAiStudio}
              className="bm-btn-secondary-dark"
            >
              {isAr ? 'زيارة AI Studio' : 'Visit AI Studio'}
            </button>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 2. ATTRIBUTION & PERFORMANCE VISUAL CARD */}
      <motion.div
        className="bm-bento-cell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bm-bento-card bm-card-charcoal"
          spotlightColor="rgba(255, 107, 53, 0.16)"
          maxTilt={3}
        >
          <span className="bm-bento-kicker">
            <Activity size={15} />
            <span>{isAr ? 'تتبع وقياس مستمر' : 'Live Attribution'}</span>
          </span>
          <h3 className="bm-bento-title-sm">
            {isAr ? 'لوحات تقارير واضحة بلا أرقام مبهمة' : 'Decision-Ready Reporting Structure'}
          </h3>
          <p className="bm-bento-desc-sm">
            {isAr
              ? 'نموذج بصري يوضح كيف نتابع مسار الأداء من المشاهدة وحتى طلب الاستشارة.'
              : 'Illustrative preview of how we track progression from impression to booked call.'}
          </p>

          <div className="bm-mini-bars" aria-hidden="true">
            {BARS.map((h, i) => (
              <motion.div
                key={i}
                className={`bm-mini-bar ${i >= 7 ? 'is-peak' : ''}`}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: i * 0.05, ease: EASE_PREMIUM }}
              />
            ))}
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 3. SEO & ORGANIC GROWTH CURVE CARD */}
      <motion.div
        className="bm-bento-cell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.12, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bm-bento-card bm-card-charcoal"
          spotlightColor="rgba(255, 107, 53, 0.16)"
          maxTilt={3}
        >
          <span className="bm-bento-kicker">
            <Search size={15} />
            <span>{isAr ? 'نمو بحثي تراكمي' : 'SEO Compounding'}</span>
          </span>
          <h3 className="bm-bento-title-sm">
            {isAr ? 'بنية تقنية سريعة تدعم تصدر محركات البحث' : 'Fast Code & Technical SEO Built Together'}
          </h3>
          <div className="bm-curve-box" aria-hidden="true">
            <svg viewBox="0 0 260 90" fill="none" className="bm-curve-svg">
              <defs>
                <linearGradient id="bmCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#FF6B35" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 4 82 C 55 76, 85 60, 128 48 C 170 36, 200 18, 256 8 L 256 86 L 4 86 Z"
                fill="url(#bmCurveFill)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.25 }}
              />
              <motion.path
                d="M 4 82 C 55 76, 85 60, 128 48 C 170 36, 200 18, 256 8"
                stroke="#FF6B35"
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
                fill="#FF6B35"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 1.05 }}
              />
            </svg>
          </div>
          <p className="bm-bento-note">
            {isAr ? '* رسم توضيحي لمنهجية التراكم البحثي' : '* Illustrative diagram of compounding search architecture'}
          </p>
        </SpotlightCard>
      </motion.div>

      {/* 4. CREATIVE STACK FAN-OUT CARD */}
      <motion.div
        className="bm-bento-cell bm-bento-span-2"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.16, ease: EASE_PREMIUM }}
      >
        <SpotlightCard
          className="bm-bento-card bm-card-charcoal bm-bento-split"
          spotlightColor="rgba(255, 107, 53, 0.15)"
          maxTilt={2}
        >
          <div>
            <span className="bm-bento-kicker">
              <Layers size={15} />
              <span>{isAr ? 'فريق إبداعي وهندسي واحد' : 'One Unified Squad'}</span>
            </span>
            <h3 className="bm-bento-title">
              {isAr
                ? 'تصميم وهوية ومحتوى وإعلانات متسقة من مصدر واحد'
                : 'Cohesive Strategy, Design, Video & Code Under One Roof'}
            </h3>
            <p className="bm-bento-desc">
              {isAr
                ? 'لا تشتت بين مستقلين ووكالات منفصلة؛ الهوية البصرية وصفحة الهبوط والإعلان والقياس كلها تتحدث بلغة واحدة وباللغتين العربية والإنجليزية.'
                : 'Skip the friction of juggling disconnected freelancers. Your visual identity, landing page, ad creative, and bilingual copy share a single design language.'}
            </p>
          </div>

          <div className="bm-creative-fan" aria-hidden="true">
            <div className="bm-fan-card bm-fan-card--back">
              <span>{isAr ? 'استراتيجية' : 'Strategy'}</span>
            </div>
            <div className="bm-fan-card bm-fan-card--mid">
              <span>{isAr ? 'فيديو & UGC' : 'Video & UGC'}</span>
            </div>
            <div className="bm-fan-card bm-fan-card--front">
              <div className="bm-fan-accent" />
              <strong>{isAr ? 'هوية + حملة + AI' : 'Brand + Ads + AI'}</strong>
              <small>{isAr ? 'تنفيذ متزامن ثنائي اللغة' : 'Bilingual synchronized launch'}</small>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}
