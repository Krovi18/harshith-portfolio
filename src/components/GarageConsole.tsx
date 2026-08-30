"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import ScrambleText from "./ScrambleText";
import CountUp from "./CountUp";
import type { Project } from "@/lib/projects";
import { getProjectAccent } from "@/lib/project-accent";
import { renderInlineBold } from "@/lib/case-study";

const BRIEF_LABELS = ["Problem", "Approach"] as const;

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

function extractBriefParagraphs(content: string) {
  // MDX body uses ## Problem / ## Approach / ## Outcome headings.
  const sections: Record<string, string> = {};
  const parts = content.split(/^##\s+/m).slice(1);
  for (const part of parts) {
    const [heading, ...rest] = part.split("\n");
    sections[heading.trim()] = rest.join("\n").trim();
  }
  return sections;
}

const LABEL_DISPLAY: Record<(typeof BRIEF_LABELS)[number], string> = {
  Problem: "The Problem",
  Approach: "My Approach",
};

export default function GarageConsole({ projects }: { projects: Project[] }) {
  const [[active, direction], setState] = useState<[number, number]>([0, 0]);

  const len = projects.length;
  const hasPrev = active > 0;
  const hasNext = active < len - 1;
  const p = projects[active];
  const sections = extractBriefParagraphs(p.content);

  const goTo = (i: number, dir: number) => setState([i, dir]);
  const prev = () => hasPrev && goTo(active - 1, -1);
  const next = () => hasNext && goTo(active + 1, 1);

  const [enableDrag, setEnableDrag] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnableDrag(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;
  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const power = swipePower(info.offset.x, info.velocity.x);
    if ((info.offset.x < -60 || power < -10000) && hasNext) next();
    else if ((info.offset.x > 60 || power > 10000) && hasPrev) prev();
  };

  return (
    <div className="garage">
      <div className="garage-carousel">
        <button className="race-arrow" onClick={prev} disabled={!hasPrev} aria-label="Previous project">
          ‹
        </button>

        <div className="garage-viewport">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={active}
              className={`garage-display${enableDrag ? " draggable" : ""}`}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              drag={enableDrag ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              style={{ "--project-accent": getProjectAccent(p.slug) } as React.CSSProperties}
            >
              <div className="gd-scan" />
              <div className="gd-head">
                <span className="gd-num display">#0{active + 1}</span>
                <div>
                  <h3 className="gd-title">
                    <ScrambleText key={p.slug} text={p.title.toUpperCase()} />
                  </h3>
                  <span className="gd-tag mono">{p.tag}</span>
                </div>
              </div>

              <div className="gd-panel active">
                {BRIEF_LABELS.map((label) =>
                  sections[label] ? (
                    <p className="gd-text" key={label}>
                      <b className="gd-text-label">{LABEL_DISPLAY[label]}</b>
                      {renderInlineBold(sections[label])}
                    </p>
                  ) : null
                )}
                {sections.Outcome && (
                  <div className="gd-outcome">
                    <b>Outcome</b>
                    <span dangerouslySetInnerHTML={{ __html: sections.Outcome }} />
                  </div>
                )}
                {p.stats && p.stats.length > 0 && (
                  <div className="gd-stats">
                    {p.stats.map((s) => (
                      <div key={s.label}>
                        <CountUp target={s.target} suffix={s.suffix} className="gd-stat-num display" />
                        <div className="gd-stat-lbl">{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
                {p.stack && p.stack.length > 0 && (
                  <div className="gd-stack">
                    {p.stack.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <Link href={`/projects/${p.slug}`} className="gd-dossier nav-btn">
                View More
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <button className="race-arrow" onClick={next} disabled={!hasNext} aria-label="Next project">
          ›
        </button>
      </div>
    </div>
  );
}
