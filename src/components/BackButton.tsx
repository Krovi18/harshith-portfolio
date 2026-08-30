"use client";

import { useRouter } from "next/navigation";

export default function BackButton({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.back()}
      className={className}
      style={{
        background: "transparent",
        font: "inherit",
        color: "inherit",
        textAlign: "inherit",
        cursor: "pointer",
        width: "100%",
        ...style,
      }}
    >
      {children}
    </button>
  );
}
