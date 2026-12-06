import React from 'react';

interface AeroCotizaLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const AeroCotizaLogo: React.FC<AeroCotizaLogoProps> = ({ size = 'sm' }) => {
  const containerSize =
    size === 'lg'
      ? 'w-16 h-16 rounded-2xl'
      : size === 'md'
      ? 'w-12 h-12 rounded-xl'
      : 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg';

  const svgSize =
    size === 'lg' ? 'w-10 h-10' : size === 'md' ? 'w-7 h-7' : 'w-4 h-4 sm:w-[18px] sm:h-[18px]';

  return (
    <span
      className={`${containerSize} relative bg-[#151A23] border border-blue-500/35 flex items-center justify-center text-blue-400 shrink-0 shadow-[0_0_24px_-6px_rgba(56,189,248,0.35)]`}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={svgSize}
        aria-hidden="true"
      >
        {/* Drone Chassis Arms */}
        <path
          d="M8.5 8.5L13 13M23.5 8.5L19 13M8.5 23.5L13 19M23.5 23.5L19 19"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Living Spinning Rotors */}
        <g style={{ transformOrigin: '8px 8px' }} className="animate-rotor-cw">
          <circle
            cx="8"
            cy="8"
            r="3.8"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="7 3.5"
            strokeLinecap="round"
          />
        </g>

        <g style={{ transformOrigin: '24px 8px' }} className="animate-rotor-ccw">
          <circle
            cx="24"
            cy="8"
            r="3.8"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="7 3.5"
            strokeLinecap="round"
          />
        </g>

        <g style={{ transformOrigin: '8px 24px' }} className="animate-rotor-ccw">
          <circle
            cx="8"
            cy="24"
            r="3.8"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="7 3.5"
            strokeLinecap="round"
          />
        </g>

        <g style={{ transformOrigin: '24px 24px' }} className="animate-rotor-cw">
          <circle
            cx="24"
            cy="24"
            r="3.8"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="7 3.5"
            strokeLinecap="round"
          />
        </g>

        {/* Central Optical Gimbal Core */}
        <circle
          cx="16"
          cy="16"
          r="4.2"
          fill="#0B111E"
          stroke="#60A5FA"
          strokeWidth="1.8"
        />
        <circle
          cx="16"
          cy="16"
          r="1.8"
          fill="#38BDF8"
          style={{ transformOrigin: '16px 16px' }}
          className="animate-core-breathe"
        />
      </svg>
    </span>
  );
};
