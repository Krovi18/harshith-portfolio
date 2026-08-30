"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { ExperienceRole } from "@/data/experience";

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

export default function RaceCarousel({ roles }: { roles: ExperienceRole[] }) {
  const [[active, direction], setState] = useState<[number, number]>([0, 0]);
  const len = roles.length;
  const role = roles[active];
  const hasPrev = active > 0;
  const hasNext = active < len - 1;

  const goTo = (i: number, dir: number) => setState([i, dir]);
  const prev = () => hasPrev && goTo(active - 1, -1);
  const next = () => hasNext && goTo(active + 1, 1);
  const jumpTo = (i: number) => {
    if (i === active) return;
    goTo(i, i > active ? 1 : -1);
  };

  return (
    <div className="race-carousel-wrap">
      <div className="race-jumps">
        {roles.map((r, i) => (
          <button
            key={r.co}
            className={`race-jump-logo ${r.type}${i === active ? " active" : ""}`}
            onClick={() => jumpTo(i)}
            title={r.co}
            aria-label={`Switch to ${r.co}`}
          >
            <Image src={`/logos/${r.logo}.png`} alt={`${r.co} logo`} width={44} height={44} />
          </button>
        ))}
      </div>

      <div className="race-carousel">
        <button
          className="race-arrow"
          onClick={prev}
          disabled={!hasPrev}
          aria-label="Previous role"
        >
          ‹
        </button>

        <div className="race-hero-viewport">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={active}
              className={`race-hero-card ${role.type}`}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="race-hero-top">
                <div className={`grid-logo ${role.type}-hover`} title={role.co}>
                  <Image
                    src={`/logos/${role.logo}.png`}
                    alt={`${role.co} logo`}
                    width={70}
                    height={70}
                  />
                </div>
                <div className="race-hero-heading">
                  <div className="grid-main-top">
                    <span className="grid-role">{role.role}</span>
                    <span className="grid-co">— {role.co}</span>
                    <span className={`grid-class ${role.type}`}>
                      {role.type === "blue" ? "Full-Time" : "Internship"}
                    </span>
                  </div>
                  <div className="race-hero-date mono">{role.date}</div>
                </div>
              </div>
              <div className="grid-context">{role.context}</div>
              <div className="grid-bullets">
                {role.bullets.map((b, bi) => (
                  <div className="grid-bullet" key={bi}>
                    <span className="gb-text" dangerouslySetInnerHTML={{ __html: b }} />
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          className="race-arrow"
          onClick={next}
          disabled={!hasNext}
          aria-label="Next role"
        >
          ›
        </button>
      </div>
    </div>
  );
}
