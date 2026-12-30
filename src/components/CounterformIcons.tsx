import type { SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
  active?: boolean;
}

const baseStroke = {
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  fill: 'none',
};

/**
 * Quiet Counterform-inspired role & utility icons.
 * - 1.5px even stroke, rounded joins, monochrome-first.
 * - 2.6:1 upright lens proportion only where it adds meaning.
 * - Active states change shape (solid counterform), not just color.
 * - Zero four-point AI stars.
 */

function lensPath(cx: number, cy: number, length: number): string {
  const halfH = length / 2;
  const halfW = length / 5.2;
  return `M${cx} ${cy - halfH} Q${cx + halfW} ${cy} ${cx} ${cy + halfH} Q${cx - halfW} ${cy} ${cx} ${cy - halfH} Z`;
}

/** Sole Developer — single focused circle with upright lens counterform */
export function SoleIcon({ size = 18, active = false, ...rest }: IconProps) {
  const g = active ? 1.08 : 1;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      {active ? (
        <path
          d={`M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Z ${lensPath(12, 12, 9.2 * g)}`}
          fill="currentColor"
          fillRule="evenodd"
        />
      ) : (
        <>
          <circle cx="12" cy="12" r="8.2" {...baseStroke} />
          <path d={lensPath(12, 12, 8.8)} fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/** From Scratch / Cross-Stack — layered pages with subtle lens kernel */
export function ScratchIcon({ size = 18, active = false, ...rest }: IconProps) {
  const g = active ? 1.08 : 1;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      {active ? (
        <path
          d={`M6 4h12a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5v-11A2.5 2.5 0 0 1 6 4Z ${lensPath(12, 12, 8.4 * g)}`}
          fill="currentColor"
          fillRule="evenodd"
        />
      ) : (
        <>
          <rect x="4" y="4.5" width="16" height="15" rx="2.5" {...baseStroke} />
          <path d={lensPath(12, 12, 8)} fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/** Team Contribution — overlapping circles signifying shared ownership */
export function TeamIcon({ size = 18, active = false, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <circle
        cx="9.5"
        cy="12"
        r="5.6"
        {...baseStroke}
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.9 : 0}
      />
      <circle
        cx="14.5"
        cy="12"
        r="5.6"
        {...baseStroke}
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.45 : 0}
      />
    </svg>
  );
}

/** Planning & Review — quiet rounded dialogue shape with play/check core */
export function PlanIcon({ size = 18, active = false, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      {active ? (
        <path
          d="M5 4.5h14a2.5 2.5 0 0 1 2.5 2.5v8.2A2.5 2.5 0 0 1 19 17.7h-6.8l-4.2 3v-3H5A2.5 2.5 0 0 1 2.5 15.2V7A2.5 2.5 0 0 1 5 4.5Z M8.6 11.2l2.1 2.1 4.6-4.6"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="0"
        />
      ) : (
        <>
          <path
            d="M5 4.5h14a2.5 2.5 0 0 1 2.5 2.5v8.2A2.5 2.5 0 0 1 19 17.7h-6.8l-4.2 3v-3H5A2.5 2.5 0 0 1 2.5 15.2V7A2.5 2.5 0 0 1 5 4.5Z"
            {...baseStroke}
          />
          <polyline points="8.6,11.2 10.9,13.4 15.4,8.9" {...baseStroke} />
        </>
      )}
    </svg>
  );
}

/** Plain utility icons — intentionally simple for instant recognition */
export function ArrowUpRightIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M7 17L17 7M9 7h8v8" {...baseStroke} />
    </svg>
  );
}

export function CloseIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" {...baseStroke} />
    </svg>
  );
}

export function CheckIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <polyline points="5,12.5 10,17.5 19,7.5" {...baseStroke} />
    </svg>
  );
}

export function CopyIcon({ size = 15, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.2" {...baseStroke} />
      <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" {...baseStroke} />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <polyline points="14.5,6.5 9,12 14.5,17.5" {...baseStroke} />
    </svg>
  );
}

export function ChevronRightIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <polyline points="9.5,6.5 15,12 9.5,17.5" {...baseStroke} />
    </svg>
  );
}

/** Plain counter-clockwise replay arrow — consistent 1.5px stroke craft */
export function ReplayIcon({ size = 14, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" {...baseStroke} />
      <polyline points="4.5,4.5 4.5,9 9,9" {...baseStroke} />
    </svg>
  );
}

export function ArrowUpIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M12 19V5M6.5 10.5L12 5l5.5 5.5" {...baseStroke} />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <polyline points="6.5,9.5 12,15 17.5,9.5" {...baseStroke} />
    </svg>
  );
}

export function ListIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M8.5 7H20M8.5 12H20M8.5 17H20" {...baseStroke} />
      <circle cx="4.5" cy="7" r="1" fill="currentColor" />
      <circle cx="4.5" cy="12" r="1" fill="currentColor" />
      <circle cx="4.5" cy="17" r="1" fill="currentColor" />
    </svg>
  );
}

export function LayersIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M12 4.5l8 4-8 4-8-4 8-4z" {...baseStroke} />
      <path d="M4 12.5l8 4 8-4" {...baseStroke} />
      <path d="M4 16.5l8 4 8-4" {...baseStroke} />
    </svg>
  );
}

export function CodeIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <polyline points="8.5,8 4,12 8.5,16" {...baseStroke} />
      <polyline points="15.5,8 20,12 15.5,16" {...baseStroke} />
      <line x1="13.5" y1="6" x2="10.5" y2="18" {...baseStroke} />
    </svg>
  );
}

export function WrenchIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M14.7 6.3a4 4 0 0 0 3 5.2l-8.4 8.4a2 2 0 1 1-2.8-2.8l8.4-8.4a4 4 0 0 0 5.2-3l-2.6 2.6-2.4-.4-.4-2.4 2.6-2.6z" {...baseStroke} />
    </svg>
  );
}

export function GridIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" {...baseStroke} />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" {...baseStroke} />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" {...baseStroke} />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" {...baseStroke} />
    </svg>
  );
}

export function BriefcaseIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2.4" {...baseStroke} />
      <path d="M9 7.5V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8v1.7" {...baseStroke} />
      <path d="M3.5 12.5h17" {...baseStroke} />
    </svg>
  );
}

export function SproutIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M12 20V10" {...baseStroke} />
      <path d="M12 13c-4 0-6.5-2.5-6.5-6.5 4 0 6.5 2.5 6.5 6.5z" {...baseStroke} />
      <path d="M12 10c0-3.5 2.5-5.5 6.5-5.5 0 3.5-2.5 5.5-6.5 5.5z" {...baseStroke} />
    </svg>
  );
}

export function UserIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <circle cx="12" cy="8.5" r="3.6" {...baseStroke} />
      <path d="M5.2 19.5c1.1-3.5 3.6-5.2 6.8-5.2s5.7 1.7 6.8 5.2" {...baseStroke} />
    </svg>
  );
}

export function MailIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.4" {...baseStroke} />
      <path d="M4.5 7l7.5 6 7.5-6" {...baseStroke} />
    </svg>
  );
}

export function AwardIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <circle cx="12" cy="9.5" r="5.5" {...baseStroke} />
      <path d="M8.8 14.3L7.5 20.5l4.5-2.3 4.5 2.3-1.3-6.2" {...baseStroke} />
    </svg>
  );
}

export function BookOpenIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M12 6.5C9.8 5 7 4.5 3.5 4.5v13c3.5 0 6.3.5 8.5 2 2.2-1.5 5-2 8.5-2v-13c-3.5 0-6.3.5-8.5 2z" {...baseStroke} />
      <line x1="12" y1="6.5" x2="12" y2="19.5" {...baseStroke} />
    </svg>
  );
}
