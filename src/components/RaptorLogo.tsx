interface RaptorLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export default function RaptorLogo({ className = '', size = 'md', showText = true }: RaptorLogoProps) {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-16',
    xl: 'h-24',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Raptor Claw Marks SVG */}
      <svg
        viewBox="0 0 100 100"
        className={`${sizeClasses[size]} w-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background circle with glow effect */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id="clawGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff8533"/>
            <stop offset="50%" stopColor="#ff6b00"/>
            <stop offset="100%" stopColor="#cc5500"/>
          </linearGradient>
          <linearGradient id="tearGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a1a1a"/>
            <stop offset="100%" stopColor="#0a0a0a"/>
          </linearGradient>
        </defs>

        {/* Torn/ripped background effect */}
        <circle cx="50" cy="50" r="45" fill="#1a1a1a" stroke="#2d2d2d" strokeWidth="2"/>

        {/* Three diagonal claw slash marks - aggressive angles */}
        {/* Left claw mark */}
        <path
          d="M20 15 Q25 35, 22 55 Q20 70, 25 85"
          stroke="url(#clawGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#glow)"
        />
        <path
          d="M22 14 Q27 34, 24 54 Q22 69, 27 84"
          stroke="#0a0a0a"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Middle claw mark - deepest */}
        <path
          d="M45 10 Q52 30, 48 50 Q45 70, 52 90"
          stroke="url(#clawGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          filter="url(#glow)"
        />
        <path
          d="M47 9 Q54 29, 50 49 Q47 69, 54 89"
          stroke="#0a0a0a"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Right claw mark */}
        <path
          d="M70 12 Q77 32, 73 52 Q70 72, 78 88"
          stroke="url(#clawGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#glow)"
        />
        <path
          d="M72 11 Q79 31, 75 51 Q72 71, 80 87"
          stroke="#0a0a0a"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Small accent scratches */}
        <path
          d="M85 25 Q88 35, 86 45"
          stroke="#ff6b00"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M12 60 Q15 70, 13 80"
          stroke="#ff6b00"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="font-display font-bold text-white tracking-wider leading-none text-glow">
            RAPTOR
          </span>
          <span className="font-display font-light text-raptor-orange tracking-[0.3em] text-xs">
            NZ
          </span>
        </div>
      )}
    </div>
  );
}
