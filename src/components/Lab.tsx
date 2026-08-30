"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { labItems } from "@/data/lab";

export default function Lab() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState);
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollByTiles = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.5, behavior: "smooth" });
  };

  return (
    <div className="lab-carousel">
      <button
        className="race-arrow"
        onClick={() => scrollByTiles(-1)}
        disabled={!canScrollLeft}
        aria-label="Scroll lab tiles left"
      >
        ‹
      </button>

      <div className="lab-grid" ref={trackRef}>
        {labItems.map((item) => (
          <a className="lab-tile" key={item.slug} href={item.href} target="_blank" rel="noopener">
            <div className="lab-tile-image">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 860px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              ) : (
                <span className="lab-tile-placeholder mono">PDF DECK</span>
              )}
            </div>
            <div className="lab-tile-body">
              <h4 className="lab-tile-title">{item.title}</h4>
              <p className="lab-tile-brief">{item.brief}</p>
              <span className="lab-tile-cta mono">Click to View ↗</span>
            </div>
          </a>
        ))}
      </div>

      <button
        className="race-arrow"
        onClick={() => scrollByTiles(1)}
        disabled={!canScrollRight}
        aria-label="Scroll lab tiles right"
      >
        ›
      </button>
    </div>
  );
}
