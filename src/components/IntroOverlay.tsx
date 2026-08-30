"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function IntroOverlay({
  onComplete,
  skipCountdown = false,
}: {
  onComplete: () => void;
  skipCountdown?: boolean;
}) {
  const carRigRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    const countEl = countdownRef.current;

    tl.set(carRigRef.current, { x: -1200 });

    if (!skipCountdown) {
      ["3", "2", "1"].forEach((n) => {
        tl.call(() => {
          if (countEl) countEl.textContent = n;
        })
          .fromTo(countEl, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.25 })
          .to(countEl, { opacity: 1, duration: 0.5 })
          .to(countEl, { opacity: 0, scale: 1.15, duration: 0.25 });
      });
    }

    tl.to(".speed-line", { opacity: 0.7, duration: 0.2 }, "-=.05")
      .to(
        carRigRef.current,
        { x: () => window.innerWidth + 700, duration: 2, ease: "power1.inOut" },
        "-=.05"
      )
      .to(".speed-line", { opacity: 0, duration: 0.3 }, "-=.4")
      .to(".panel.top", { yPercent: -100, duration: 1, ease: "power4.inOut" }, "-=.3")
      .to(".panel.bottom", { yPercent: 100, duration: 1, ease: "power4.inOut" }, "<")
      .to(".car-track", { opacity: 0, duration: 0.3 }, "<")
      .set("#intro", { display: "none" })
      .call(() => onComplete());

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="intro">
      <div className="panel top" />
      <div className="panel bottom" />
      <div className="intro-countdown display" ref={countdownRef}>
        3
      </div>
      <div className="car-track">
        <div className="car-rig" ref={carRigRef}>
          <div className="speed-line" style={{ width: 220, right: "100%", top: "38%" }} />
          <div className="speed-line" style={{ width: 160, right: "100%", top: "50%" }} />
          <div className="speed-line" style={{ width: 260, right: "100%", top: "62%" }} />
          <svg className="car-svg" viewBox="0 0 460 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="carBodyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--white)" />
                <stop offset="100%" stopColor="#c9c9c9" />
              </linearGradient>
            </defs>
            {/* rear wing on support pylon (trailing end) */}
            <rect x="18" y="20" width="6" height="26" fill="var(--white)" />
            <rect x="22" y="28" width="68" height="7" rx="1.5" fill="var(--white)" />
            <rect x="84" y="22" width="6" height="24" fill="var(--white)" />
            <rect x="108" y="36" width="5" height="30" fill="var(--white)" />
            {/* main body: tail -> sidepod/engine cover -> cockpit bulkhead -> nose (leading) */}
            <path
              d="M112 66 C 130 50, 145 44, 175 42 L 250 42 C 300 42, 340 46, 375 56 C 400 64, 425 74, 445 84 C 449 86, 452 88, 452 90 L 452 94 L 112 94 Z"
              fill="url(#carBodyGrad)"
            />
            {/* livery accent stripe */}
            <path d="M180 42 L 260 42 L 300 94 L 205 94 Z" fill="var(--neon-orange)" opacity="0.92" />
            <path d="M255 42 L 300 42 L 330 94 L 292 94 Z" fill="var(--black)" opacity="0.85" />
            {/* halo */}
            <path
              d="M270 43 C 270 20, 286 14, 290 14 C 294 14, 310 20, 310 43"
              stroke="var(--white)"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            {/* helmet */}
            <ellipse cx="290" cy="38" rx="7" ry="6" fill="var(--black)" />
            <circle cx="292" cy="36" r="1.6" fill="var(--white)" opacity="0.5" />
            {/* sidepod intake line */}
            <path
              d="M215 50 Q 245 46 258 48"
              stroke="var(--black)"
              strokeWidth="1.5"
              fill="none"
              opacity="0.3"
            />
            {/* rear wheel */}
            <g className="wheel">
              <circle cx="135" cy="97" r="25" fill="var(--white)" />
              <circle cx="135" cy="97" r="25" fill="none" stroke="var(--black)" strokeWidth="2" opacity="0.5" />
              <circle cx="135" cy="97" r="11" fill="var(--black)" />
              <g stroke="var(--black)" strokeWidth="3.4" strokeLinecap="round">
                <line x1="135" y1="88" x2="135" y2="76" />
                <line x1="142" y1="91" x2="152" y2="83" />
                <line x1="144" y1="99" x2="156" y2="99" />
                <line x1="142" y1="107" x2="152" y2="115" />
                <line x1="135" y1="110" x2="135" y2="122" />
                <line x1="128" y1="107" x2="118" y2="115" />
                <line x1="126" y1="99" x2="114" y2="99" />
                <line x1="128" y1="91" x2="118" y2="83" />
              </g>
            </g>
            {/* front wheel (leading) */}
            <g className="wheel">
              <circle cx="395" cy="97" r="24" fill="var(--white)" />
              <circle cx="395" cy="97" r="24" fill="none" stroke="var(--black)" strokeWidth="2" opacity="0.5" />
              <circle cx="395" cy="97" r="10" fill="var(--black)" />
              <g stroke="var(--black)" strokeWidth="3.2" strokeLinecap="round">
                <line x1="395" y1="89" x2="395" y2="78" />
                <line x1="401" y1="91" x2="410" y2="84" />
                <line x1="403" y1="99" x2="414" y2="99" />
                <line x1="401" y1="107" x2="410" y2="114" />
                <line x1="395" y1="109" x2="395" y2="120" />
                <line x1="389" y1="107" x2="380" y2="114" />
                <line x1="387" y1="99" x2="376" y2="99" />
                <line x1="389" y1="91" x2="380" y2="84" />
              </g>
            </g>
            {/* front wing (leading tip) */}
            <rect x="426" y="86" width="30" height="6" rx="1" fill="var(--white)" />
            <rect x="452" y="78" width="6" height="16" fill="var(--white)" />
          </svg>
        </div>
      </div>
    </div>
  );
}
