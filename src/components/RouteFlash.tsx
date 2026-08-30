"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Fast cut of the intro's visual language (panel shutter) played on every
 * internal navigation after the first cold load. Kept under ~1s total so it
 * reads as a transition, not a second loading screen.
 */
export default function RouteFlash() {
  const pathname = usePathname();
  const [playing, setPlaying] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setPlaying(true);
    const t = setTimeout(() => setPlaying(false), 520);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {playing && (
        <motion.div
          key="route-flash"
          style={{ position: "fixed", inset: 0, zIndex: 900, pointerEvents: "none" }}
        >
          <motion.div
            initial={{ scaleY: 1 }}
            animate={{ scaleY: [1, 1, 0] }}
            transition={{ duration: 0.5, times: [0, 0.25, 1], ease: [0.7, 0, 0.2, 1] }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "var(--black)",
              transformOrigin: "top",
              borderBottom: "1px solid var(--line)",
            }}
          />
          <motion.div
            initial={{ scaleY: 1 }}
            animate={{ scaleY: [1, 1, 0] }}
            transition={{ duration: 0.5, times: [0, 0.25, 1], ease: [0.7, 0, 0.2, 1] }}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "var(--black)",
              transformOrigin: "bottom",
              borderTop: "1px solid var(--line)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
