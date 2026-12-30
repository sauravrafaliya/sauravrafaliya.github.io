import { useId } from 'react';
import { PROFILE } from '../data/dna';

export function HeroPortrait({ accent }: { accent?: string }) {
  const rim = useId();
  return (
    <div className="hero-portrait">
      <img src={`${import.meta.env.BASE_URL}saurav.jpg`} alt={PROFILE.name} width="400" height="400" fetchPriority="high" />
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <linearGradient id={rim} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#1eccc6" />
            <stop offset=".44" stopColor="#6881ed" />
            <stop offset=".73" stopColor="#9e34e3" />
            <stop offset="1" stopColor="#fb3f63" />
          </linearGradient>
        </defs>
        <circle cx="70" cy="70" r="69" stroke="#f5f0e7" strokeOpacity=".2" strokeDasharray="2 7" />
        <circle cx="70" cy="70" r="64" stroke="#f5f0e7" strokeOpacity=".16" />
        <circle cx="70" cy="70" r="64" stroke={accent ?? `url(#${rim})`} strokeWidth="2"
          strokeLinecap="round" strokeDasharray="125 76 90 111" />
      </svg>
    </div>
  );
}
