"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function ScrambleText({
  text,
  duration = 480,
  className,
}: {
  text: string;
  duration?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    const finalText = text;
    const len = finalText.length;
    const totalFrames = Math.round(duration / 28);
    frameRef.current = 0;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      frameRef.current++;
      const frame = frameRef.current;
      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = finalText[i];
        if (ch === " " || ch === "(" || ch === ")") {
          out += ch;
          continue;
        }
        const revealAt = (i / len) * totalFrames * 0.7;
        out += frame >= revealAt + totalFrames * 0.3 ? ch : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      setDisplay(out);
      if (frame >= totalFrames) {
        setDisplay(finalText);
        clearInterval(timerRef.current);
      }
    }, 28);
    return () => clearInterval(timerRef.current);
  }, [text, duration]);

  return <span className={className}>{display}</span>;
}
