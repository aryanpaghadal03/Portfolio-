import { cn } from '../../utils/cn';

interface BlackHoleLogoProps {
  className?: string;
}

/** Architectural monochrome Gargantua black-hole mark with photon ring and front accretion disk. */
function BlackHoleLogo({ className }: BlackHoleLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('h-full w-full', className)}
    >
      <defs>
        <radialGradient id="bh-corona" cx="50%" cy="50%" r="50%">
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="68%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle atmospheric glow */}
      <circle cx="32" cy="32" r="24" fill="url(#bh-corona)" />

      {/* Upper gravitationally lensed Einstein arc */}
      <g transform="rotate(-18 32 32)">
        <path
          d="M 14 31 A 18 16.5 0 0 1 50 31"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
        <path
          d="M 18 35 A 15 12.5 0 0 0 46 35"
          stroke="#ffffff"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
      </g>

      {/* Event horizon black core + crisp photon sphere */}
      <circle cx="32" cy="32" r="10.5" fill="#000000" stroke="#ffffff" strokeWidth="1.8" />

      {/* Front relativistic accretion disk crossing over horizon */}
      <g transform="rotate(-18 32 32)">
        <path
          d="M 6 31.5 C 15 39.5, 49 39.5, 58 31.5 C 48 35.8, 16 35.8, 6 31.5 Z"
          fill="#ffffff"
        />
        <path
          d="M 10 33.5 C 19 41.2, 45 41.2, 54 33.5"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default BlackHoleLogo;
