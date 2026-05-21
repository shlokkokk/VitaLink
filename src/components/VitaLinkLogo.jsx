

/**
 * VitaLinkLogo - A custom, premium SVG logo for VitaLink.
 * It combines:
 * 1. A perfectly recognizable heart shape (representing SDG 3 Good Health & Well-being)
 * 2. An ECG pulse wave (representing vitals, activity, and digital connection)
 * 
 * It automatically adapts its color to the current theme using CSS variable gradients.
 */
export default function VitaLinkLogo({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`vitalink-logo-svg ${className}`}
      style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}
    >
      <defs>
        {/* Core Heart Gradient (Vital Teal to Wellness Violet) */}
        <linearGradient id="logoHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-primary, #0d9488)" />
          <stop offset="100%" stopColor="var(--color-mental, #a855f7)" />
        </linearGradient>
        
        {/* Neon Pulse Gradient (Adherence Emerald to Vital Teal) */}
        <linearGradient id="logoPulseGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="var(--color-success, #16a34a)" />
          <stop offset="100%" stopColor="var(--color-primary, #0d9488)" />
        </linearGradient>

        {/* Outer Glow Filter for the Heart */}
        <filter id="logoHeartGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Neon Pulse Glow Filter */}
        <filter id="logoPulseGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feComponentTransfer in="blur" result="glow">
            <feFuncA type="linear" slope="0.75" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Heart Shape - Material Design Heart Path */}
      <path 
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        stroke="url(#logoHeartGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="url(#logoHeartGrad)"
        fillOpacity="0.08"
        style={{
          filter: 'url(#logoHeartGlow)',
        }}
      />
      
      {/* Pulse ECG Line crossing the heart */}
      <path 
        d="M5.5 11.5 H 8 L 9.8 15.5 L 12.5 7.5 L 14.8 15.5 L 16.5 11.5 H 18.5" 
        stroke="url(#logoPulseGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          filter: 'url(#logoPulseGlow)',
        }}
      />
    </svg>
  );
}
