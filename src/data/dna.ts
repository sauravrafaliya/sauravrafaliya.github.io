export type RoleCategory =
  | 'all'
  | 'sole-dev'
  | 'from-scratch'
  | 'team'
  | 'planning';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  industry: string;
  platform: string;
  roleLabel: string;
  roleNote?: string;
  categories: Exclude<RoleCategory, 'all'>[];
  appStoreUrl?: string;
  secondaryStoreUrl?: string;
  secondaryStoreLabel?: string;
  summary: string;
  contributions: string[];
  tech: string[];
  published: boolean;
}

export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  product: string;
  role: string;
  teamContext: string;
  status: string;
  accent: string;
  appStoreUrl: string;
  appStoreLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  built: string[];
  didNotBuild: string;
  technicalChallenge: string;
  decisionsAndApproach: string[];
  outcome: string;
  projectId: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Saurav Rafaliya',
  headline:
    'From idea to App Store — I build mobile products end to end.',
  proofLine:
    'Senior Flutter Developer · Mobile Engineer · 5 yrs · 13+ published apps (Android & iOS) · AI-Assisted Full-Stack',
  location: 'Surat, Gujarat, India',
  availability:
    'Available for full-time remote or contract · Time-zone overlap with UK, EU & US mornings (IST)',
  // Replace placeholders (email, github, resume, booking) before publishing
  contact: {
    email: 'saurav96389@gmail.com',
    isPlaceholderEmail: false,
    phoneDisplay: '+91 96389 23587',
    whatsappUrl: 'https://wa.me/919638923587',
    bookingUrl: 'https://cal.com/your-handle',
    linkedinUrl: 'https://www.linkedin.com/in/saurav-rafaliya/',
    githubUrl: 'https://github.com/sauravrafaliya',
    resumeUrl:
      'https://drive.google.com/file/d/1Y8UW_gnXHHOkDrCQfj_rfoY24PV09RG1/view?usp=sharing',
  },
};

export const TOP_THREE_LINKS = [
  {
    id: 'drinqup',
    label: 'DrinQUP',
    role: 'Dual-app realtime',
    url: 'https://apps.apple.com/in/app/drinqup/id6747036336',
  },
  {
    id: 'carecheck',
    label: 'CareCheck',
    role: 'Agora calls & stability',
    url: 'https://apps.apple.com/in/app/carecheck/id6462418570',
  },
  {
    id: 'litta',
    label: 'LITTA',
    role: 'Stripe & PayPal',
    url: 'https://apps.apple.com/in/app/litta-junk-removal-on-demand/id6443578092',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'drinqup-case',
    projectId: 'drinqup',
    category: '01 · Realtime & Dual-App Ecosystem',
    title: 'DrinQUP & Bartender',
    product: 'Two-sided hospitality ordering ecosystem (consumer + bartender apps).',
    role: 'From scratch across Flutter frontend; AI-assisted backend workflows',
    teamContext: 'Client collaboration · Dual mobile & web codebase',
    status: 'Live on App Store (now QUP: Skip the Line & QUP Staff)',
    accent: '#1eccc6',
    appStoreUrl: 'https://apps.apple.com/in/app/drinqup/id6747036336',
    appStoreLabel: 'QUP (DrinQUP)',
    secondaryUrl: 'https://apps.apple.com/in/app/drinqup-for-bartenders/id6747888574',
    secondaryLabel: 'QUP Staff (Bartender)',
    built: [
      'Both consumer and bartender Flutter applications built from scratch.',
      'Authentication, ordering workflows, push notifications, and Stripe integration.',
      'Realtime event syncing via Socket.IO backed by Supabase & PostgreSQL.',
      'Application flavours, environment separation, Shorebird OTA, and store releases.',
    ],
    didNotBuild:
      'Backend engineering was executed with AI-assisted workflows and verified manually rather than claiming independent backend-architect mastery.',
    technicalChallenge:
      'Keeping two separate apps (consumer orders and bartender fulfillment) synchronized reliably across environments while shipping updates without breaking live releases.',
    decisionsAndApproach: [
      'Separated development, staging, and production via Flutter flavours so live Stripe and notification keys stayed isolated.',
      'Used Socket.IO for live order state updates alongside Supabase/PostgreSQL persistence.',
      'Adopted Shorebird OTA for targeted Flutter fixes alongside standard Play Store & App Store pipelines.',
    ],
    outcome:
      'Both apps shipped to production across Android, iOS, and Web from scratch.',
  },
  {
    id: 'carecheck-case',
    projectId: 'carecheck',
    category: '02 · Realtime Rescue & Stability',
    title: 'CareCheck',
    product: 'Family safety and communication application.',
    role: 'Team contributor (calling, chat performance & stability)',
    teamContext: 'Multi-developer team project — not sole developer',
    status: 'Live on Apple App Store (Android & iOS)',
    accent: '#6881ed',
    appStoreUrl: 'https://apps.apple.com/in/app/carecheck/id6462418570',
    appStoreLabel: 'CareCheck App Store',
    built: [
      'Agora audio calling and Agora video calling integration.',
      'Chat performance improvements across active conversation views.',
      'Investigation and fixes for performance bottlenecks and critical stability issues.',
    ],
    didNotBuild:
      'Did not architect or build CareCheck from scratch. My scope was focused specifically on calling, chat responsiveness, and stability fixes inside an existing team codebase.',
    technicalChallenge:
      'Adding live audio/video calling and fixing sluggish chat inside a production safety app without introducing regressions to existing user flows.',
    decisionsAndApproach: [
      'Reproduced reported crashes and slowdowns directly from device logs and real user flows before patching.',
      'Isolated Agora audio/video call handling cleanly from existing chat state.',
      'Retested affected calling, deep-link, and chat paths manually across Android and iOS builds.',
    ],
    outcome:
      'Delivered Agora calling and resolved critical stability and chat performance issues in production.',
  },
  {
    id: 'litta-case',
    projectId: 'litta',
    category: '03 · Payments & Sole Ownership',
    title: 'LITTA – Junk Removal On Demand',
    product: 'On-demand waste removal booking and tracking mobile app.',
    role: 'Sole developer',
    teamContext: 'Independent mobile ownership (Android & iOS)',
    status: 'Live on Apple App Store (Android & iOS)',
    accent: '#f7a731',
    appStoreUrl: 'https://apps.apple.com/in/app/litta-junk-removal-on-demand/id6443578092',
    appStoreLabel: 'LITTA App Store',
    built: [
      'Complete Flutter application across booking and live job tracking.',
      'Dual payment integrations: Stripe and PayPal.',
      'Secure WebView authentication flow, Firebase services, and Braze engagement/notifications.',
      'Android and iOS release preparation and store deployment.',
    ],
    didNotBuild:
      'Initial product direction/design assets were supplied by the product side; public App Store updates after my handoff may include features outside my original scope.',
    technicalChallenge:
      'Shipping two payment providers (Stripe and PayPal) plus secure WebView authentication and booking state inside a single solo-maintained app.',
    decisionsAndApproach: [
      'Kept GetX state and booking flows straightforward to avoid unnecessary abstraction on a solo-owned codebase.',
      'Wired Firebase and Braze cleanly so booking lifecycle events stayed aligned with push notifications.',
      'Validated payment, authentication, and tracking flows manually end-to-end before submitting to both stores.',
    ],
    outcome:
      'Sole-developed dual-payment consumer app shipped to both Android and iOS stores.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Devsto',
    role: 'Senior Flutter Developer / Senior Developer',
    period: 'Apr 2025 – Present',
    summary:
      'Building apps from scratch across Flutter, Supabase, Firebase, and AI-assisted Node.js/PostgreSQL workflows. Managing flavours, OTA, and both store releases.',
    highlights: [
      'Shipped dual-app and cross-platform builds from scratch (DrinQUP, DrinQUP Bartender, SentiMap).',
      'Handled authentication, Edge Functions, RPC, webhooks, realtime sync, and post-launch maintenance.',
    ],
  },
  {
    company: 'Codex Lancers',
    role: 'Senior Flutter Developer',
    period: 'Feb 2024 – Mar 2025',
    summary:
      'Technical decisions, Clean Architecture with GetX and BLoC/Cubit, code reviews, and hands-on guidance for 3–4 Flutter developers.',
    highlights: [
      'Integrated Stripe, Twilio, Agora, Braze, Socket.IO, Google Maps, AWS S3, and Cloud Functions.',
      'Mentored 3–4 developers through code reviews, architecture guidance, and unblocking delivery.',
    ],
  },
  {
    company: 'SCC Infotech LLP',
    role: 'Flutter Developer',
    period: 'Jan 2022 – Feb 2024',
    summary:
      'Progressed from junior developer to independent app delivery across requirements, Firebase, REST APIs, and store releases.',
    highlights: [
      'Integrated native Android (Java/Kotlin) and iOS (Swift) features using Flutter Method Channels.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Sc. in Information Technology',
    institution: 'Uka Tarsadia University – BMIIT',
    year: '2021',
  },
  {
    degree: 'Higher Secondary (12th Science)',
    institution: 'Paramhans Vidhyabhavan',
    year: '2017',
  },
];

export const HOW_I_WORK = [
  {
    label: 'Architecture & State',
    body: 'I pick structure by project complexity and team size — GetX for fast solo builds with clear boundaries, BLoC/Cubit or Riverpod when state and team reviews demand stricter separation, and Clean Architecture where long-term layering pays off.',
  },
  {
    label: 'Testing & Quality',
    body: 'My established baseline today is manual user-flow testing, log analysis, issue reproduction, root-cause fixes, and retesting. Systematic automated unit, widget, and integration tests are the main area I am actively building next.',
  },
  {
    label: 'AI-Assisted Delivery',
    body: 'Flutter-first. For Node.js, React, Supabase, and PostgreSQL work, I give AI context, review its plan, ask counter-questions on edge cases, inspect structure and reuse, and manually test and debug the result myself.',
  },
  {
    label: 'Releases & Mentoring',
    body: 'Comfortable owning flavours, environments, Shorebird OTA, CodeMagic workflows, and Google Play / App Store releases. At Codex Lancers, I guided 3–4 developers via code reviews and Flutter architecture standards.',
  },
];

export const PUBLISHED_PROJECTS: ProjectItem[] = [
  {
    id: 'sunrise-solar',
    number: '01',
    title: 'Sunrise Solar',
    subtitle: 'Diamond inventory & discovery application',
    industry: 'Diamond Trade',
    platform: 'iOS',
    roleLabel: 'Sole Developer · End-to-End',
    roleNote:
      'Full mobile ownership from requirements through App Store delivery, including UI/UX finalization and complex multi-criteria filtering.',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/sunrise-solar/id6741023480',
    summary:
      'Specialized diamond inventory and discovery app centered on advanced multi-parameter filtering, motion animations, and draggable progress overlays.',
    contributions: [
      'End-to-end Flutter implementation from requirements to App Store delivery.',
      'UI/UX finalization, interactive overlays, and draggable task/progress pop-ups.',
      'Complex business logic, API integration, and advanced filtering engine.',
    ],
    tech: ['Flutter', 'REST APIs', 'Motion Animations', 'iOS'],
    published: true,
  },
  {
    id: 'drinqup',
    number: '02',
    title: 'DrinQUP',
    subtitle: 'Consumer app in a dual-app hospitality ecosystem',
    industry: 'Hospitality',
    platform: 'Android · iOS · Web',
    roleLabel: 'From Scratch · Dual-App',
    roleNote:
      'Flutter frontend built from scratch alongside AI-assisted Node.js/Supabase backend workflows.',
    categories: ['from-scratch'],
    appStoreUrl: 'https://apps.apple.com/in/app/drinqup/id6747036336',
    secondaryStoreUrl: 'https://apps.apple.com/in/app/drinqup-for-bartenders/id6747888574',
    secondaryStoreLabel: 'DrinQUP Bartender',
    summary:
      'Consumer ordering app paired with DrinQUP Bartender, with realtime Socket.IO updates, Stripe, flavours, and Shorebird OTA.',
    contributions: [
      'Built from scratch across Android, iOS, and Web.',
      'Authentication, Stripe payments, push notifications, and Socket.IO realtime.',
      'Supabase/PostgreSQL integration, app flavours, and store releases.',
    ],
    tech: ['Flutter', 'Supabase', 'PostgreSQL', 'Node.js', 'Socket.IO', 'Stripe', 'Shorebird'],
    published: true,
  },
  {
    id: 'drinqup-bartender',
    number: '03',
    title: 'DrinQUP Bartender',
    subtitle: 'Staff-side companion in the DrinQUP ecosystem',
    industry: 'Hospitality',
    platform: 'Android · iOS · Web',
    roleLabel: 'From Scratch · Dual-App',
    categories: ['from-scratch'],
    appStoreUrl: 'https://apps.apple.com/in/app/drinqup-for-bartenders/id6747888574',
    summary:
      'Bartender-facing companion receiving live order updates from the consumer app across shared Supabase and Socket.IO services.',
    contributions: [
      'Implemented bartender workflows paired with the consumer app.',
      'Worked across Flutter frontend and AI-assisted backend integrations.',
      'Participated in production deployment and delivery.',
    ],
    tech: ['Flutter', 'Supabase', 'PostgreSQL', 'Node.js', 'Socket.IO', 'Stripe'],
    published: true,
  },
  {
    id: 'sentimap',
    number: '04',
    title: 'SentiMap – Area Mood Map',
    subtitle: 'Anonymous area-based mood-sharing map',
    industry: 'Location & Social',
    platform: 'Android · iOS · Web',
    roleLabel: 'From Scratch · Map + Functions',
    categories: ['from-scratch'],
    appStoreUrl: 'https://apps.apple.com/in/app/sentimap/id6753980197',
    summary:
      'Anonymous geographic mood map using Google Maps overlays, Firebase Remote Config zone radius, and Firebase Functions aggregation.',
    contributions: [
      'Built from scratch across Flutter frontend and Firebase Functions.',
      'Google Maps area overlays with Remote Config-controlled radius.',
      'Mood aggregation and realtime map presentation without mandatory auth.',
    ],
    tech: ['Flutter', 'Firebase Functions', 'Remote Config', 'Google Maps'],
    published: true,
  },
  {
    id: 'gghk',
    number: '05',
    title: 'GGHK',
    subtitle: 'Hong Kong Indian community platform',
    industry: 'Community',
    platform: 'iOS',
    roleLabel: 'Sole Developer · End-to-End',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/gghk/id6736367619',
    summary:
      'Role-based community app (Admin, Member, Family Member) with events, RSVP confirmation, announcements, and profiles.',
    contributions: [
      'Sole developer from requirements through App Store delivery.',
      'Role-based access, event creation, RSVP tracking, and announcements.',
      'Cloud Firestore, Firebase Auth, FCM, and Cloud Functions integration.',
    ],
    tech: ['Flutter', 'Firestore', 'Firebase Auth', 'FCM', 'Cloud Functions'],
    published: true,
  },
  {
    id: 'litta',
    number: '06',
    title: 'LITTA – Junk Removal On Demand',
    subtitle: 'On-demand booking & tracking app',
    industry: 'On-Demand',
    platform: 'Android · iOS',
    roleLabel: 'Sole Developer',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/litta-junk-removal-on-demand/id6443578092',
    summary:
      'On-demand waste removal app with booking, tracking, Stripe & PayPal payments, Braze notifications, and secure WebView auth.',
    contributions: [
      'Sole developer across Android and iOS.',
      'Stripe and PayPal payments, Braze notifications, and WebView authentication.',
      'GetX state management, Firebase integration, and store releases.',
    ],
    tech: ['Flutter', 'Firebase', 'GetX', 'Stripe', 'PayPal', 'Braze'],
    published: true,
  },
  {
    id: 'carshops-dealer',
    number: '07',
    title: 'CarShops Dealer',
    subtitle: 'Automotive marketplace app for dealers',
    industry: 'Automotive',
    platform: 'Android · iOS',
    roleLabel: 'Sole Developer',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/carshops-dealer/id1669010400',
    summary:
      'Dealer marketplace tool covering vehicle listings, leads, photo editing/sharing, dealer web settings, QR auth, and AWS S3 storage.',
    contributions: [
      'Sole developer for vehicle listing and lead management workflows.',
      'Image editing, sharing, QR authentication, and AWS S3 media integration.',
      'Managed version control and both store deployments.',
    ],
    tech: ['Flutter', 'GetX', 'REST APIs', 'AWS S3', 'QR Auth'],
    published: true,
  },
  {
    id: 'carshops-seller',
    number: '08',
    title: 'CarShops Seller',
    subtitle: 'Seller companion in the CarShops ecosystem',
    industry: 'Automotive',
    platform: 'Android · iOS',
    roleLabel: 'Sole Developer',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/carshops-seller/id6446475341',
    summary:
      'Seller-side companion app supporting vehicle listings and marketplace workflows.',
    contributions: [
      'Sole developer for seller-side workflows and REST API integrations.',
      'Participated in AWS S3 media wiring and release deployments.',
    ],
    tech: ['Flutter', 'GetX', 'REST APIs', 'AWS S3'],
    published: true,
  },
  {
    id: 'carecheck',
    number: '09',
    title: 'CareCheck',
    subtitle: 'Family safety & communication app',
    industry: 'Safety',
    platform: 'Android · iOS',
    roleLabel: 'Team Contributor · Calls & Stability',
    roleNote:
      'Team project — NOT a sole-developer app. My confirmed scope was chat performance, Agora audio/video calling, and stability fixes.',
    categories: ['team'],
    appStoreUrl: 'https://apps.apple.com/in/app/carecheck/id6462418570',
    summary:
      'Family safety communication app where I delivered Agora audio/video calling, chat responsiveness fixes, and critical stability improvements.',
    contributions: [
      'Improved chat performance across active threads.',
      'Implemented Agora audio calling and video calling.',
      'Resolved critical performance and stability issues.',
    ],
    tech: ['Flutter', 'Firebase', 'Agora', 'Deep Links'],
    published: true,
  },
  {
    id: 'global-gps-monitor',
    number: '10',
    title: 'Global GPS Monitor',
    subtitle: 'Real-time asset & GPS tracking app',
    industry: 'Telemetry',
    platform: 'iOS',
    roleLabel: 'Sole Developer · WebSocket',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/global-gps-monitor/id1281448178',
    summary:
      'Live asset and GPS tracking app with WebSocket updates, trip filtering, dynamic charts, Google Maps, and localization.',
    contributions: [
      'Sole iOS developer integrating live WebSocket streams and Google Maps.',
      'Implemented trip filtering, dynamic charts, and internationalization.',
      'Managed App Store release process.',
    ],
    tech: ['Flutter', 'WebSocket', 'Provider', 'Google Maps', 'i18n'],
    published: true,
  },
  {
    id: 'diz',
    number: '11',
    title: 'Diz',
    subtitle: 'Intercity ride-sharing (Rider & Driver modes)',
    industry: 'Mobility',
    platform: 'Mobile',
    roleLabel: 'Planning, Research & Review',
    roleNote:
      'Primarily planning, third-party research, task breakdown, code review, and coordination — less direct coding.',
    categories: ['planning'],
    appStoreUrl: 'https://apps.apple.com/in/app/diz/id6535669536',
    summary:
      'Dual-mode intercity ride-sharing app where I handled requirement analysis, SDK research, task breakdown, and implementation review.',
    contributions: [
      'Researched third-party services and broke requirements into trackable tasks.',
      'Reviewed code quality and suggested notification/UX improvements.',
    ],
    tech: ['Firestore', 'Firebase Auth', 'FCM', 'Cloud Functions'],
    published: true,
  },
  {
    id: 'sunrise-diamonds',
    number: '12',
    title: 'Sunrise Diamonds',
    subtitle: 'Diamond inventory & discovery app',
    industry: 'Diamond Trade',
    platform: 'iOS',
    roleLabel: 'Sole Developer · End-to-End',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/sunrise-diamonds/id937708660',
    summary:
      'End-to-end iOS diamond catalog app with the same sole-developer ownership scope as Sunrise Solar.',
    contributions: [
      'Requirements understanding, UI/UX finalization, API integration, and delivery.',
      'Built business logic and creative interactive interface patterns.',
    ],
    tech: ['Flutter', 'REST APIs', 'iOS'],
    published: true,
  },
  {
    id: 'connectgia',
    number: '13',
    title: 'ConnectGIA',
    subtitle: 'Diamond inventory & discovery app',
    industry: 'Diamond Trade',
    platform: 'iOS',
    roleLabel: 'Sole Developer · End-to-End',
    categories: ['sole-dev'],
    appStoreUrl: 'https://apps.apple.com/in/app/connectgia/id6747411329',
    summary:
      'End-to-end iOS diamond discovery app sharing core inventory concepts with Sunrise Solar plus distinct features.',
    contributions: [
      'Sole developer owning end-to-end mobile delivery and UI/UX finalization.',
      'Implemented advanced filtering, complex business logic, and interactive UI.',
    ],
    tech: ['Flutter', 'REST APIs', 'Advanced Filtering', 'iOS'],
    published: true,
  },
];

export const ADDITIONAL_PROJECTS: ProjectItem[] = [
  {
    id: 'rola-ai',
    number: 'A1',
    title: 'Rola.ai – Crypto Community',
    subtitle: 'IAP, Customer.io & rich iOS notification service extension',
    industry: 'Community',
    platform: 'Android · iOS',
    roleLabel: 'Feature Contributor',
    categories: ['team'],
    summary:
      'Implemented in-app purchases, Customer.io, an iOS notification service extension for rich images, and CodeMagic deployment workflows.',
    contributions: [
      'Implemented in-app purchases and Customer.io integration.',
      'Built iOS notification service extension for rich image notifications.',
      'Worked on CodeMagic workflows with BLoC/Cubit and HTTP APIs.',
    ],
    tech: ['Flutter', 'BLoC/Cubit', 'Customer.io', 'IAP', 'CodeMagic'],
    published: false,
  },
  {
    id: 'local-business-pro',
    number: 'A2',
    title: 'Local Business Pro – AI Assistant',
    subtitle: 'Twilio voice calling, realtime chat & call recording playback',
    industry: 'Communications',
    platform: 'Android · iOS',
    roleLabel: 'Mobile Contributor',
    categories: ['team'],
    summary:
      'Integrated Twilio voice calling on Android & iOS inside a BLoC architecture alongside realtime chat, notifications, and recording playback.',
    contributions: [
      'Implemented Twilio voice calling on Android and iOS.',
      'Built BLoC architecture, realtime chat, and call recording audio playback.',
    ],
    tech: ['Flutter', 'BLoC', 'Twilio Voice', 'Audio Playback'],
    published: false,
  },
  {
    id: 'teamtracker',
    number: 'A3',
    title: 'TeamTracker',
    subtitle: 'Attendance, task timing & screenshot capture from scratch',
    industry: 'Productivity',
    platform: 'Cross-Platform',
    roleLabel: 'From Scratch',
    categories: ['from-scratch'],
    summary:
      'Employee tracking app with database design, punch-in/out, breaks, task timers, screenshot capture, and productivity calculations.',
    contributions: [
      'Designed database structure and built the app from scratch.',
      'Implemented session management, task timers, and secure screenshot uploads.',
    ],
    tech: ['Flutter', 'Database Design', 'Session Management'],
    published: false,
  },
  {
    id: 'caregiver-check-in',
    number: 'A4',
    title: 'Caregiver Check-In',
    subtitle: 'Wellness check-in & alert escalation with Twilio OTP',
    industry: 'Health & Safety',
    platform: 'Mobile + Backend',
    roleLabel: 'From Scratch · AI-Assisted',
    roleNote:
      'Frontend and backend built from scratch with Flutter, Node.js, and PostgreSQL using structured AI-assisted workflows.',
    categories: ['from-scratch'],
    summary:
      'Check-in app for elderly and solo living featuring Twilio OTP login, scheduled wellness check-ins, and alert escalation.',
    contributions: [
      'Built app and backend workflows from scratch with AI-assisted delivery.',
      'Implemented Twilio OTP auth, check-in schedules, and escalation alerts.',
    ],
    tech: ['Flutter', 'Node.js', 'PostgreSQL', 'Twilio OTP'],
    published: false,
  },
];
