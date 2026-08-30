"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import IntroOverlay from "./IntroOverlay";
import RouteFlash from "./RouteFlash";
import Topbar from "./Topbar";
import Footer from "./Footer";
import { IntroContext } from "./IntroContext";

const INTRO_SESSION_KEY = "hk_intro_played";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [introDone, setIntroDone] = useState(false);
  const [ready, setReady] = useState(false);
  const [skipCountdown, setSkipCountdown] = useState(false);

  useEffect(() => {
    // Reads sessionStorage (an external system) to decide whether the 3-2-1
    // countdown has already played this session — must run post-mount, SSR has no window.
    const played = sessionStorage.getItem(INTRO_SESSION_KEY);
    if (played) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSkipCountdown(true);
    }
    setReady(true);
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    setIntroDone(true);
  };

  return (
    <IntroContext.Provider value={{ introDone }}>
      {ready && <IntroOverlay onComplete={handleIntroComplete} skipCountdown={skipCountdown} />}
      <div className="grid-bg" style={{ opacity: introDone ? 1 : 0, transition: "opacity .8s" }} />
      <div className="noise" />
      <div className="scanline" />
      <Topbar />
      <RouteFlash />
      <main key={pathname}>{children}</main>
      <Footer />
    </IntroContext.Provider>
  );
}
