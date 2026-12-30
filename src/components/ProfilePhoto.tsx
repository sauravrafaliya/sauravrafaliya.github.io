import { useId, useState } from 'react';

interface ProfilePhotoProps {
  size?: number;
  className?: string;
}

/**
 * Unified portrait component matching HeroPortrait's exact spectral ring,
 * ambient glow, and full-color presentation across the site.
 */
export function ProfilePhoto({ size = 136, className = '' }: ProfilePhotoProps) {
  const [missing, setMissing] = useState(false);
  const gradId = useId();

  if (missing) {
    return (
      <span
        style={{ width: size, height: size }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#a8a8a2]/25 bg-[#0e0e11] font-editorial text-[26px] tracking-tight text-[#f5f0e7] ${className}`}
        aria-label="Saurav Rafaliya"
      >
        SR
      </span>
    );
  }

  return (
    <span
      style={{ width: size, height: size }}
      className={`hero-portrait inline-flex shrink-0 ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}saurav.jpg`}
        alt="Saurav Rafaliya"
        width="400"
        height="400"
        loading="lazy"
        onError={() => setMissing(true)}
        className="object-cover object-[50%_22%]"
      />
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#1eccc6" />
            <stop offset=".44" stopColor="#6881ed" />
            <stop offset=".73" stopColor="#9e34e3" />
            <stop offset="1" stopColor="#fb3f63" />
          </linearGradient>
        </defs>
        <circle cx="70" cy="70" r="69" stroke="#f5f0e7" strokeOpacity=".2" strokeDasharray="2 7" />
        <circle cx="70" cy="70" r="64" stroke="#f5f0e7" strokeOpacity=".16" />
        <circle
          cx="70"
          cy="70"
          r="64"
          stroke={`url(#${gradId})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="125 76 90 111"
        />
      </svg>
    </span>
  );
}
