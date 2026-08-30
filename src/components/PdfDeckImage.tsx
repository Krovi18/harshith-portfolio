"use client";

import { useState } from "react";
import Image from "next/image";

export default function PdfDeckImage({
  images,
  alt,
  className = "case-image case-deck",
  sizes = "(max-width: 760px) 100vw, 50vw",
}: {
  images: string[];
  alt: string;
  className?: string;
  sizes?: string;
}) {
  const [page, setPage] = useState(0);
  const len = images.length;
  const hasPrev = page > 0;
  const hasNext = page < len - 1;

  return (
    <div className={className}>
      <Image
        key={images[page]}
        src={images[page]}
        alt={`${alt} — slide ${page + 1} of ${len}`}
        fill
        sizes={sizes}
      />
      <div className="case-deck-controls">
        <button
          type="button"
          className="case-deck-arrow"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={!hasPrev}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <span className="case-deck-count mono">
          {page + 1} / {len}
        </span>
        <button
          type="button"
          className="case-deck-arrow"
          onClick={() => setPage((p) => Math.min(len - 1, p + 1))}
          disabled={!hasNext}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>
    </div>
  );
}
