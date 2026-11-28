export interface CapabilityPanel {
  id: string;
  index: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface MilestoneItem {
  year: string;
  label: string;
  org: string;
}

export interface TechTile {
  name: string;
  group: "Backend" | "Frontend" | "Mobile" | "Systems";
}

export const capabilityPanels: CapabilityPanel[] = [
  {
    id: "backend",
    index: "01",
    title: "WEB & BACKEND",
    summary:
      "Production Laravel/PHP architectures, MySQL schemas, QA testing, and sharp Next.js interfaces.",
    tags: ["PHP", "Laravel 13", "Blade", "MySQL", "Next.js", "React", "Tailwind CSS", "QA Testing"],
  },
  {
    id: "mobile",
    index: "02",
    title: "MOBILE & AUTOMATION",
    summary:
      "Native Flutter utilities, Go Telegram system bots, C# desktop tooling, and Godot LAN games.",
    tags: ["Flutter", "Dart", "Go", "Telegram API", "C#", "Visual Studio", "Godot", "Cloudflare Tunnel"],
  },
];

export const milestones: MilestoneItem[] = [
  { year: "2026", label: "JHIC WebDev Semi-Finalist", org: "UNY" },
  { year: "2026", label: "Google DevFest 2026", org: "GDG" },
  { year: "2025–26", label: "SKANSABA.DEV Core Builder", org: "SMKN 1 Bantul" },
  { year: "2025", label: "Dewan Tonti Leadership", org: "SMKN 1 Bantul" },
  { year: "2025–Now", label: "Software Engineering (RPL)", org: "SMKN 1 Bantul" },
];

export const techTiles: TechTile[] = [
  { name: "Laravel", group: "Backend" },
  { name: "PHP", group: "Backend" },
  { name: "MySQL", group: "Backend" },
  { name: "Next.js", group: "Frontend" },
  { name: "React", group: "Frontend" },
  { name: "Tailwind", group: "Frontend" },
  { name: "Flutter", group: "Mobile" },
  { name: "Dart", group: "Mobile" },
  { name: "C#", group: "Systems" },
  { name: "Go", group: "Systems" },
  { name: "Godot", group: "Systems" },
  { name: "Visual Studio", group: "Systems" },
];
