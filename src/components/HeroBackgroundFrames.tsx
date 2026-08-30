"use client";

import { useEffect, useRef, useState } from "react";
import { track, achievements } from "@/data/experience";
import { useIntroDone } from "./IntroContext";

export default function HeroBackgroundFrames() {
  const introDone = useIntroDone();
  // active is briefly set to null between frames so the outgoing frame fully
  // fades out before the next one fades in — prevents the two absolutely
  // positioned frames from overlapping mid-crossfade and reading as garbled text.
  const [active, setActive] = useState<0 | 1 | null>(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    let toggle: 0 | 1 = 0;
    const cycle = () => {
      if (pausedRef.current) return;
      setActive(null);
      setTimeout(() => {
        if (pausedRef.current) return;
        toggle = toggle === 0 ? 1 : 0;
        setActive(toggle);
      }, 450);
    };
    const id = setInterval(cycle, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="bg-frames"
      style={{ opacity: introDone ? 1 : 0, transition: "opacity 1s" }}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <div className="bg-frames-hint mono">HOLD TO READ</div>
      <div className={`bg-frame${active === 0 ? " active" : ""}`}>
        <svg className="track-svg" viewBox="0 0 1000 400" preserveAspectRatio="none">
          <path d="M 80,208 C 200,60 220,20 280,32 C 400,55 420,170 490,192 C 560,215 600,40 680,24 C 760,10 810,150 860,176" />
        </svg>
        <div className="track-legend">
          <span>
            <i style={{ background: "var(--lap-blue)" }} />
            Full-time
          </span>
          <span>
            <i style={{ background: "var(--lap-pink)" }} />
            Internship
          </span>
        </div>
        {track.map((t) => (
          <div
            className={`track-node ${t.type}`}
            style={{ left: t.pos.left, top: t.pos.top }}
            key={t.co}
          >
            <div className="track-dot" />
            <div className="tn-year">{t.year}</div>
            <div className="tn-co">{t.co}</div>
            <div className="tn-role">{t.role}</div>
          </div>
        ))}
      </div>
      <div className={`bg-frame${active === 1 ? " active" : ""}`}>
        <div className="ach-wrap">
          {achievements.map((a) => (
            <div className="ach-badge" key={a.lbl}>
              <div className="ach-x">{a.x}</div>
              <div className="ach-ring">{a.icon}</div>
              <div className="ach-lbl">{a.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
