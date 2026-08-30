import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const PROJECTS_DIR = path.join(process.cwd(), "content/projects");

export interface ProjectStat {
  target: number;
  suffix: string;
  label: string;
}

export interface ProjectFrontmatter {
  slug: string;
  title: string;
  tag: string;
  heroImage?: string;
  loomUrl?: string;
  liveDemoUrl?: string;
  stats?: ProjectStat[];
  stack: string[];
  ogImage: string;
}

export interface Project extends ProjectFrontmatter {
  content: string;
}

function readProjectFile(slug: string): Project {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { ...(data as ProjectFrontmatter), content };
}

export function getAllProjectSlugs(): string[] {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllProjects(): Project[] {
  return getAllProjectSlugs().map(readProjectFile);
}

export function getProjectBySlug(slug: string): Project | null {
  try {
    return readProjectFile(slug);
  } catch {
    return null;
  }
}
