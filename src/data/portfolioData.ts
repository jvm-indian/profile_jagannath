export type ProjectCategory = 'All' | 'Circular & IoT' | 'AI & Vision' | 'Full-Stack';

export interface SubModuleLink {
  name: string;
  subtitle: string;
  url: string;
  details: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  stripTitle: [string, string];
  title: string;
  roleOrMeta: string;
  category: Exclude<ProjectCategory, 'All'>;
  stripDescription: string;
  summary: string;
  stack: string[];
  iconKey: 'recycle' | 'eye' | 'route' | 'sprout' | 'book' | 'pulse';
  liveUrl?: string;
  githubUrl?: string;
  award?: string;
  highlights: string[];
  subModules?: SubModuleLink[];
  architectureNotes?: { label: string; value: string }[];
}

export const PROFILE = {
  name: 'Jagannatha V Murthy',
  monogram: 'JVM',
  location: 'Bengaluru, India',
  phone: '+91 8431413473',
  email: 'jagannatha.vm@gmail.com',
  linkedin: 'https://linkedin.com/in/jagannatha-vedamurthy-171610381',
  github: 'https://github.com/jvm-indian',
  resumePath: '/assets/aistudio/Jagannatha_V_Murthy_Resume__3__f7939768.pdf',
  summary:
    'Final-year Computer Science student building applied AI and IoT products for social impact, from sensor-and-vision waste classification to camera-based therapy games. Smart India Hackathon 2025 National Finalist and multiple hackathon winner.',
  leadParagraphs: [
    'Final-year Computer Science student at SJB Institute of Technology, Bengaluru (CGPA 8.35/10), building applied AI and IoT products for social impact.',
    'From sensor-and-vision waste classification (94% segregation accuracy) to camera-based therapy games. SIH 2025 National Finalist and multiple hackathon winner.',
  ],
};

export const HERO_MEDIA = {
  video1080:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/409763c0-95f4-49d3-a601-dc564d55072b.mp4',
  video720:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b3718419-7a0a-478d-bfb0-0ff8bef7f3f7.mp4',
  poster:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2307e4bf-be39-42b4-b579-e168aeccabf0.jpg',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'punarnava',
    index: '01',
    stripTitle: ['Punarnava', 'Circular Waste AI'],
    title: 'Punarnava (formerly EcoChainAI)',
    roleOrMeta: 'Team Lead · Django, YOLO, IoT, React, TypeScript',
    category: 'Circular & IoT',
    stripDescription:
      'YOLO camera classification cross-checked against physical IoT sensors for 94% accuracy, uniting T2A, Cow Dung Bank, and Kabadiwala.',
    summary:
      'AI & IoT circular waste platform connecting waste generation, verified collection, resource routing, and payouts across households, temples, farmers, and informal scrap collectors.',
    stack: [
      'Django',
      'FastAPI',
      'Node.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Flutter',
      'YOLO',
      'TensorFlow / Keras',
      'ESP32 / Arduino',
      'MongoDB / Supabase',
      'Docker',
      'AWS',
    ],
    iconKey: 'recycle',
    liveUrl: 'https://django-semihack-vibe-coders.vercel.app/',
    award:
      'Winner, National-Level Project Expo & Build For Campus Django Semi-Hackathon (2026)',
    highlights: [
      'Determined waste type by cross-checking YOLO camera image classification against physical IoT sensor data, achieving 94% segregation accuracy.',
      'Shipped a live telemetry dashboard for value recovery and an institutional leaderboard to drive engagement.',
      'Designed a unified reward wallet and verified pickups using GPS tracking and offline-first plain-text SMS OTP across three waste streams.',
      '2026 Build (Team TRISHUL, Team ID 121417) expands SIH 2025 concept into a practical software-first loop anchored to MoHUA data (19.83% of India’s 1,66,096 tonnes/day urban waste unprocessed).',
    ],
    subModules: [
      {
        name: 'T2A (Temple to Ayurveda)',
        subtitle: 'SIH 2025 National Finalist · Ritual & Household Organics',
        url: 'https://hindu-green.vercel.app/',
        details: [
          'Diverts flowers, coconut shells, milk/rice offerings, cloth, and household organics into Ayurvedic oils, incense, organic colors, activated charcoal, handicrafts, eco-fabrics, bio-fertilizers, and compost/biogas.',
          'Uses GPS-tracked collection vehicles, weighbridge logging, and offline plain-text SMS OTP verification so non-smartphone households can confirm clean pickups.',
          'Optional ESP32 smart bin telemetry layer while remaining deployable as a pure-software pilot.',
        ],
      },
      {
        name: 'Digital Cow Dung Bank',
        subtitle: 'Bio-Energy & Compost Stream · GOBARdhan-Linked',
        url: 'https://cowdungbank.vercel.app/',
        details: [
          'Registers cattle farmers and routes verified dung collections to biogas/CBG facilities and composting units (framed as plant-partner portal/CSV sync).',
          'Benchmarks farmer payouts at ₹1.5–3/kg aligned with UP CNG Scheme and Himachal Pradesh Gobar Samridhi Yojana.',
          'Models ~0.035–0.04 m³ biogas per kg of fresh dung (Grameen Shakti estimates): a 2-cattle household generates ~0.7 m³/day, offsetting up to ₹900–1,800/month in LPG costs.',
        ],
      },
      {
        name: 'Kabadiwala Marketplace',
        subtitle: 'Fair-Value Dry Recyclables Stream',
        url: 'https://punarnava-two.vercel.app/',
        details: [
          'Replaces opaque informal scrap pricing with transparent rate cards and competitive bidding among verified bulk buyers and recyclers.',
          'Covers clean dry waste: e-waste, metal, plastic, paper, and cloth.',
          'Formalizes informal scrap collector transactions digitally without requiring complex apps.',
        ],
      },
    ],
    architectureNotes: [
      {
        label: 'Core Loop',
        value: 'Collect → Verify → Value (Segregate → Energise → Monetise)',
      },
      {
        label: '6-Stage Pipeline',
        value:
          'Source Generation → Data Capture (IoT/Manual + GPS) → Verified Collection (GPS + SMS OTP) → Waste-Type Routing → Partner Processing → Wallet Rewards & Trade',
      },
      {
        label: '94% Measurement',
        value:
          'Dual-check IoT setup: camera image matched against YOLO-trained dataset, cross-verified with physical sensor readings.',
      },
    ],
  },
  {
    id: 'nayanthara',
    index: '02',
    stripTitle: ['Nayanthara', 'Vision Therapy'],
    title: 'Nayanthara (nayantara112)',
    roleOrMeta: 'React, TypeScript, Node.js, Azure Functions',
    category: 'AI & Vision',
    stripDescription:
      'Browser webcam eye-tracking therapy games, child/doctor/admin portals, AI chat assistants, and Bhagavad Gita wellness modules.',
    summary:
      'Full-stack platform combining camera-based vision therapy games, cultural/wellness education, AI chat assistants (Claude & Gita AI), and role-based portals for children, doctors, and admins.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Azure Functions',
      'HTML5 Canvas',
      'Claude AI',
      'Gita AI',
    ],
    iconKey: 'eye',
    liveUrl: 'https://nayantaramic.vercel.app/',
    highlights: [
      'Core eye-tracking exercises: GameGaze (gaze fixation), GameFollow (smooth pursuit), GameBlink (blink control), plus Game / Game1 wrappers.',
      'Themed neuro-therapeutic mini-games: Hidden Herb (visual search), Lion’s Breath (breathing & oral-motor), Mirror Pattern (working memory), and Social Detective (facial expression & social cues).',
      'Standalone HTML5 browser vision games in public/vision-games/ including eye-test.html, games.html, and fighting-game.html.',
      'Role-based portals: Child/User Dashboard, DoctorDashboard (patient progress & metrics), and AdminDashboard, paired with DevSettingsContext & DevPanel.',
      'Serverless Azure Functions (analyzeFrame) processing camera frames in the cloud alongside browser hooks (useCamera.ts, useEyeTracker.ts).',
      'Holistic modules: GitaKnowledge & GitaAiChat, ClaudeChat (backend/routes/claudeAi.js), and LifestylePage wellness routines.',
    ],
    architectureNotes: [
      {
        label: 'Frontend',
        value: 'nayantaramic/ — React, TypeScript, Vite, Tailwind CSS on Vercel',
      },
      {
        label: 'Backend',
        value: 'backend/server.js — Express routes for Claude AI and Gita AI',
      },
      {
        label: 'Cloud Vision',
        value: 'azure-functions/src/analyzeFrame/index.ts — TypeScript HTTP trigger',
      },
    ],
  },
  {
    id: 'logistiq',
    index: '03',
    stripTitle: ['LogistiQ', 'Multi-Agent CNN'],
    title: 'LogistiQ: Multi-Agent Logistics Optimization',
    roleOrMeta: 'Team Lead · Python, CNN, Autonomous Agents',
    category: 'AI & Vision',
    stripDescription:
      'Four autonomous agents automating route optimization and warehouse management, driven by CNN models reading temperature and IR sensor data.',
    summary:
      'Multi-agent logistics optimization system that coordinates four autonomous agents using convolutional neural networks trained on physical environmental sensor streams.',
    stack: ['Python', 'CNNs', 'TensorFlow / Keras', 'Multi-Agent AI', 'Sensor Telemetry'],
    iconKey: 'route',
    highlights: [
      'Designed 4 autonomous agents to automate delivery route optimization and warehouse management.',
      'Built CNN models ingesting physical sensor data — such as temperature and IR readings — to drive real-time agent decisions.',
    ],
    architectureNotes: [
      {
        label: 'CNN Input',
        value: 'Physical sensor data streams (temperature, IR data, and related telemetry)',
      },
      {
        label: 'Coordination',
        value: '4 autonomous agents managing routing and warehouse decisions',
      },
    ],
  },
  {
    id: 'agri-fields',
    index: '04',
    stripTitle: ['Agri Fields', 'Smart Farming'],
    title: 'Agri Fields: Offline-First Smart Farming Platform',
    roleOrMeta: 'Next.js, Supabase, LLM APIs',
    category: 'Full-Stack',
    stripDescription:
      'Offline-first soil-test tracking and local-language crop planning with live mandi prices, weather, AI assistant, and crop-insurance guidance.',
    summary:
      'Accessible agriculture platform built for reliability on intermittent networks, pairing local-language crop planning with live market pricing, weather updates, and AI guidance.',
    stack: ['Next.js', 'Supabase', 'PostgreSQL', 'LLM APIs', 'Gemini / OpenAI'],
    iconKey: 'sprout',
    liveUrl: 'https://agri-fields1.vercel.app/',
    githubUrl: 'https://github.com/jvm-indian/agri-fields1',
    highlights: [
      'Delivered offline-first soil-test tracking and crop planning in local languages.',
      'Integrated live mandi prices, weather forecasts, an AI farming assistant, and crop-insurance guidance.',
    ],
  },
  {
    id: 'teched-research-hub',
    index: '05',
    stripTitle: ['TechEd Hub', 'Academic Portal'],
    title: 'TechEd Research Hub',
    roleOrMeta: 'Next.js, Supabase, LLM APIs · SJBIT',
    category: 'Full-Stack',
    stripDescription:
      'Academic project platform for SJBIT with milestone tracking, faculty grading, AI-powered report submission, plagiarism checks, and a research feed.',
    summary:
      'End-to-end campus research and project tracking portal streamlining student milestones, faculty reviews, report evaluation, and institutional research discovery.',
    stack: ['Next.js', 'Supabase', 'PostgreSQL', 'LLM APIs', 'Vercel'],
    iconKey: 'book',
    liveUrl: 'https://student-tracker-gamma-eight.vercel.app/',
    highlights: [
      'Built student milestone tracking and structured faculty grading workflows for SJBIT.',
      'Added AI-powered report submission, plagiarism checks, and a shared campus research feed.',
    ],
  },
  {
    id: 'civic-pulse',
    index: '06',
    stripTitle: ['CivicPulse', 'Civic Grid AI'],
    title: "CivicPulse — The Neighborhood's Immune System",
    roleOrMeta: 'Full-Stack · React 19, Express, Gemini Vision, Firebase, Google Maps',
    category: 'AI & Vision',
    stripDescription:
      'Bengaluru civic infrastructure platform with AI photo diagnostics, live Google Maps grid, repair audits, 1-tap complaint kits, and 14-language support.',
    summary:
      'Full-stack civic infrastructure reporting and monitoring platform built for Bengaluru. Citizens browse neighborhood issues on an interactive map without logging in, submit Gemini Vision photo reports, audit municipal fixes, generate formal escalation complaints, and track civic reputation—with real-time 14-language translation.',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Express',
      'Gemini API (gemini-3.5-flash)',
      'Firebase Auth',
      'Cloud Firestore',
      'Google Maps Platform',
      'Google Translate',
      'Vercel',
    ],
    iconKey: 'pulse',
    liveUrl: 'https://civic-pulse-swart-five.vercel.app/',
    githubUrl: 'https://github.com/jvm-indian/CIVIC_PULSE',
    highlights: [
      'Immune Grid Map with Google Maps (@vis.gl/react-google-maps AdvancedMarker & Pin) plus an Offline Schematic Grid fallback, showing issue severity, urgency score, age, spread risk, suggested authority (BBMP, BWSSB, BESCOM), timeline, comments, and verification voting.',
      'AI Smart Reporter (login-gated) with geolocation and /api/analyze-issue: Gemini Vision returns structured JSON diagnostics (issue_type, severity, estimated_age_days, spread_risk, spread_prediction, civic_urgency_score, suggested_authority, ai_summary).',
      'Resolution Proof & AI Audit plus 1-Tap Complaint Kit Generator: audits after-fix photos for workmanship and remaining risk, runs community Fixed / Not Fixed voting, and drafts a formal letter, WhatsApp message, email, and social post.',
      'Neighborhood Health Score Dashboard across 4 Bengaluru zones—Whitefield Tech Corridor (D, 58), Koramangala Commercial Hub (C, 76), Indiranagar Residential Ring (B, 89), and HSR Layout Sector 3 (B, 81)—with /api/predict-cluster cascade alerts.',
      'Civic Reputation & Rewards Ledger (Bronze to Guardian of Community, 0–100 trust score, leaderboard) and Conversational AI Civic Oracle backed by /api/chat (gemini-3.5-flash).',
      'Editorial LoginGate (Email/Password, Register, Passcode CIVIC2026, Google OAuth) and top-bar Google Translate Widget supporting 14 regional and international languages.',
    ],
    architectureNotes: [
      {
        label: 'Anti-Spam & Deduplication',
        value:
          'Server-side checks in server.ts: exact-coordinate 24h duplicate block (~10m), global 24h user cooldown, Haversine 300m same-user duplicate block, max 5 unresolved complaints per user, and 100m community duplicate upvote prompt.',
      },
      {
        label: 'Backend & Persistence',
        value:
          'Express API (dist/server.cjs) exposing 12 /api/* endpoints backed by Cloud Firestore (issues collection, automatic mock seeder disabled) with in-memory fallback and graceful Gemini fallback simulations.',
      },
      {
        label: 'Core Views',
        value:
          'CivicNerveCenter.tsx hosts 5 views: Immune Grid Map, AI Smart Reporter, Sector Health Dashboard, Civic Reputation Ledger, and AI Civic Oracle.',
      },
    ],
  },
];

export const ALL_DEPLOYED_LINKS = [
  {
    label: 'Punarnava (Main Platform)',
    group: 'Circular & IoT',
    url: 'https://django-semihack-vibe-coders.vercel.app/',
    host: 'django-semihack-vibe-coders.vercel.app',
  },
  {
    label: 'T2A — Temple to Ayurveda',
    group: 'Punarnava Stream',
    url: 'https://hindu-green.vercel.app/',
    host: 'hindu-green.vercel.app',
  },
  {
    label: 'Cow Dung Bank',
    group: 'Punarnava Stream',
    url: 'https://cowdungbank.vercel.app/',
    host: 'cowdungbank.vercel.app',
  },
  {
    label: 'Kabadiwala Marketplace',
    group: 'Punarnava Stream',
    url: 'https://punarnava-two.vercel.app/',
    host: 'punarnava-two.vercel.app',
  },
  {
    label: 'Nayanthara Vision Therapy',
    group: 'AI & Vision',
    url: 'https://nayantaramic.vercel.app/',
    host: 'nayantaramic.vercel.app',
  },
  {
    label: 'Agri Fields (Live)',
    group: 'Full-Stack',
    url: 'https://agri-fields1.vercel.app/',
    host: 'agri-fields1.vercel.app',
  },
  {
    label: 'Agri Fields (GitHub)',
    group: 'Source',
    url: 'https://github.com/jvm-indian/agri-fields1',
    host: 'github.com/jvm-indian/agri-fields1',
  },
  {
    label: 'TechEd Research Hub',
    group: 'Full-Stack',
    url: 'https://student-tracker-gamma-eight.vercel.app/',
    host: 'student-tracker-gamma-eight.vercel.app',
  },
  {
    label: 'CivicPulse (Live)',
    group: 'AI & Vision',
    url: 'https://civic-pulse-swart-five.vercel.app/',
    host: 'civic-pulse-swart-five.vercel.app',
  },
  {
    label: 'CivicPulse (GitHub)',
    group: 'Source',
    url: 'https://github.com/jvm-indian/CIVIC_PULSE',
    host: 'github.com/jvm-indian/CIVIC_PULSE',
  },
];

export const T2A_STACK_TABLE = [
  {
    layer: 'Frontend',
    tech: 'React.js (TypeScript, Vite, Tailwind CSS on Vercel) & Flutter',
    role: 'Web dashboards, marketplace bidding UI, and cross-platform mobile interface',
  },
  {
    layer: 'Backend & Data',
    tech: 'Python (FastAPI), Node.js, MongoDB / Supabase',
    role: 'API orchestration, OTP ledger, collection records, and user/buyer data',
  },
  {
    layer: 'APIs & Integrations',
    tech: 'Google Maps API, SMS Gateway, Payment Gateway, GOBARdhan partner sync',
    role: 'Live vehicle routing, offline SMS OTP verification, wallet settlements, and bio-energy linkage',
  },
  {
    layer: 'AI & Analytics',
    tech: 'TensorFlow / Keras, YOLO, AI-assisted classification & routing insights',
    role: 'Waste/complaint classification, demand/yield prediction, and route optimization',
  },
  {
    layer: 'IoT & Edge Hardware',
    tech: 'ESP32 / Arduino, ultrasonic/fill-level, weight, moisture/waste-type sensors, GPS',
    role: 'Optional bin telemetry prototype feeding live fill and segregation data to the cloud',
  },
  {
    layer: 'Deployment & Future',
    tech: 'AWS, Docker, CI/CD, Vercel; Blockchain (Future Enhancement)',
    role: 'Cloud hosting, containerized services, and planned tamper-resistant audit trails',
  },
];

export const T2A_EVOLUTION = [
  {
    year: '2025 Edition',
    team: 'Team Idea Igniters · SIH25060 National Finalist',
    points: [
      'Focused on temple ritual and household waste conversion into Ayurvedic and eco-products via QR scanning, SHG processing, computer vision, and Hyperledger blockchain concepts.',
      'Included a live vehicle-tracking build associated with Sparsha Trust.',
    ],
  },
  {
    year: '2026 Edition',
    team: 'Team TRISHUL (Team ID 121417) · SIH26195, SIH26200, SFIC South Zone, DPIIT',
    points: [
      'Expanded into the three-stream circular ecosystem (T2A, Cow Dung Bank, Kabadiwala Marketplace) and moved blockchain to a future enhancement in favor of a practical FastAPI / Node.js / React stack.',
      'Grounded impact in MoHUA data (19.83% of India’s 1,66,096 tonnes/day urban waste unprocessed) and added the offline SMS OTP ledger aligned with NITI Aayog, CSE Waste-Wise Cities, CPCB SWM Rules, MNRE, and GOBARdhan.',
    ],
  },
];

export const SKILLS = [
  {
    category: 'Languages',
    items: 'Python, Java, C, JavaScript, TypeScript',
  },
  {
    category: 'Web',
    items: 'React, Next.js, Node.js, Django, FastAPI, Vite, Tailwind CSS, REST APIs, HTML5, CSS3',
  },
  {
    category: 'AI / ML',
    items: 'YOLO, CNNs, TensorFlow, Keras, Scikit-learn, OpenCV, Pandas, NumPy, Gemini and OpenAI APIs, Agentic AI',
  },
  {
    category: 'Data, Cloud & Tools',
    items: 'Supabase (PostgreSQL), MySQL, Firebase, AWS, GCP, Azure Functions, Vercel, Docker, Git, Linux, Postman',
  },
];

export const EDUCATION = [
  {
    school: 'SJB Institute of Technology, Bengaluru',
    detail: 'B.E. Computer Science & Engineering · CGPA 8.35/10',
    period: '2023–2027 (expected)',
  },
  {
    school: 'Kumarans PU College',
    detail: 'Pre-University (Science) · 93%',
    period: '2021–2023',
  },
  {
    school: 'JSS Public School',
    detail: 'Class 10 (CBSE) · 89%',
    period: '2021',
  },
];

export const ACHIEVEMENTS = [
  'National Finalist, Smart India Hackathon 2025, Software Edition (Renewable & Sustainable Energy)',
  'National Finalist, Technoverse (Eco Hackathon & Eureka), IIT (BHU) Varanasi, 2026',
  'Winner, Google Developer Groups (GDG) Hackathon, 2026',
  'Winner, National-Level Project Expo & Build For Campus Django Semi-Hackathon, 2026',
];

export const LEADERSHIP = [
  'Class Representative for 2 consecutive years, coordinating between faculty and 60+ students.',
  'Led a Bengaluru Swachh Bharat drive and a water-management and waste-disposal project in Manchanabele Village.',
  'NPTEL: Patent Law for Engineers and Scientists; Social Networks.',
];
