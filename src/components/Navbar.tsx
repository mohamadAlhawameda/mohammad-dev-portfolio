"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import BrandMark from "./BrandMark";
import LocalTime from "./LocalTime";
import { sections, site } from "@/lib/site";

const navLinks = sections.filter(({ id }) => id !== "specification");

export function openPalette() {
  window.dispatchEvent(new CustomEvent("palette:open"));
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["top", ...sections.map(({ id }) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-lock", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`nav ${scrolled ? "nav-scrolled" : ""} ${open ? "nav-open" : ""}`}
      >
        <div className="shell nav-inner">
          <a
            href="#top"
            className="nav-brand"
            aria-label="Mohammad Alhawamdeh, back to top"
            onClick={() => setOpen(false)}
          >
            <BrandMark className="nav-mark" />
            <span className="nav-brand-text">
              <span>Alhawamdeh</span>
              <small>Software Engineer</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-tools">
            <span className="nav-clock" aria-label="Local time in Toronto">
              <span className="live-dot" aria-hidden="true" />
              TOR <LocalTime />
            </span>
            <button
              className="nav-cmd"
              onClick={openPalette}
              aria-label="Open command menu"
            >
              <kbd>⌘</kbd>
              <kbd>K</kbd>
            </button>
            <a
              className="nav-resume"
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé <ArrowUpRight size={14} />
            </a>
            <button
              className="nav-toggle"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Kept outside the header: its backdrop-filter would trap this fixed panel. */}
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile navigation">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a href={site.resume} target="_blank" rel="noopener noreferrer">
            Résumé <ArrowUpRight size={14} />
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </>
  );
}
