import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import CaseStudy from "@/components/CaseStudy";
import Gallery from "@/components/Gallery";
import BackButton from "@/components/BackButton";
import PdfDeckImage from "@/components/PdfDeckImage";
import { getAllProjectSlugs, getAllProjects, getProjectBySlug } from "@/lib/projects";
import { loomEmbedUrl } from "@/lib/loom";
import { caseStudies } from "@/data/case-studies";
import { getProjectAccent } from "@/lib/project-accent";
import { getProjectDeck } from "@/lib/project-deck";
import { getProjectGallery } from "@/lib/project-gallery";

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tag,
    openGraph: {
      title: project.title,
      description: project.tag,
      type: "article",
    },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const all = getAllProjects();
  const index = all.findIndex((p) => p.slug === slug);
  const next = all[(index + 1) % all.length];
  const deck = getProjectDeck(slug);
  const gallery = getProjectGallery(slug);

  return (
    <section className="project-hero">
      <div className="container">
        <Reveal>
          <BackButton className="mono" style={{ fontSize: 12, color: "var(--dim)", width: "auto" }}>
            ← Back to Projects
          </BackButton>
          <div className="sec-tag" style={{ marginTop: 24 }}>
            {project.tag}
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(28px,5vw,56px)",
              fontWeight: 800,
              textTransform: "uppercase",
              marginBottom: 32,
            }}
          >
            {project.title}
          </h2>
          <div className="gd-stack" style={{ marginBottom: 32 }}>
            {project.stack.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        {project.loomUrl ? (
          <Reveal className="loom-embed" style={{ marginBottom: 32 }}>
            <iframe
              src={loomEmbedUrl(project.loomUrl)}
              allow="fullscreen"
              title={`${project.title} — Loom walkthrough`}
            />
          </Reveal>
        ) : deck ? (
          <Reveal style={{ marginBottom: 32 }}>
            <PdfDeckImage
              images={deck}
              alt={`${project.title} deck`}
              className="project-hero-img case-deck"
              sizes="100vw"
            />
          </Reveal>
        ) : project.heroImage ? (
          <Reveal className="project-hero-img" style={{ marginBottom: 32 }}>
            <Image
              src={project.heroImage}
              alt={`${project.title} hero`}
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </Reveal>
        ) : null}

        {project.liveDemoUrl && (
          <Reveal style={{ marginBottom: 40, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener"
              className="btn filled live-demo-btn"
            >
              Try it live ↗
            </a>
          </Reveal>
        )}

        {caseStudies[slug] ? (
          <CaseStudy sections={caseStudies[slug]} accent={getProjectAccent(slug)} />
        ) : (
          <Reveal className="project-prose" style={{ marginBottom: 40 }}>
            <MDXRemote source={project.content} />
          </Reveal>
        )}

        {project.stats && project.stats.length > 0 && (
          <Reveal className="gd-stats" style={{ marginBottom: 60 }}>
            {project.stats.map((s) => (
              <div key={s.label}>
                <CountUp target={s.target} suffix={s.suffix} className="gd-stat-num display" />
                <div className="gd-stat-lbl">{s.label}</div>
              </div>
            ))}
          </Reveal>
        )}

        {gallery && gallery.length > 0 && <Gallery images={gallery} title={project.title} />}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            borderTop: "1px solid var(--line)",
            paddingTop: 40,
          }}
        >
          <BackButton className="project-nav-link">
            <span className="mono" style={{ fontSize: 11, color: "var(--dim)" }}>
              ← BACK TO
            </span>
            <div className="display" style={{ marginTop: 6, textTransform: "uppercase" }}>
              Projects
            </div>
          </BackButton>
          <Link
            href={`/projects/${next.slug}`}
            className="project-nav-link"
            style={{ textAlign: "right" }}
          >
            <span className="mono" style={{ fontSize: 11, color: "var(--dim)" }}>
              NEXT PROJECT →
            </span>
            <div className="display" style={{ marginTop: 6, textTransform: "uppercase" }}>
              {next.title}
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
