import React from 'react';

interface BridgeMarkProps {
  accentColor?: string;
  glowColor?: string;
  theme?: 'dark' | 'light';
  animated?: boolean;
  width?: number;
  className?: string;
}

/**
 * M≈M — two M uprights joined by a twin wave.
 * Static it's a monogram; in motion the waves drift like a carrier signal.
 */
export const BridgeMark: React.FC<BridgeMarkProps> = ({
  accentColor = '#E8A54B',
  glowColor = '#8A949C',
  theme = 'dark',
  animated = true,
  width = 46,
  className = '',
}) => {
  const ink = theme === 'dark' ? '#E9E4DA' : '#12161B';
  return (
    <svg
      width={width}
      height={(width * 30) / 74}
      viewBox="0 0 74 30"
      fill="none"
      role="img"
      aria-label="M≈M monogram"
      className={`shrink-0 overflow-visible ${className}`}
    >
      <path d="M3 25V6L12 17.5L21 6V25" stroke={ink} strokeWidth="2.2" strokeLinecap="square" />
      <path
        d="M27.5 14C31 8.5 34.5 8.5 37 14C39.5 19.5 43 19.5 46.5 14"
        stroke={accentColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        className={animated ? 'bridge-wave-1' : undefined}
      />
      <path
        d="M28.5 20C31.5 16 34.5 16 37 19.5C39.5 23 42.5 23 45.5 20"
        stroke={glowColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        className={animated ? 'bridge-wave-2' : undefined}
      />
      <path d="M53 25V6L62 17.5L71 6V25" stroke={ink} strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
};
