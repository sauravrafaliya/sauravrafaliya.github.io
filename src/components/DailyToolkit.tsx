import { useState } from 'react';

interface ToolkitItem {
  id: string;
  label: string;
  color: string;
  note?: string;
  /** True when the icon is multi-tone and should render as <img> grayscale -> color */
  fullColorImg?: boolean;
}

interface ToolkitRow {
  category: string;
  accent: string;
  items: ToolkitItem[];
}

const TOOLKIT_ROWS: ToolkitRow[] = [
  {
    category: 'Mobile & Native',
    accent: '#1eccc6',
    items: [
      { id: 'flutter', label: 'Flutter', color: '#45d1fd', note: 'Core mastery' },
      { id: 'dart', label: 'Dart', color: '#29b6f6', note: 'Core mastery' },
      { id: 'android', label: 'Android', color: '#3ddc84', note: 'Store releases' },
      { id: 'apple', label: 'iOS', color: '#f5f0e7', note: 'App Store releases' },
      { id: 'kotlin', label: 'Kotlin', color: '#a97bff', note: 'Method Channels' },
      { id: 'swift', label: 'Swift', color: '#f05138', note: 'Method Channels & NSE' },
    ],
  },
  {
    category: 'Backend, Data & Realtime',
    accent: '#6881ed',
    items: [
      { id: 'firebase', label: 'Firebase', color: '#ffca28', note: 'Firestore · Auth · FCM · Functions' },
      { id: 'supabase', label: 'Supabase', color: '#3ecf8e', note: 'Edge Functions · RPC · Realtime' },
      { id: 'postgres', label: 'PostgreSQL', color: '#6fa8dc', note: 'AI-assisted · App schemas' },
      { id: 'mysql', label: 'MySQL', color: '#4479a1', note: 'Relational data' },
      { id: 'sqlite', label: 'SQLite', color: '#61a5e8', note: 'Local persistence' },
      { id: 'node', label: 'Node.js', color: '#68a063', note: 'AI-assisted backend' },
      { id: 'express', label: 'Express', color: '#f5f0e7', note: 'AI-assisted REST APIs' },
      { id: 'socketio', label: 'Socket.IO', color: '#f5f0e7', note: 'Dual-app realtime' },
      { id: 'agora', label: 'Agora', color: '#099dfd', note: 'Audio & video calls' },
      { id: 'googlemaps', label: 'Google Maps', color: '#34a853', note: 'Live overlays & tracking' },
    ],
  },
  {
    category: 'Payments, Comms & Web',
    accent: '#f7a731',
    items: [
      { id: 'stripe', label: 'Stripe', color: '#8a85ff', note: 'Consumer payments' },
      { id: 'paypal', label: 'PayPal', color: '#009cde', note: 'Dual gateway checkout' },
      { id: 'twilio', label: 'Twilio', color: '#f22f46', note: 'Voice calling & OTP' },
      { id: 'amazons3', label: 'AWS S3', color: '#ff9900', note: 'Media storage' },
      { id: 'react', label: 'React', color: '#61dafb', note: 'AI-assisted web UI' },
      { id: 'nextjs', label: 'Next.js', color: '#f5f0e7', note: 'AI-assisted web apps' },
      { id: 'javascript', label: 'JavaScript', color: '#f7df1e', note: 'Web & functions' },
      { id: 'typescript', label: 'TypeScript', color: '#3178c6', note: 'AI-assisted web & APIs' },
    ],
  },
  {
    category: 'Daily Workflow, Release & AI',
    accent: '#f3e78b',
    items: [
      { id: 'git', label: 'Git', color: '#f05032', note: 'Daily version control' },
      { id: 'github', label: 'GitHub', color: '#f5f0e7', note: 'PR reviews & repos' },
      { id: 'gitlab', label: 'GitLab', color: '#fc6d26', note: 'Team workflows' },
      { id: 'sourcetree', label: 'SourceTree', color: '#2684ff', note: 'Git GUI' },
      { id: 'postman', label: 'Postman', color: '#ff6c37', note: 'API testing' },
      { id: 'swagger', label: 'Swagger', color: '#85ea2d', note: 'API contracts' },
      { id: 'androidstudio', label: 'Android Studio', color: '#3ddc84', note: 'Daily IDE' },
      { id: 'xcode', label: 'Xcode', color: '#147efb', note: 'iOS builds & signing' },
      { id: 'docker', label: 'Docker', color: '#2496ed', note: 'Local environments' },
      { id: 'codemagic', label: 'CodeMagic', color: '#3e84f8', note: 'CI/CD releases' },
      { id: 'shorebird', label: 'Shorebird OTA', color: '#d1c2b0', note: 'Flutter OTA patches', fullColorImg: true },
      { id: 'claude', label: 'Claude', color: '#d97757', note: 'AI planning & coding' },
      { id: 'openai', label: 'Codex / OpenAI', color: '#f5f0e7', note: 'AI-assisted workflows' },
      { id: 'cursor', label: 'Cursor', color: '#f5f0e7', note: 'Daily AI editor' },
      { id: 'githubcopilot', label: 'Copilot', color: '#f5f0e7', note: 'Inline assistance' },
    ],
  },
];

/**
 * Clean, borderless full-breadth wall of 37 real official brand SVG icons
 * confirmed in Saurav's professional history.
 * Monochrome warm cream at rest -> exact official brand color on hover.
 */
export function DailyToolkit() {
  const [hovered, setHovered] = useState<ToolkitItem | null>(null);

  return (
    <div id="toolkit" className="mt-16 scroll-mt-24 border-t border-[#a8a8a2]/14 pt-12">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <h3 className="font-editorial text-[1.75rem] font-normal text-[#f5f0e7]">
          Daily toolkit
        </h3>
        <div className="min-h-[20px] text-[12.5px]">
          {hovered ? (
            <span className="text-[#f5f0e7]">
              <span
                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle"
                style={{ backgroundColor: hovered.color }}
              />
              {hovered.label}
              {hovered.note && (
                <span className="ml-2 text-[#a8a8a2]">— {hovered.note}</span>
              )}
            </span>
          ) : (
            <span className="text-[#a8a8a2]/70">
              39 tools used across mobile, backend, release &amp; AI workflows
            </span>
          )}
        </div>
      </div>

      <div className="mt-8 space-y-7">
        {TOOLKIT_ROWS.map((row) => (
          <div key={row.category} className="grid gap-3 sm:grid-cols-12 sm:items-center">
            <p
              className="text-[11px] uppercase tracking-[0.12em] sm:col-span-3"
              style={{ color: row.accent }}
            >
              {row.category}
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:col-span-9">
              {row.items.map((item) => {
                const isActive = hovered?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHovered(item)}
                    onMouseLeave={() => setHovered((c) => (c?.id === item.id ? null : c))}
                    onFocus={() => setHovered(item)}
                    onBlur={() => setHovered(null)}
                    title={item.note ? `${item.label} — ${item.note}` : item.label}
                    aria-label={item.note ? `${item.label}: ${item.note}` : item.label}
                    className={`group flex h-10 w-10 items-center justify-center rounded-xl border bg-[#0e0e11] transition-all duration-200 ${
                      isActive
                        ? '-translate-y-0.5 border-[#f5f0e7]/35'
                        : 'border-[#f5f0e7]/10 hover:-translate-y-0.5 hover:border-[#f5f0e7]/28'
                    }`}
                  >
                    {item.fullColorImg ? (
                      <img
                        src={`${import.meta.env.BASE_URL}tech-icons/${item.id}.svg`}
                        alt=""
                        aria-hidden="true"
                        className={`h-[20px] w-[20px] object-contain transition-all duration-200 ${
                          isActive
                            ? 'grayscale-0 opacity-100'
                            : 'grayscale opacity-80 brightness-110'
                        }`}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundColor: isActive ? item.color : '#d8d5ce',
                          WebkitMaskImage: `url(${import.meta.env.BASE_URL}tech-icons/${item.id}.svg)`,
                          maskImage: `url(${import.meta.env.BASE_URL}tech-icons/${item.id}.svg)`,
                          WebkitMaskRepeat: 'no-repeat',
                          maskRepeat: 'no-repeat',
                          WebkitMaskPosition: 'center',
                          maskPosition: 'center',
                          WebkitMaskSize: 'contain',
                          maskSize: 'contain',
                        }}
                        className="block h-[18px] w-[18px] transition-colors duration-200"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
