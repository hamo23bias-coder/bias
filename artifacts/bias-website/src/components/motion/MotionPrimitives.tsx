import { ReactNode, useEffect, useRef, useState, MouseEvent } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll-linked top progress rail for premium editorial & landing rhythm.
 */
export function ScrollProgressBar({
  variant = 'tech',
}: {
  variant?: 'tech' | 'marketing';
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const background =
    variant === 'marketing'
      ? 'linear-gradient(90deg, #FF6B35 0%, #FF9F5A 55%, #FF6B35 100%)'
      : 'linear-gradient(90deg, #3866ff 0%, #00d2ff 55%, #3866ff 100%)';

  return (
    <motion.div
      aria-hidden="true"
      className="b-scroll-progress"
      style={{ scaleX, background }}
    />
  );
}

/**
 * Smooth viewport-triggered animated counter supporting integers and decimals.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.35,
  className = '',
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    let rafId = 0;
    const start = performance.now();
    const totalMs = Math.max(300, duration * 1000);

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / totalMs, 1);
      // Ease-out quartic for snappy start and refined deceleration
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(value * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration, prefersReduced]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Cursor-reactive spotlight card with optional subtle 3D perspective tilt.
 * Uses CSS variables & Framer Motion values for zero React re-renders (60fps).
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(0, 210, 255, 0.14)',
  enableTilt = true,
  maxTilt = 4.5,
  style,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  enableTilt?: boolean;
  maxTilt?: number;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const smoothRotX = useSpring(rotX, { stiffness: 240, damping: 24 });
  const smoothRotY = useSpring(rotY, { stiffness: 240, damping: 24 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || prefersReduced) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (enableTilt && window.matchMedia('(pointer: fine)').matches) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rotY.set(px * maxTilt * 2);
      rotX.set(-py * maxTilt * 2);
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--spot-opacity', '0');
    }
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`b-spotlight-card ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        ['--spot-color' as string]: spotlightColor,
        transformPerspective: 950,
        rotateX: enableTilt && !prefersReduced ? smoothRotX : 0,
        rotateY: enableTilt && !prefersReduced ? smoothRotY : 0,
        ...style,
      }}
    >
      <div className="b-spotlight-glow" aria-hidden="true" />
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked vertical parallax wrapper for dominant hero visuals.
 */
export function ParallaxFrame({
  children,
  className = '',
  offset = 28,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Seamless infinite kinetic ribbon (pause on hover, reduced-motion safe).
 */
export function KineticTicker({
  items,
  variant = 'marketing',
  speedSeconds = 28,
}: {
  items: string[];
  variant?: 'marketing' | 'tech';
  speedSeconds?: number;
}) {
  const duplicated = [...items, ...items];
  return (
    <div
      className={`b-ticker b-ticker--${variant}`}
      aria-hidden="true"
    >
      <div
        className="b-ticker-track"
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {duplicated.map((label, idx) => (
          <span key={idx} className="b-ticker-item">
            <span className="b-ticker-dot" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Subtle cursor-magnetic wrapper for primary CTAs (fine pointers only, reduced-motion safe).
 */
export function MagneticButton({
  children,
  strength = 0.24,
  className = '',
  style,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.45 });
  const smoothY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.45 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || prefersReduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-10, Math.min(10, dx)));
    y.set(Math.max(-8, Math.min(8, dy)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`b-magnetic-wrap ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        display: 'inline-flex',
        x: prefersReduced ? 0 : smoothX,
        y: prefersReduced ? 0 : smoothY,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Cinematic masked headline reveal — slides text cleanly up from an overflow mask.
 */
export function MaskedRevealText({
  children,
  delay = 0,
  duration = 0.58,
  className = '',
  as = 'span',
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: 'span' | 'div';
}) {
  const prefersReduced = useReducedMotion();
  const Wrapper = as === 'div' ? 'div' : 'span';

  return (
    <Wrapper
      className={`b-mask-reveal ${className}`.trim()}
      style={{
        display: as === 'div' ? 'block' : 'inline-block',
        overflow: 'hidden',
        verticalAlign: 'bottom',
      }}
    >
      <motion.span
        style={{ display: 'inline-block', width: as === 'div' ? '100%' : 'auto' }}
        initial={prefersReduced ? false : { y: '108%', opacity: 0.01 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration, delay, ease: EASE_PREMIUM }}
      >
        {children}
      </motion.span>
    </Wrapper>
  );
}
