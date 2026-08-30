"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function CountUp({
  target,
  suffix,
  duration = 900,
  className,
}: {
  target: number;
  suffix: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(`0${suffix}`);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!inView) return;
    const isFloat = Math.abs(target % 1) > 0.001;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      setValue((isFloat ? val.toFixed(1) : Math.round(val)) + suffix);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [inView, target, suffix, duration]);

  return (
    <div ref={ref} className={className}>
      {value}
    </div>
  );
}
