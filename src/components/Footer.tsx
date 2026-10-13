import { ArrowUp, ArrowUpRight } from "lucide-react";
import BrandMark from "./BrandMark";
import LocalTime from "./LocalTime";
import { sections, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <BrandMark className="footer-mark" />
            <p>
              Software engineer building backend systems, cloud infrastructure
              and the interfaces on top of them.
            </p>
          </div>
          <nav className="footer-col" aria-label="Footer sections">
            <span className="footer-label">Index</span>
            {sections.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="footer-col">
            <span className="footer-label">Elsewhere</span>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={12} />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={12} />
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer">
              Résumé <ArrowUpRight size={12} />
            </a>
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
          <div className="footer-col">
            <span className="footer-label">Toronto</span>
            <span className="footer-time">
              <LocalTime />
            </span>
            <span className="footer-hint">
              Press <kbd>⌘</kbd>
              <kbd>K</kbd> for the command menu
            </span>
          </div>
        </div>

        <p className="footer-wordmark" aria-hidden="true">
          Alhawamdeh<i>.</i>
        </p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Mohammad Alhawamdeh</span>
          <span className="hide-sm">Designed and built in Toronto</span>
          <a href="#top" className="footer-top-link">
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
