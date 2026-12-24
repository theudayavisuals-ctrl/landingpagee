interface RibbonDividerProps {
  topColor: string;
  bottomColor: string;
  variant?: 'sweep-right' | 'sweep-left' | 'double-wave';
  className?: string;
}

/**
 * Architectural ribbon-curve divider inspired by the waving V ribbon of UdayaVisuals.
 * Uses crisp solid fills with zero gradients or blurs.
 */
export function RibbonDivider({
  topColor,
  bottomColor,
  variant = 'sweep-right',
  className = '',
}: RibbonDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none -my-px ${className}`}
      style={{ backgroundColor: topColor }}
    >
      {variant === 'sweep-right' && (
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 lg:h-24"
        >
          <path
            d="M0,24 C220,118 460,116 740,56 C1000,0 1220,4 1440,68 L1440,121 L0,121 Z"
            fill={bottomColor}
          />
        </svg>
      )}
      {variant === 'sweep-left' && (
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 lg:h-24"
        >
          <path
            d="M0,74 C240,8 480,10 740,62 C1020,118 1240,110 1440,26 L1440,121 L0,121 Z"
            fill={bottomColor}
          />
        </svg>
      )}
      {variant === 'double-wave' && (
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="block w-full h-14 sm:h-20 lg:h-28"
        >
          <path
            d="M0,44 C280,136 560,-10 920,68 C1160,120 1320,104 1440,52 L1440,141 L0,141 Z"
            fill="#6E0C13"
            fillOpacity="0.16"
          />
          <path
            d="M0,74 C260,144 540,18 900,84 C1140,128 1310,114 1440,70 L1440,141 L0,141 Z"
            fill={bottomColor}
          />
        </svg>
      )}
    </div>
  );
}
