export type ExperienceType = "blue" | "pink";

export interface ExperienceRole {
  role: string;
  co: string;
  date: string;
  type: ExperienceType;
  logo: string;
  context: string;
  bullets: string[];
  stack: string[];
}

export const experience: ExperienceRole[] = [
  {
    role: "Product Manager Intern",
    co: "Even Healthcare",
    date: "2026 — PRESENT · BENGALURU",
    type: "pink",
    logo: "even",
    context:
      "Healthcare platform delivering preventive primary care through a cashless network and technology-enabled member experience.",
    bullets: [
      "Cut claim queries from <span class='metric'>20% → 12%</span> and reduced TAT by identifying root causes and redesigning the document upload flow.",
      "Launched prescription-led booking for radiology and lab tests — now <span class='metric'>15% of in-app bookings</span>.",
      "Integrated Practo for cashless consultations, routing <span class='metric'>12% of consultations</span> at <span class='metric'>10–20% commission</span>.",
      "Prototyped an AI calling workflow automating the first <span class='metric'>3–4 minutes</span> of outbound, settling a build-vs-buy call.",
      "Developed a cashless adoption strategy for B2B users, projecting a <span class='metric'>15% increase</span> in internalisation.",
    ],
    stack: ["Product Strategy", "AI Prototyping", "Pendo", "SQL"],
  },
  {
    role: "Product Manager",
    co: "Done Deal",
    date: "2024 — 2025 · GURUGRAM",
    type: "blue",
    logo: "donedeal",
    context:
      "Startup-investor marketplace with investors including Accel and Enrission India Capital.",
    bullets: [
      "Onboarded <span class='metric'>100+ investors</span> by designing configurable cue cards and vertical-based deal routing to associates.",
      "Redesigned the deal pipeline for funding's need for visibility and speed via self-serve document sharing and scheduling.",
      "Increased express interest <span class='metric'>~10%</span> by launching similar-company recommendations at browsing and express-interest points.",
    ],
    stack: ["0→1 Product", "Growth", "Marketplace Design"],
  },
  {
    role: "Product Operations Analyst",
    co: "Darwinbox",
    date: "2023 — 2024 · HYDERABAD",
    type: "blue",
    logo: "darwinbox",
    context:
      "Enterprise HR SaaS serving 1,000+ enterprises across 130+ countries.",
    bullets: [
      "Reduced client-raised issues <span class='metric'>15%</span> during transfers and exits via a Position Management framework.",
      "Achieved <span class='metric'>60% client adoption</span> by launching configurable confirmation and exit workflows, replacing standard flows.",
      "Drove app adoption and eliminated broken mobile flows by designing a platform-aware notification framework.",
    ],
    stack: ["Enterprise SaaS", "Platform Design", "Stakeholder Mgmt"],
  },
  {
    role: "Product Analyst Intern",
    co: "MediBuddy",
    date: "2022 · BENGALURU",
    type: "pink",
    logo: "medibuddy",
    context:
      "Health-tech platform delivering consultations, diagnostics, and care orchestration for millions of users across India.",
    bullets: [
      "Increased Gold membership renewals by <span class='metric'>10%</span> through renewal root-cause analysis and strategy.",
      "Identified a <span class='metric'>₹75k+ MRR</span> opportunity by analysing rural consultation demand patterns at scale.",
    ],
    stack: ["Data Analysis", "Retention Strategy"],
  },
  {
    role: "Product Management Intern",
    co: "Paying Guest Online",
    date: "2022 · HYDERABAD",
    type: "pink",
    logo: "pgo",
    context:
      "Digital accommodation platform simplifying PG discovery and onboarding, backed by Bluebridge Capital.",
    bullets: [
      "Enabled platform activity for <span class='metric'>50+ hosts</span> by building an end-to-end Tenant Management System.",
    ],
    stack: ["0→1 Build", "Ops Tooling"],
  },
];

export const track = [
  { co: "PGO", role: "Product Management Intern", year: "2022", type: "pink" as ExperienceType, pos: { left: "8%", top: "52%" } },
  { co: "MediBuddy", role: "Product Analyst Intern", year: "2022", type: "pink" as ExperienceType, pos: { left: "28%", top: "8%" } },
  { co: "Darwinbox", role: "Product Operations Analyst", year: "2023–24", type: "blue" as ExperienceType, pos: { left: "49%", top: "48%" } },
  { co: "Done Deal", role: "Product Manager", year: "2024–25", type: "blue" as ExperienceType, pos: { left: "68%", top: "6%" } },
  { co: "Even Healthcare", role: "Product Manager Intern", year: "2026–Present", type: "pink" as ExperienceType, pos: { left: "86%", top: "44%" } },
];

export const achievements = [
  { x: "3×", icon: "🏆", lbl: "National hackathon podium finishes" },
  { x: "#1", icon: "🎯", lbl: "PM Fellow, Ranked #1 of 90" },
  { x: "2×", icon: "📊", lbl: "National product case-study podiums" },
  { x: "TOP 1%", icon: "🎓", lbl: "GPA 3.8/4.0, Mesa School of Business" },
];
