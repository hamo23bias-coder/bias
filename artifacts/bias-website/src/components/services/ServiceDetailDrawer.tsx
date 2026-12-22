import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Send,
  X,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { EASE_PREMIUM, MagneticButton } from '@/components/motion/MotionPrimitives';
import { ServiceCardVisual } from './ServiceCardVisual';
import {
  SERVICE_CATEGORIES,
  splitServiceSummary,
  type ServiceItem,
} from './servicesData';

interface ServiceDetailDrawerProps {
  service: ServiceItem | null;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function ServiceDetailDrawer({
  service,
  onClose,
  onNavigate,
}: ServiceDetailDrawerProps) {
  const { t, lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  const catLabel = service
    ? SERVICE_CATEGORIES.find((c) => c.id === service.category)?.label[lang]
    : '';

  const slideX = isRTL ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {service && (
        <div
          className="bsv-drawer-root"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bsv-drawer-title"
        >
          <motion.div
            className="bsv-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
          />

          <motion.aside
            className={`bsv-drawer-panel bsv-tone--${service.tone}`}
            initial={{ x: slideX, opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: slideX, opacity: 0.6 }}
            transition={{ duration: 0.34, ease: EASE_PREMIUM }}
          >
            <div className="bsv-drawer-header">
              <div className="bsv-drawer-badges">
                <span className="bsv-drawer-num">{service.num}</span>
                <span className="bsv-drawer-cat">{catLabel}</span>
              </div>
              <button
                type="button"
                className="bsv-drawer-close"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق التفاصيل' : 'Close details'}
              >
                <X size={18} />
              </button>
            </div>

            <div className="bsv-drawer-scroll">
              <div className="bsv-drawer-banner">
                <ServiceCardVisual id={service.id} />
              </div>

              <h2 id="bsv-drawer-title" className="bsv-drawer-title">
                {t(service.nameKey)}
              </h2>
              <p className="bsv-drawer-desc">
                {splitServiceSummary(t(service.toolsKey))}
              </p>

              {/* Maturity Progress */}
              <div className="bsv-drawer-maturity">
                <div className="bsv-drawer-maturity-top">
                  <span>{isAr ? 'جاهزية ونضج الخدمة' : 'Service Maturity'}</span>
                  <strong dir="ltr">{Math.round(service.pct * 100)}%</strong>
                </div>
                <div className="bsv-drawer-bar">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: service.pct }}
                    transition={{ duration: 0.65, ease: EASE_PREMIUM }}
                  />
                </div>
              </div>

              {/* Tech stack */}
              <div className="bsv-drawer-block">
                <h3 className="bsv-drawer-h3">
                  {isAr ? 'التقنيات والأدوات الأساسية' : 'Core Stack & Tooling'}
                </h3>
                <div className="bsv-tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="bsv-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Best Fit */}
              <div className="bsv-drawer-block bsv-drawer-fit">
                <div className="bsv-drawer-fit-head">
                  <Compass size={15} />
                  <span>{isAr ? 'الأنسب لهذا النوع من المشاريع' : 'Best Fit'}</span>
                </div>
                <p>{service.bestFit[lang]}</p>
              </div>

              {/* Deliverables */}
              <div className="bsv-drawer-block">
                <h3 className="bsv-drawer-h3">
                  {isAr ? 'مخرجات أساسية نموذجية' : 'Typical Scope & Deliverables'}
                </h3>
                <ul className="bsv-drawer-list">
                  {service.deliverables[lang].map((item, idx) => (
                    <li key={idx}>
                      <span className="bsv-drawer-check" aria-hidden="true">
                        <Check size={13} strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bsv-drawer-footer">
              <MagneticButton className="bsv-drawer-cta-wrap">
                <button
                  type="button"
                  className="bhx-btn bhx-btn--primary bsv-drawer-cta"
                  onClick={() => {
                    onClose();
                    onNavigate('/start-project');
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <Send size={15} strokeWidth={2.2} className="bhx-btn-icon" />
                  <span>{isAr ? 'اطلب هذه الخدمة' : 'Request This Service'}</span>
                </button>
              </MagneticButton>

              {service.crossRoute !== '/services' && (
                <button
                  type="button"
                  className="bhx-btn bhx-btn--glass bsv-drawer-cta"
                  onClick={() => {
                    const target = service.crossRoute;
                    onClose();
                    onNavigate(target);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  <span>{service.crossLabel[lang]}</span>
                  <ArrowIcon size={15} />
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
