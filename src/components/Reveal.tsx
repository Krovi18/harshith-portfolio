"use client";

import { motion } from "framer-motion";

export default function Reveal({
  children,
  className,
  style,
  x = 0,
  y = 26,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
