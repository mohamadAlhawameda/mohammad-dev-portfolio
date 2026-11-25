import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { site } from "@/lib/site";
import { Decrypt } from "./Decrypt";

type TimelineEntry = {
  tag: string;
  org: string;
  role: string;
  body: string;
  link?: { href: string; label: string };
  certificate?: { src: string; alt: string; width: number; height: number };
};

const timeline: TimelineEntry[] = [
  {
    tag: "Experience · Present",
    org: "WebSolArch",
    role: "Co-founder & Lead Developer",
    body: "I work directly with clients to design, build and deploy custom websites and applications. That covers the front end, backend systems, databases, cloud infrastructure and technical SEO, from the first call through ongoing maintenance.",
    link: { href: site.studio, label: "Visit the studio" },
  },
  {
    tag: "Education · 2026",
    org: "Mohawk College",
    role: "Certificate, Business Management",
    body: "Graduated November 2026.",
    certificate: {
      src: "/mohawk-certificate.jpg",
      alt: "Mohawk College Business Management certificate awarded to Mohammad Alhawamdeh, November 19, 2026",
      width: 2000,
      height: 1591,
    },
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
    body: "Graduated with Honours.",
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
              {timeline.map(({ tag, org, role, body, link, certificate }) => (
                <li className="timeline-item" key={org} data-reveal>
                  <span className="timeline-tag">{tag}</span>
                  {certificate ? (
                    <details className="recognition">
                      <summary>
                        <div>
                          <h3>{org}</h3>
                          <p className="timeline-role">{role}</p>
                        </div>
                        <span className="archive-toggle" aria-hidden="true">
                          <Plus size={16} />
                        </span>
                      </summary>
                      <p>{body}</p>
                      <Image
                        src={certificate.src}
                        alt={certificate.alt}
                        width={certificate.width}
                        height={certificate.height}
                        sizes="(max-width: 900px) 90vw, 520px"
                        className="certificate"
                      />
                    </details>
                  ) : (
                    <>
                      <h3>{org}</h3>
                      <p className="timeline-role">{role}</p>
                      <p>{body}</p>
                    </>
                  )}
                  {link && (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-gold"
                    >
                      {link.label} <ArrowUpRight size={14} />
                    </a>
                  )}
                </li>
              ))}
              <li className="timeline-item" data-reveal>
                <span className="timeline-tag">Recognition</span>
                <details className="recognition">
                  <summary>
                    <div>
                      <h3>Ontario Skills Competition</h3>
                      <p className="timeline-role">
                        Coding category, participant
                      </p>
                    </div>
                    <span className="archive-toggle" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </summary>
                  <p>
                    Solved programming challenges alongside technical students
                    from across Ontario.
                  </p>
                  <Image
                    src="/comp.png"
                    alt="Ontario Skills Competition certificate of participation"
                    width={1925}
                    height={1487}
                    sizes="(max-width: 900px) 90vw, 520px"
                    className="certificate"
                  />
                </details>
              </li>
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
