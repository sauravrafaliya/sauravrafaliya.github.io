import { useState } from 'react';

const AVAILABLE_ICONS = new Set([
  'sunrise-solar',
  'drinqup',
  'drinqup-bartender',
  'sentimap',
  'gghk',
  'litta',
  'carshops-dealer',
  'carshops-seller',
  'carecheck',
  'diz',
  'sunrise-diamonds',
  'connectgia',
]);

interface AppIconBadgeProps {
  appId: string;
  name: string;
  size?: number;
  alwaysColor?: boolean;
  className?: string;
}

/**
 * Displays the real official App Store icon with Apple-proportioned squircle radius.
 * Monochrome/grayscale at rest -> reveals full actual brand color smoothly on parent `.group` hover.
 * Gracefully falls back to a calm typographic monogram when no store icon is bundled.
 */
export function AppIconBadge({
  appId,
  name,
  size = 40,
  alwaysColor = false,
  className = '',
}: AppIconBadgeProps) {
  const [failed, setFailed] = useState(false);
  const hasImage = AVAILABLE_ICONS.has(appId) && !failed;

  const initials = name
    .replace(/[^A-Za-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  if (!hasImage) {
    return (
      <span
        style={{ width: size, height: size }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[24%] border border-[#a8a8a2]/18 bg-[#16161b] font-editorial text-[13px] tracking-wide text-[#a8a8a2] transition-colors duration-300 group-hover:border-[#f3e78b]/45 group-hover:text-[#f5f0e7] ${className}`}
        aria-hidden="true"
      >
        {initials || 'A'}
      </span>
    );
  }

  return (
    <span
      style={{ width: size, height: size }}
      className={`relative inline-flex shrink-0 overflow-hidden rounded-[24%] ring-1 ring-[#f5f0e7]/12 transition-all duration-300 group-hover:scale-[1.04] group-hover:ring-[#f5f0e7]/28 ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}app-icons/${appId}.jpg`}
        alt={`${name} app icon`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-all duration-300 ease-out ${
          alwaysColor
            ? 'grayscale-0 brightness-100'
            : 'grayscale contrast-[1.08] opacity-80 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100'
        }`}
      />
    </span>
  );
}
