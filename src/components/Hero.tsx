"use client";

import { motion } from "framer-motion";
import HeroBackgroundFrames from "./HeroBackgroundFrames";
import { useIntroDone } from "./IntroContext";

const lineVariants = {
  hidden: { y: "110%" },
  shown: { y: "0%" },
};

const fadeVariants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1 },
};

export default function Hero() {
  const introDone = useIntroDone();
  const show = introDone ? "shown" : "hidden";

  return (
    <header className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-top-row">
          <h1>
            <span className="line">
              <motion.span
                variants={lineVariants}
                initial="hidden"
                animate={show}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                HARSHITH
              </motion.span>
            </span>
            <span className="line">
              <motion.span
                className="outline"
                variants={lineVariants}
                initial="hidden"
                animate={show}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                KROVI
              </motion.span>
            </span>
          </h1>
          <HeroBackgroundFrames />
        </div>
        <motion.div
          className="hero-roles mono"
          variants={fadeVariants}
          initial="hidden"
          animate={show}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Product Manager <span className="sep">|</span> AI-Native Builder{" "}
          <span className="sep">|</span> Problem Solver
        </motion.div>
        <motion.p
          className="hero-sub"
          variants={fadeVariants}
          initial="hidden"
          animate={show}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Hey there, I&apos;m Harshith — I like figuring things out by building. I&apos;m a
          product-first builder who blends{" "}
          <span className="hi">deep user understanding, data, and AI to solve real-world
          problems at scale</span>, with a knack for turning ambiguous problem spaces into
          shipped, high-impact products that move the numbers that matter.
        </motion.p>
        <motion.div
          className="race-cta"
          variants={fadeVariants}
          initial="hidden"
          animate={show}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="https://maps.google.com/?q=Bengaluru"
            target="_blank"
            rel="noopener"
            className="cta-chip"
          >
            <span className="cta-lbl mono">📍 LOCATION</span>
            <span className="cta-val">
              BENGALURU <span className="cta-sep">/</span> HYDERABAD
            </span>
          </a>
          <a href="mailto:harshith_krovi@pg26.mesaschool.co" className="cta-chip">
            <span className="cta-lbl mono">✉ EMAIL</span>
            <span className="cta-val">harshith_krovi@pg26.mesaschool.co</span>
          </a>
          <a href="tel:+917386035444" className="cta-chip">
            <span className="cta-lbl mono">📞 MOBILE</span>
            <span className="cta-val">+91 73860 35444</span>
          </a>
        </motion.div>
      </div>
      <motion.div
        className="hero-meta"
        variants={fadeVariants}
        initial="hidden"
        animate={show}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="scroll-cue">
          <div className="scroll-line" />
        </div>
      </motion.div>
    </header>
  );
}
