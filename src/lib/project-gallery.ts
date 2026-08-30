import fs from "node:fs";
import path from "node:path";

function readImages(slug: string, folder: string): string[] | null {
  const dir = path.join(process.cwd(), "public", "projects", slug, folder);
  if (!fs.existsSync(dir)) return null;
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    .sort();
  if (files.length === 0) return null;
  return files.map((f) => `/projects/${slug}/${folder}/${f}`);
}

export function getProjectGallery(slug: string): string[] | null {
  return readImages(slug, "gallery") ?? readImages(slug, "deck");
}
