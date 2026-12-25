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
  const logoSrc = `${import.meta.env.BASE_URL}brand/wbias-mark.webp`;

  return (
    <span
      aria-hidden="true"
      className={`bias-ai-logo ${isActive ? 'bias-ai-logo--active' : ''} ${className}`.trim()}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      <img
        src={logoSrc}
        alt=""
        width={size}
        height={size}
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
    </span>
  );
}
