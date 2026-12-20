import { useState, TouchEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { CREATIVE_SHOWCASE_SLIDES } from '@/data/marketingData';
import { EASE_PREMIUM, SpotlightCard } from '@/components/motion/MotionPrimitives';

interface CreativeShowcaseProps {
  onSelectTrack: (serviceSlug: string) => void;
  onOpenDetail: (serviceSlug: string) => void;
}

export function CreativeShowcase({ onSelectTrack, onOpenDetail }: CreativeShowcaseProps) {
  const { lang, isRTL } = useI18n();
  const isAr = lang === 'ar';
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const slide = CREATIVE_SHOWCASE_SLIDES[activeIdx];
  const total = CREATIVE_SHOWCASE_SLIDES.length;

  const goTo = (nextIdx: number) => {
    if (nextIdx === activeIdx) return;
    setDirection(nextIdx > activeIdx ? 1 : -1);
    setActiveIdx(nextIdx);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) {
      if (isRTL ? diff > 0 : diff < 0) goNext();
      else goPrev();
    }
    setTouchStartX(null);
  };

  const progressPct = ((activeIdx + 1) / total) * 100;

  return (
    <section id="showcase" className="bm-section-dark bm-ambient-stage">
      <div className="bm-orb bm-orb--secondary" aria-hidden="true" />
      <div className="bm-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '2.25rem',
          }}
        >
          <div style={{ maxWidth: 660 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#FF6B35',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}
            >
              <span className="bm-pulse-dot" />
              <span>{isAr ? 'الاستوديو الإبداعي ونطاق التنفيذ' : 'Creative & Execution Showcase'}</span>
            </span>
            <h2 className="bm-h2" style={{ color: '#F5F5F5' }}>
              {isAr
                ? 'كيف نُخرج خدماتنا التسويقية بصورة عملية ومتكاملة'
                : 'How Each Track Comes Together in Practice'}
            </h2>
          </div>

          {/* Interactive Slide Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="bm-num" style={{ fontSize: '0.85rem', fontWeight: 700, color: '#B5B5B5', marginInlineEnd: '0.4rem' }}>
              0{activeIdx + 1} / 0{total}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={isRTL ? goNext : goPrev}
              aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
              className="bm-btn-secondary-dark"
              style={{ minWidth: 44, padding: 0 }}
            >
              <ChevronLeft size={18} />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={isRTL ? goPrev : goNext}
              aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
              className="bm-btn-secondary-dark"
              style={{ minWidth: 44, padding: 0 }}
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </motion.div>

        {/* Interactive Track Tabs with shared layoutId indicator */}
        <div
          role="tablist"
          aria-label={isAr ? 'مسارات العمل الإبداعية' : 'Creative showcase tracks'}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '1.75rem',
          }}
        >
          {CREATIVE_SHOWCASE_SLIDES.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goTo(idx)}
                className="bm-track-pill"
                style={{
                  minHeight: 42,
                  padding: '0.5rem 1.05rem',
                  borderRadius: 10,
                  border: active ? '1px solid #FF6B35' : '1px solid rgba(245,245,245,0.14)',
                  backgroundColor: 'transparent',
                  color: active ? '#171717' : '#F5F5F5',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
              >
                {active ? (
                  <motion.span
                    layoutId="showcase-active-tab"
                    className="bm-track-pill-bg"
                    style={{ backgroundColor: '#FF6B35' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                ) : (
                  <span
                    className="bm-track-pill-bg"
                    style={{ backgroundColor: '#292929' }}
                    aria-hidden="true"
                  />
                )}
                <span className="bm-num" style={{ opacity: 0.75, marginInlineEnd: '0.4rem' }}>{item.index}.</span>
                <span>{item.category[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Showcase Panel with AnimatePresence & Spotlight */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <SpotlightCard
            className="bm-card-dark"
            spotlightColor="rgba(255, 107, 53, 0.14)"
            enableTilt={false}
            style={{ overflow: 'hidden', borderColor: 'rgba(255, 107, 53, 0.24)' }}
          >
            {/* Spring progress bar */}
            <div
              style={{
                height: 3,
                width: '100%',
                backgroundColor: 'rgba(245,245,245,0.08)',
              }}
            >
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #FF6B35 0%, #FF9F5A 100%)',
                  transformOrigin: isRTL ? '100% 50%' : '0% 50%',
                }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              />
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: direction * (isRTL ? -24 : 24) }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * (isRTL ? 24 : -24) }}
                transition={{ duration: 0.38, ease: EASE_PREMIUM }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  alignItems: 'stretch',
                }}
              >
                <div
                  className="bm-showcase-img-wrap"
                  style={{ position: 'relative', minHeight: 300, backgroundColor: '#171717', overflow: 'hidden' }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${slide.image}`}
                    alt={slide.title[lang]}
                    loading="lazy"
                    className="bm-showcase-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      minHeight: 300,
                      maxHeight: 460,
                    }}
                  />
                </div>

                <div style={{ padding: '2rem 2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.5rem' }}>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FF6B35', marginBottom: '0.6rem' }}>
                      {slide.index}. {slide.category[lang]} · {slide.cadence[lang]}
                    </div>
                    <h3 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', fontWeight: 800, color: '#F5F5F5', lineHeight: 1.25, marginBottom: '0.9rem' }}>
                      {slide.title[lang]}
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: '#C8C8C8', lineHeight: 1.75, marginBottom: '1.35rem' }}>
                      {slide.summary[lang]}
                    </p>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      {slide.deliverables[lang].map((deliv, dIdx) => (
                        <motion.li
                          key={dIdx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.08 + dIdx * 0.05, ease: EASE_PREMIUM }}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#F5F5F5' }}
                        >
                          <span
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: 6,
                              backgroundColor: 'rgba(255, 107, 53, 0.18)',
                              color: '#FF6B35',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <Check size={14} />
                          </span>
                          <span>{deliv}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(245,245,245,0.1)' }}>
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onSelectTrack(slide.serviceSlug)}
                      className="bm-btn-primary"
                    >
                      <span>{isAr ? 'اطلب هذا المسار' : 'Request This Track'}</span>
                      {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onOpenDetail(slide.serviceSlug)}
                      className="bm-btn-secondary-dark"
                    >
                      {isAr ? 'استعراض تفاصيل الخدمة' : 'Explore Service Details'}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
