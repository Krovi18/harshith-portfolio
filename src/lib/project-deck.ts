import fs from "node:fs";
import path from "node:path";

export function getProjectDeck(slug: string): string[] | null {
  const dir = path.join(process.cwd(), "public", "projects", slug, "deck");
  if (!fs.existsSync(dir)) return null;
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    .sort();
  if (files.length === 0) return null;
  return files.map((f) => `/projects/${slug}/deck/${f}`);
}
