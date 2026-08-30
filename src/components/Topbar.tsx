"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useIntroDone } from "./IntroContext";

interface NavLink {
  id: string;
  href: string;
  label: string;
}

const NAV_LINKS: NavLink[] = [
  { id: "home", href: "/", label: "Home" },
  { id: "experience", href: "/#experience", label: "Work Experience" },
  { id: "projects", href: "/#projects", label: "Projects" },
  { id: "featured-works", href: "/#featured-works", label: "Featured Works" },
  { id: "lab", href: "/#lab", label: "Lab" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "about", href: "/#about", label: "About Me" },
];

// Not in NAV_LINKS since "Contact Me" already has its own button — kept
// separately so that button can still smooth-scroll via handleNavClick.
const CONTACT_LINK: NavLink = { id: "contact", href: "/#contact", label: "Contact" };

const SECTION_IDS = [...NAV_LINKS.map((l) => l.id), CONTACT_LINK.id];

// Fallback for standalone routes (e.g. /experience, /about) that still exist
// for direct linking but are no longer reachable via the anchor nav.
function activeIdForPathname(pathname: string): string {
  if (pathname === "/") return "home";
  const match = NAV_LINKS.find(
    (l) => l.id !== "home" && pathname.startsWith(`/${l.id}`)
  );
  return match?.id ?? "";
}

export default function Topbar() {
  const introDone = useIntroDone();
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(() => activeIdForPathname(pathname));

  useEffect(() => {
    if (pathname !== "/") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveId(activeIdForPathname(pathname));
      setCompact(false);
      return;
    }

    const onScroll = () => {
      setCompact(window.scrollY > 40);
      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) current = id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent, link: NavLink) => {
    setMenuOpen(false);
    if (pathname !== "/") return; // let Link navigate to "/" + hash normally
    e.preventDefault();
    if (link.id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div
      id="topbar"
      className={`topbar${compact ? " compact" : ""}`}
      style={{ opacity: introDone ? 1 : 0, transition: "opacity .6s" }}
    >
      <Link href="/" className="logo">
        HK<span style={{ color: "var(--dim)", fontWeight: 500 }}>.PORTFOLIO</span>
      </Link>
      <nav>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            onClick={(e) => handleNavClick(e, link)}
            className={activeId === link.id ? "active" : ""}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="topbar-right">
        <a href="/resume.pdf" target="_blank" rel="noopener" className="nav-btn">
          Resume ↓
        </a>
        <Link
          href="/#contact"
          className="nav-btn filled"
          onClick={(e) => handleNavClick(e, CONTACT_LINK)}
        >
          Contact Me
        </Link>
        <button
          className={`nav-toggle${menuOpen ? " open" : ""}`}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
        </button>
      </div>
      <div
        className={`mobile-menu-backdrop${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <div id="mobile-menu" className={`mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            onClick={(e) => handleNavClick(e, link)}
            tabIndex={menuOpen ? 0 : -1}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
