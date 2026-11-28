export type ProjectMediaKind = "desktop" | "mobile" | "game" | "schematic";

export interface ProjectItem {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  year: string;
  role: string;
  category: string;
  featured: boolean;
  accentBand: string;
  stack: string[];
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  highlights: string[];
  media: {
    kind: ProjectMediaKind;
    src?: string;
    alt: string;
    width?: number;
    height?: number;
    caption: string;
  };
  links: {
    live?: string;
    github?: string;
  };
}

export const projects: ProjectItem[] = [
  {
    slug: "skansaba-dev",
    index: "01",
    name: "SKANSABA.DEV",
    tagline: "School Software Engineering portal · Backend, Logic & QA",
    year: "2026",
    role: "Backend · Logic · QA",
    category: "WEB PLATFORM",
    featured: true,
    accentBand: "#04293A",
    stack: ["PHP", "Laravel", "Blade", "MySQL"],
    summary:
      "Official SMKN 1 Bantul RPL web portal with bilingual switching, student & unit modules, and full QA verification.",
    problem:
      "The Software Engineering department needed one central portal to publish department profiles, student showcases, and production unit services reliably.",
    solution:
      "Built backend routes, core PHP/Laravel logic, and Blade templates, then ran QA checks across auth, theme switching, and bilingual flows.",
    outcome:
      "Live school platform ready for dedicated subdomain deployment.",
    highlights: [
      "Core backend routes & Blade views for Profil, Siswa, Unit Produksi, and Informasi.",
      "End-to-end QA testing on bilingual ID/EN toggles, login state, and theme persistence.",
      "Structured MySQL schema built for student and faculty handoff.",
    ],
    media: {
      kind: "desktop",
      src: "/images/skansaba-dev.png",
      alt: "SKANSABA.DEV homepage showing Software Engineering department portal",
      width: 1916,
      height: 945,
      caption: "SKANSABA.DEV — Desktop Web Portal",
    },
    links: {
      live: "https://yewu.biz.id",
      github: "https://github.com/yewuui",
    },
  },
  {
    slug: "eduroute",
    index: "02",
    name: "EduRoute",
    tagline: "Major roadmap & career explorer · JHIC UNY 2026 Semi-Finalist",
    year: "2026",
    role: "Full-Stack Developer",
    category: "JHIC UNY 2026",
    featured: true,
    accentBand: "#064663",
    stack: ["Laravel 13", "PHP 8.3", "Tailwind v4", "Alpine.js"],
    summary:
      "Replaces dense school pamphlets with visual Grade 10–12 learning tracks, career paths, and department socials.",
    problem:
      "Vocational students pick the wrong major when curriculum info is buried in heavy text walls without clear career visibility.",
    solution:
      "Built a multi-program Laravel 13 explorer with Grade 10–12 roadmaps, career prospects, achievements, and a full Admin CRUD backend.",
    outcome:
      "Reached one step shy of Grand Final at JHIC UNY 2026 Web Development.",
    highlights: [
      "Dynamic multi-major routing (/eduroute/{program}) with 301 legacy redirects.",
      "Authenticated Admin CRUD for curriculum, teachers, careers, partners, and achievements.",
      "Scannable learning cards engineered to cut reading fatigue.",
    ],
    media: {
      kind: "desktop",
      src: "/images/eduroute.png",
      alt: "EduRoute web interface displaying vocational major learning focus and grade roadmaps",
      width: 1916,
      height: 945,
      caption: "EduRoute — Multi-Major Curriculum Explorer",
    },
    links: {
      github: "https://github.com/yewuui/webdev",
    },
  },
  {
    slug: "gatetap",
    index: "03",
    name: "GateTap",
    tagline: "One-tap Wi-Fi gateway opener & router profile manager",
    year: "2026",
    role: "Solo Mobile Developer",
    category: "FLUTTER APP",
    featured: true,
    accentBand: "#0B5D7E",
    stack: ["Flutter", "Dart", "Android Net"],
    summary:
      "Reads active SSID, gateway IP, and ping latency instantly—opens router admin panels in one tap and saves router profiles.",
    problem:
      "Switching across cafe and local Wi-Fi routers forced manual gateway IP lookups and repeated credential entry.",
    solution:
      "Built a native Flutter Android utility that auto-detects gateway & latency, opens router panels directly, and stores SSID-linked profiles.",
    outcome:
      "Zero manual IP lookup when checking or configuring local Wi-Fi routers.",
    highlights: [
      "Live SSID, gateway IP, local IP, and millisecond latency readout on launch.",
      "Single-tap gateway launcher straight to the detected router address.",
      "Saved router profile manager for automatic SSID matching.",
    ],
    media: {
      kind: "mobile",
      src: "/images/gatetap-mobile.jpeg",
      alt: "GateTap Android UI showing Dippo Coffee Wi-Fi, 192.168.1.1 gateway, and 68ms latency",
      width: 720,
      height: 1600,
      caption: "GateTap — Android Mobile Utility",
    },
    links: {
      github: "https://github.com/yewuui",
    },
  },
  {
    slug: "telegram-ops-bot",
    index: "04",
    name: "Telegram Ops Bot",
    tagline: "Remote laptop control & platoon attendance DB via chat",
    year: "2026",
    role: "Systems & Backend",
    category: "GO AUTOMATION",
    featured: false,
    accentBand: "#04293A",
    stack: ["Go", "Telegram API", "Database"],
    summary:
      "Controls my local laptop remotely and logs Dewan Tonti platoon absences into a database with instant recap commands.",
    problem:
      "Routine laptop control and manual platoon attendance notes created repetitive daily overhead.",
    solution:
      "Wrote a Go Telegram bot that triggers authorized laptop tasks and writes absent members straight to a database with automated recaps.",
    outcome:
      "Replaced manual attendance sheets with single Telegram chat messages.",
    highlights: [
      "Direct chat-to-database absence logging with instant recap generation.",
      "Authenticated remote host laptop control triggers over Telegram.",
      "Zero external spreadsheet work required for platoon coordinators.",
    ],
    media: {
      kind: "schematic",
      alt: "Architecture diagram of Go Telegram Bot connecting chat commands to laptop controls and attendance database",
      caption: "Telegram Ops Bot — System Architecture",
    },
    links: {
      live: "https://bot-yewu1.vercel.app",
      github: "https://github.com/yewuui/Bot",
    },
  },
  {
    slug: "nusantara-farm",
    index: "05",
    name: "Nusantara Farm",
    tagline: "Indonesian 2D pixel village RPG with offline LAN co-op",
    year: "2026",
    role: "Solo Game Developer",
    category: "GODOT · LAN CO-OP",
    featured: false,
    accentBand: "#064663",
    stack: ["Godot", "GDScript", "LAN Co-op", "Android/Win"],
    summary:
      "Citampi-inspired Indonesian pixel-art farming game playable offline over LAN across Android and Windows.",
    problem:
      "Cozy village RPGs rarely let friends play together offline across phones and PCs without cloud servers.",
    solution:
      "Built a 2D pixel village world in Godot with terraced rice fields, Joglo house visuals, and direct cross-device LAN co-op.",
    outcome:
      "Cross-platform Android + Windows playable build with local LAN sessions.",
    highlights: [
      "Original Indonesian pixel village aesthetic: sawah terraces, volcano backdrop, Joglo architecture.",
      "Serverless offline LAN multiplayer bridging Android phones and Windows PCs.",
      "Save progression, settings, and core village loop authored in GDScript.",
    ],
    media: {
      kind: "game",
      src: "/images/nusantara-farm.png",
      alt: "Nusantara Farm 2D pixel art title screen with terraced rice fields and wooden Joglo house",
      width: 1053,
      height: 818,
      caption: "Nusantara Farm: Petualangan Desa — Pixel 2D",
    },
    links: {
      github: "https://github.com/yewuui/NusantaraFarm",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
