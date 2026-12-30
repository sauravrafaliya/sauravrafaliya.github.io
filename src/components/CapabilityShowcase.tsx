import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppIconBadge } from './AppIconBadge';
import { ArrowUpRightIcon } from './CounterformIcons';

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

type CapId =
  | 'mobile-native'
  | 'realtime'
  | 'payments'
  | 'architecture'
  | 'release'
  | 'ai-fullstack';

interface Capability {
  id: CapId;
  title: string;
  shortLine: string;
  accent: string;
  ownershipLabel: string;
  summary: string;
  stack: string;
  proofApps: { id: string; name: string; url?: string }[];
}

const CAPABILITIES: Capability[] = [
  {
    id: 'mobile-native',
    title: 'Flutter & Native Bridges',
    shortLine: 'Android · iOS · Method Channels',
    accent: '#1eccc6',
    ownershipLabel: 'Core mastery · Independent',
    summary:
      'Production cross-platform apps across Android and iOS, dropping cleanly into Java/Kotlin and Swift via Method Channels whenever device-level capabilities go beyond plugins.',
    stack: 'Flutter, Dart, Android, iOS, Flutter Web, Kotlin, Java, Swift, Method Channels',
    proofApps: [
      { id: 'sunrise-solar', name: 'Sunrise Solar', url: 'https://apps.apple.com/in/app/sunrise-solar/id6741023480' },
      { id: 'gghk', name: 'GGHK', url: 'https://apps.apple.com/in/app/gghk/id6736367619' },
      { id: 'carshops-dealer', name: 'CarShops Dealer', url: 'https://apps.apple.com/in/app/carshops-dealer/id1669010400' },
    ],
  },
  {
    id: 'realtime',
    title: 'Realtime & Calling',
    shortLine: 'Socket.IO · Agora · WebSocket',
    accent: '#6881ed',
    ownershipLabel: 'Core mastery · Production shipped',
    summary:
      'Live two-sided order syncing, WebSocket telemetry tracking, Agora audio/video calling, and chat responsiveness fixes — built and debugged inside live consumer products.',
    stack: 'Socket.IO, Agora A/V, Twilio Voice, WebSocket, FCM, Push Notifications',
    proofApps: [
      { id: 'drinqup', name: 'DrinQUP', url: 'https://apps.apple.com/in/app/drinqup/id6747036336' },
      { id: 'carecheck', name: 'CareCheck', url: 'https://apps.apple.com/in/app/carecheck/id6462418570' },
      { id: 'global-gps-monitor', name: 'Global GPS Monitor', url: 'https://apps.apple.com/in/app/global-gps-monitor/id1281448178' },
    ],
  },
  {
    id: 'payments',
    title: 'Payments & Auth Flows',
    shortLine: 'Stripe · PayPal · Secure WebView',
    accent: '#f7a731',
    ownershipLabel: 'Core mastery · Production shipped',
    summary:
      'Integrating dual payment providers, in-app purchases, QR-based login, Twilio OTP, and secure WebView authentication with manual end-to-end validation before store review.',
    stack: 'Stripe, PayPal, In-App Purchases, Twilio OTP, Firebase Auth, QR Auth, WebView',
    proofApps: [
      { id: 'litta', name: 'LITTA', url: 'https://apps.apple.com/in/app/litta-junk-removal-on-demand/id6443578092' },
      { id: 'drinqup', name: 'DrinQUP', url: 'https://apps.apple.com/in/app/drinqup/id6747036336' },
      { id: 'rola-ai', name: 'Rola.ai' },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & State',
    shortLine: 'Clean layers · Right-sized state',
    accent: '#18d161',
    ownershipLabel: 'Core mastery · Team guidance',
    summary:
      'I pick GetX for fast solo apps, BLoC/Cubit for larger team reviews, and Riverpod when composable DI fits best — separating Presentation, Domain, and Data only as far as complexity warrants.',
    stack: 'Clean Architecture, MVVM, Repository Pattern, BLoC/Cubit, GetX, Riverpod, Provider',
    proofApps: [
      { id: 'connectgia', name: 'ConnectGIA', url: 'https://apps.apple.com/in/app/connectgia/id6747411329' },
      { id: 'sunrise-diamonds', name: 'Sunrise Diamonds', url: 'https://apps.apple.com/in/app/sunrise-diamonds/id937708660' },
      { id: 'local-business-pro', name: 'Local Business Pro' },
    ],
  },
  {
    id: 'release',
    title: 'Release & Maintenance',
    shortLine: '13+ apps · Flavours · Shorebird OTA',
    accent: '#f3e78b',
    ownershipLabel: 'End-to-end ownership',
    summary:
      'Managing dev/staging/prod flavours, versioning, CodeMagic workflows, Shorebird OTA patches, Play Store & App Store submissions, and log-based post-launch debugging.',
    stack: 'Google Play, App Store, Shorebird OTA, CodeMagic, Flavours, Log Debugging',
    proofApps: [
      { id: 'sentimap', name: 'SentiMap', url: 'https://apps.apple.com/in/app/sentimap/id6753980197' },
      { id: 'drinqup-bartender', name: 'DrinQUP Bartender', url: 'https://apps.apple.com/in/app/drinqup-for-bartenders/id6747888574' },
      { id: 'carshops-seller', name: 'CarShops Seller', url: 'https://apps.apple.com/in/app/carshops-seller/id6446475341' },
    ],
  },
  {
    id: 'ai-fullstack',
    title: 'AI-Assisted Full-Stack',
    shortLine: 'Node · Supabase · Postgres · React',
    accent: '#9e34e3',
    ownershipLabel: 'AI-assisted delivery · Reviewed & tested',
    summary:
      'Flutter-first. For backend and web tasks, I share requirements with AI, challenge its plan, audit structure and reuse, and manually test and debug every flow myself — distinct from my independent Flutter mastery.',
    stack: 'Node.js, Express, Supabase (Edge Functions, RPC), PostgreSQL, Webhooks, React, TypeScript',
    proofApps: [
      { id: 'drinqup', name: 'DrinQUP', url: 'https://apps.apple.com/in/app/drinqup/id6747036336' },
      { id: 'caregiver-check-in', name: 'Caregiver Check-In' },
      { id: 'teamtracker', name: 'TeamTracker' },
    ],
  },
];

/**
 * Six bespoke Counterform-inspired animated SVG capability emblems.
 * Rules honored:
 * - 1.5px even rounded stroke, generous empty space, monochrome-first
 * - Active state changes shape & introduces ONE restrained spectral accent
 * - Motion EXPLAINS the capability (no bounce, no 4-point AI star, no idle spam)
 */
function CapabilityGlyph({
  id,
  active,
  accent,
}: {
  id: CapId;
  active: boolean;
  accent: string;
}) {
  const strokeColor = active ? '#f5f0e7' : '#a8a8a2';
  const strokeProps = {
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none' as const,
  };

  switch (id) {
    case 'mobile-native':
      // Two platform planes bridged by a traveling signal stroke
      return (
        <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
          <motion.rect
            x="9"
            y="10"
            width="14"
            height="32"
            rx="3.5"
            {...strokeProps}
            stroke={strokeColor}
            animate={{ x: active ? -1.5 : 0 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
          <motion.rect
            x="29"
            y="13"
            width="14"
            height="26"
            rx="3.5"
            {...strokeProps}
            stroke={strokeColor}
            strokeOpacity={active ? 1 : 0.72}
            animate={{ x: active ? 1.5 : 0 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
          {/* Bridge signal */}
          <motion.path
            d="M19 26h14"
            {...strokeProps}
            stroke={active ? accent : strokeColor}
            initial={false}
            animate={{
              pathLength: active ? 1 : 0.55,
              opacity: active ? 1 : 0.65,
            }}
            transition={{ duration: 0.42, ease: CALM_EASE }}
          />
          <motion.circle
            cx="26"
            cy="26"
            r={active ? 2.4 : 1.6}
            fill={active ? accent : strokeColor}
            animate={{ cx: active ? [20, 32, 26] : 26 }}
            transition={{ duration: 0.62, ease: CALM_EASE }}
          />
        </svg>
      );

    case 'realtime':
      // Symmetric Counterform waveform with upright lens peak (pulses only when active!)
      return (
        <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
          {[
            { x: 10, h: 10, d: 0.1 },
            { x: 17, h: 20, d: 0 },
            { x: 35, h: 20, d: 0.08 },
            { x: 42, h: 10, d: 0.16 },
          ].map((bar) => (
            <motion.line
              key={bar.x}
              x1={bar.x}
              x2={bar.x}
              {...strokeProps}
              stroke={active ? strokeColor : '#a8a8a2'}
              animate={
                active
                  ? {
                      y1: [26 - bar.h / 2, 26 - bar.h * 0.72, 26 - bar.h / 2],
                      y2: [26 + bar.h / 2, 26 + bar.h * 0.72, 26 + bar.h / 2],
                    }
                  : { y1: 26 - bar.h / 2, y2: 26 + bar.h / 2 }
              }
              transition={
                active
                  ? { duration: 1.5, repeat: Infinity, delay: bar.d, ease: 'easeInOut' }
                  : { duration: 0.3, ease: CALM_EASE }
              }
            />
          ))}
          {/* Center upright lens peak (2.6:1 proportion echoing Counterform) */}
          <motion.path
            d="M26 11 Q31.5 26 26 41 Q20.5 26 26 11 Z"
            {...strokeProps}
            stroke={active ? accent : strokeColor}
            fill={active ? accent : 'none'}
            fillOpacity={active ? 0.22 : 0}
            animate={{ scaleY: active ? 1.04 : 1 }}
            style={{ transformOrigin: '26px 26px' }}
            transition={{ duration: 0.34, ease: CALM_EASE }}
          />
        </svg>
      );

    case 'payments':
      // Rounded shield/card hull with check stroke drawing cleanly on active
      return (
        <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
          <path
            d="M26 8l15 5.6v12.2c0 9.6-6.2 15.2-15 18.2-8.8-3-15-8.6-15-18.2V13.6L26 8z"
            {...strokeProps}
            stroke={strokeColor}
            fill={active ? accent : 'none'}
            fillOpacity={active ? 0.14 : 0}
          />
          <motion.path
            d="M19.5 26.2l4.4 4.4 8.6-9"
            {...strokeProps}
            stroke={active ? accent : strokeColor}
            strokeWidth={1.75}
            initial={false}
            animate={{ pathLength: active ? 1 : 0.85, opacity: active ? 1 : 0.8 }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
          />
        </svg>
      );

    case 'architecture':
      // Three parallel stacked layers separating calmly to reveal boundaries
      return (
        <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
          <motion.path
            d="M26 28l15 7-15 7-15-7 15-7z"
            {...strokeProps}
            stroke={strokeColor}
            strokeOpacity={0.75}
            animate={{ y: active ? 3.5 : 0 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
          <motion.path
            d="M26 20l15 7-15 7-15-7 15-7z"
            {...strokeProps}
            stroke={strokeColor}
            fill={active ? '#0e0e11' : 'none'}
            animate={{ y: 0 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
          <motion.path
            d="M26 12l15 7-15 7-15-7 15-7z"
            {...strokeProps}
            stroke={active ? accent : strokeColor}
            fill={active ? accent : 'none'}
            fillOpacity={active ? 0.2 : 0}
            animate={{ y: active ? -3.5 : 0 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
        </svg>
      );

    case 'release':
      // Horizon arc + steady orbital shipping marker advancing cleanly
      return (
        <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
          <circle
            cx="26"
            cy="26"
            r="15"
            {...strokeProps}
            stroke={strokeColor}
            strokeOpacity={0.28}
          />
          <motion.circle
            cx="26"
            cy="26"
            r="15"
            {...strokeProps}
            stroke={active ? accent : strokeColor}
            strokeDasharray="94.25"
            initial={false}
            animate={{ strokeDashoffset: active ? 0 : 34 }}
            style={{ transformOrigin: '26px 26px', rotate: -90 }}
            transition={{ duration: 0.62, ease: CALM_EASE }}
          />
          <motion.path
            d="M26 32V20M21.5 24.5L26 20l4.5 4.5"
            {...strokeProps}
            stroke={active ? accent : strokeColor}
            animate={{ y: active ? -2 : 0 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
        </svg>
      );

    case 'ai-fullstack':
      // Two human-anchor brackets framing a modular center block (ZERO 4-point star!)
      return (
        <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
          <motion.path
            d="M15 16l-5 10 5 10"
            {...strokeProps}
            stroke={strokeColor}
            animate={{ x: active ? -2 : 0 }}
            transition={{ duration: 0.34, ease: CALM_EASE }}
          />
          <motion.path
            d="M37 16l5 10-5 10"
            {...strokeProps}
            stroke={strokeColor}
            animate={{ x: active ? 2 : 0 }}
            transition={{ duration: 0.34, ease: CALM_EASE }}
          />
          <motion.rect
            x="20"
            y="19"
            width="12"
            height="14"
            rx="3"
            {...strokeProps}
            stroke={active ? accent : strokeColor}
            fill={active ? accent : 'none'}
            fillOpacity={active ? 0.2 : 0}
            animate={{ scale: active ? 1.08 : 1 }}
            style={{ transformOrigin: '26px 26px' }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
          <motion.path
            d="M23 26h6"
            {...strokeProps}
            stroke={active ? '#f5f0e7' : strokeColor}
            animate={{ pathLength: active ? 1 : 0.6 }}
            transition={{ duration: 0.36, ease: CALM_EASE }}
          />
        </svg>
      );
  }
}

export function CapabilityShowcase() {
  const [selectedId, setSelectedId] = useState<CapId>('mobile-native');
  const activeCap = CAPABILITIES.find((c) => c.id === selectedId) ?? CAPABILITIES[0];

  return (
    <div className="mt-12">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <p className="text-[11px] uppercase tracking-[0.12em] text-[#a8a8a2]/70">
          Capabilities · select to inspect ownership &amp; live proof
        </p>
        <p className="text-[12px] text-[#a8a8a2]/65">
          Outline = at rest · Solid accent = active
        </p>
      </div>

      {/* Borderless 3x2 hairline editorial iconography grid */}
      <div className="mt-5 grid grid-cols-1 divide-y divide-[#a8a8a2]/12 border-y border-[#a8a8a2]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
        {CAPABILITIES.map((cap, idx) => {
          const isActive = cap.id === selectedId;
          return (
            <button
              key={cap.id}
              type="button"
              onClick={() => setSelectedId(cap.id)}
              onMouseEnter={() => setSelectedId(cap.id)}
              aria-pressed={isActive}
              className={`group flex flex-col items-start px-1 py-7 text-left transition-colors sm:px-5 ${
                idx < 3 ? 'lg:border-b lg:border-[#a8a8a2]/12' : ''
              } ${
                idx % 3 !== 2 ? 'lg:border-r lg:border-[#a8a8a2]/12' : ''
              } ${
                idx < 4 ? 'sm:max-lg:border-b sm:max-lg:border-[#a8a8a2]/12' : ''
              } ${
                idx % 2 === 0 ? 'sm:max-lg:border-r sm:max-lg:border-[#a8a8a2]/12' : ''
              } ${isActive ? 'bg-[#0e0e11]/80' : 'hover:bg-[#0e0e11]/40'}`}
            >
              <CapabilityGlyph
                id={cap.id}
                active={isActive}
                accent={cap.accent}
              />

              <h3
                className={`font-editorial mt-5 text-[21px] leading-snug transition-colors ${
                  isActive ? 'text-[#f5f0e7]' : 'text-[#f5f0e7]/85'
                }`}
              >
                {cap.title}
              </h3>

              <p className="mt-1 text-[13px] text-[#a8a8a2]/80">
                {cap.shortLine}
              </p>

              {/* Subtle shape/color active underline */}
              <motion.span
                className="mt-4 h-[2px] rounded-full"
                style={{ backgroundColor: cap.accent }}
                animate={{
                  width: isActive ? 28 : 10,
                  opacity: isActive ? 1 : 0.25,
                }}
                transition={{ duration: 0.28, ease: CALM_EASE }}
              />
            </button>
          );
        })}
      </div>

      {/* Calm open readout panel for selected capability */}
      <div className="min-h-[156px] border-b border-[#a8a8a2]/12 bg-[#0e0e11]/45 px-5 py-7 sm:px-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCap.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: CALM_EASE }}
            className="grid gap-6 md:grid-cols-12"
          >
            <div className="md:col-span-7">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeCap.accent }}
                  aria-hidden="true"
                />
                <span className="text-[12px] tracking-[0.04em] text-[#a8a8a2]">
                  {activeCap.ownershipLabel}
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#f5f0e7]/92">
                {activeCap.summary}
              </p>
              <p className="mt-3 text-[13px] text-[#a8a8a2]/80">
                {activeCap.stack}
              </p>
            </div>

            <div className="flex flex-col justify-between md:col-span-5 md:border-l md:border-[#a8a8a2]/12 md:pl-7">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#a8a8a2]/70">
                  Live &amp; confirmed proof
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {activeCap.proofApps.map((app) =>
                    app.url ? (
                      <a
                        key={app.name}
                        href={app.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center justify-between border-b border-[#a8a8a2]/10 pb-2 text-[14px] text-[#f5f0e7] transition-colors hover:border-[#f3e78b] hover:text-[#f3e78b]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <AppIconBadge appId={app.id} name={app.name} size={26} />
                          <span>{app.name}</span>
                        </span>
                        <ArrowUpRightIcon
                          size={14}
                          className="text-[#a8a8a2]/70 group-hover:text-[#f3e78b]"
                        />
                      </a>
                    ) : (
                      <span
                        key={app.name}
                        className="group inline-flex items-center gap-2.5 border-b border-[#a8a8a2]/10 pb-2 text-[14px] text-[#a8a8a2]"
                      >
                        <AppIconBadge appId={app.id} name={app.name} size={26} />
                        <span>
                          {app.name}
                          <span className="ml-2 text-[11px] text-[#a8a8a2]/60">
                            (Additional)
                          </span>
                        </span>
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
