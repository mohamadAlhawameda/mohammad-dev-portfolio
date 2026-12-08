import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Decrypt } from "./Decrypt";

type TimelineEntry = {
  tag: string;
  org: string;
  role: string;
  body: string;
  link?: { href: string; label: string; external?: boolean };
};

const timeline: TimelineEntry[] = [
  {
    tag: "Experience · Present",
    org: "WebSolArch",
    role: "Co-founder & Lead Developer",
    body: "I work directly with clients to design, build and deploy custom websites and applications. That covers the front end, backend systems, databases, cloud infrastructure and technical SEO, from the first call through ongoing maintenance.",
    link: { href: site.studio, label: "Visit the studio", external: true },
  },
  {
    tag: "Certification · 2026",
    org: "Anthropic",
    role: "Claude Certified Architect, Foundations",
    body: "Issued November 2026, valid through November 2027.",
    link: { href: "#credentials", label: "View and verify" },
  },
  {
    tag: "Education · 2026",
    org: "Mohawk College",
    role: "Certificate, Business Management",
    body: "Graduated November 2026.",
    link: { href: "#credentials", label: "View certificate" },
  },
  {
    tag: "Education · 2026",
    org: "McMaster University",
    role: "Bachelor of Software Engineering Technology",
    body: "Graduated August 2026.",
  },
  {
    tag: "Education",
    org: "Humber Polytechnic",
    role: "Advanced Diploma, Computer Programming & Analysis",
    body: "Graduated with Honours, on the Dean's Honour List all six semesters.",
  },
];

export default function About() {
  return (
    <section id="about" className="section bg">
      <div className="shell">
        <header className="section-head" data-reveal>
          <p className="kicker">
            <Decrypt text="About" />
          </p>
          <h2 className="display">
            From the first idea
            <br />
            <em>to production.</em>
          </h2>
        </header>

        <div className="bg-layout">
          <figure className="portrait" data-reveal>
            <div className="portrait-photo">
              <Image
                src="/image.jpeg"
                alt="Portrait of Mohammad Alhawamdeh"
                width={800}
                height={800}
                sizes="(max-width: 900px) 80vw, 420px"
              />
            </div>
            <figcaption>
              <span>Mohammad Alhawamdeh</span>
              <span>Software Engineer, Toronto</span>
            </figcaption>
          </figure>

          <div className="bg-copy">
            <p className="bg-lede" data-reveal>
              A software engineering graduate who likes taking a product from an
              idea to something running in production, and then looking after
              it.
            </p>

            <ol className="timeline">
              {timeline.map(({ tag, org, role, body, link }) => (
                <li className="timeline-item" key={org} data-reveal>
                  <span className="timeline-tag">{tag}</span>
                  <h3>{org}</h3>
                  <p className="timeline-role">{role}</p>
                  <p>{body}</p>
                  {link && (
                    <a
                      href={link.href}
                      {...(link.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="link-gold"
                    >
                      {link.label}{" "}
                      {link.external ? (
                        <ArrowUpRight size={14} />
                      ) : (
                        <ArrowUp size={14} />
                      )}
                    </a>
                  )}
                </li>
              ))}
            </ol>
            <a
              className="btn btn-ghost"
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              Full résumé (PDF) <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
