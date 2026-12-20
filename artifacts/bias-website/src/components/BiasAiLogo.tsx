interface BiasAiLogoProps {
  size?: number;
  variant?: 'default' | 'marketing';
  isActive?: boolean;
  className?: string;
}

export function BiasAiLogo({
  size = 32,
  isActive = false,
  className = '',
}: BiasAiLogoProps) {
  const logoSrc = `${import.meta.env.BASE_URL}logo-b.webp`;

  return (
    <span
      aria-hidden="true"
      className={`bias-ai-logo ${isActive ? 'bias-ai-logo--active' : ''} ${className}`.trim()}
      style={{
        position: 'relative',
        display: 'inline-block',
        width: size,
        height: size,
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: 'relative',
          display: 'block',
          width: '100%',
          height: '100%',
          transform: 'scale(1.95)',
          transformOrigin: '50.6% 49.0%',
        }}
      >
        <img
          src={logoSrc}
          alt=""
          draggable={false}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        />

        {/* Subtle animated eyes layered strictly inside the upper cavity of the original "B" */}
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <g className="bias-ai-eyes-gaze">
            <g className="bias-ai-eye-blink">
              <rect x="49.0" y="38.0" width="2.6" height="4.5" rx="1.3" fill="#FFFFFF" />
            </g>
            <g className="bias-ai-eye-blink">
              <rect x="55.4" y="38.0" width="2.6" height="4.5" rx="1.3" fill="#FFFFFF" />
            </g>
          </g>
        </svg>
      </span>
    </span>
  );
}
