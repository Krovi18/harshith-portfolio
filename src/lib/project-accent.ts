const PROJECT_ACCENT: Record<string, string> = {
  headout: "var(--neon-purple)",
  sipnova: "var(--neon-red)",
  "medora-ai": "var(--neon-blue)",
};

const DEFAULT_ACCENT = "var(--neon-orange)";

export function getProjectAccent(slug: string): string {
  return PROJECT_ACCENT[slug] ?? DEFAULT_ACCENT;
}
