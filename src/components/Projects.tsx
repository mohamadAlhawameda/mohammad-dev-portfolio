import Image from "next/image";
import { ArrowUpRight, Github, Plus } from "lucide-react";
import { projectsData, type Project } from "@/lib/projects";
import { Decrypt } from "./Decrypt";

const featuredOrder = [1, 8, 6, 7];

const contributions: Record<number, string[]> = {
  1: [
    "AI-assisted writing through the OpenAI API",
    "Live editor with preview and PDF export",
    "Express API with persistent MongoDB storage",
  ],
  6: [
    "Client work from first consultation to delivery",
    "Cloud deployment, domains, SSL, Nginx and PM2",
    "Technical SEO and ongoing maintenance",
  ],
  8: [
    "Map and searchable listings for housing, jobs, education, mental health and legal support",
    "User accounts and profiles, with encryption and security built in",
    "AI chatbot in progress to guide people to the right services",
  ],
  7: [
    "Organizer, buyer and admin permissions",
    "Event, ticket and order data model in PostgreSQL",
    "JWT and OAuth sign-in, Stripe payments, AWS deployment",
  ],
};

const screenshots: Record<
  number,
  { src: string; alt: string; caption: string }
> = {
  1: {
    src: "/rolevant-preview.jpg",
    alt: "Homepage of Rolevant AI, the resume builder and scanner",
    caption: "Rolevant AI, live application",
  },
  6: {
    src: "/websolarch-preview.jpg",
    alt: "Homepage of WebSolArch, the Toronto web development studio",
    caption: "websolarch.com, live site",
  },
};

function ArchitectureFigure() {
  const nodes = [
    { x: 85, label: "Next.js", sub: "Client" },
    { x: 250, label: "Node · Express", sub: "API" },
    { x: 415, label: "PostgreSQL", sub: "Data" },
  ];
  const services = [
    { x: 150, label: "JWT / OAuth" },
    { x: 250, label: "Stripe" },
    { x: 350, label: "AWS" },
  ];
  return (
    <svg
      viewBox="0 0 500 300"
      className="arch"
      role="img"
      aria-label="Plicketz architecture: Next.js client, Node and Express API, PostgreSQL database, with JWT and OAuth, Stripe, and AWS"
    >
      <text x="24" y="34" className="arch-title">
        Plicketz
      </text>
      <text x="476" y="34" className="arch-meta" textAnchor="end">
        IN DEVELOPMENT
      </text>
      <path d="M145 120 H190 M310 120 H355" className="arch-wire" />
      {services.map(({ x }) => (
        <path
          key={x}
          d={`M250 150 V190 H${x} V215`}
          className="arch-wire arch-wire-dim"
        />
      ))}
      {nodes.map(({ x, label, sub }) => (
        <g key={label}>
          <rect
            x={x - 60}
            y="92"
            width="120"
            height="56"
            className="arch-node"
          />
          <text x={x} y="114" className="arch-sub">
            {sub.toUpperCase()}
          </text>
          <text x={x} y="134" className="arch-label">
            {label}
          </text>
        </g>
      ))}
      {services.map(({ x, label }) => (
        <g key={label}>
          <rect
            x={x - 44}
            y="215"
            width="88"
            height="30"
            className="arch-service"
          />
          <text x={x} y="234" className="arch-sub arch-service-text">
            {label}
          </text>
        </g>
      ))}
      {[0, 1.1].map((delay) => (
        <circle key={delay} r="3" className="arch-packet">
          <animateMotion
            dur="2.2s"
            begin={`${delay}s`}
            repeatCount="indefinite"
            path="M145 120 H355"
          />
        </circle>
      ))}
    </svg>
  );
}

function WraparoundFigure() {
  const pins = [
    { x: 70, y: 150 },
    { x: 150, y: 108 },
    { x: 238, y: 168, active: true },
    { x: 118, y: 228 },
    { x: 252, y: 238 },
  ];
  const listings = [
    { y: 96, cat: "HOUSING", name: "Housing support", km: "0.8 km" },
    {
      y: 140,
      cat: "MENTAL HEALTH",
      name: "Counselling",
      km: "1.4 km",
      active: true,
    },
    { y: 184, cat: "LEGAL", name: "Legal aid", km: "2.1 km" },
  ];
  return (
    <svg
      viewBox="0 0 500 300"
      className="arch"
      role="img"
      aria-label="Illustration of Wraparound 360: a map with support service pins next to searchable listings and an AI assistant"
    >
      <text x="24" y="34" className="arch-title">
        Wraparound 360
      </text>
      <text x="476" y="34" className="arch-meta" textAnchor="end">
        IN DEVELOPMENT
      </text>

      <rect
        x="24"
        y="52"
        width="270"
        height="224"
        rx="4"
        className="wrap-map"
      />
      <path
        d="M24 124 H294 M24 204 H294 M92 52 V276 M204 52 V276 M24 258 L160 142 L294 96"
        className="wrap-street"
      />
      <path d="M24 82 C 100 104, 170 58, 294 76" className="wrap-river" />
      {pins.map(({ x, y, active }) => (
        <g key={`${x}-${y}`}>
          {active && (
            <circle cx={x} cy={y} r="6" className="wrap-pulse">
              <animate
                attributeName="r"
                values="6;20"
                dur="2s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.7;0"
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
          )}
          <circle
            cx={x}
            cy={y}
            r={active ? 6 : 4.5}
            className={active ? "wrap-pin is-active" : "wrap-pin"}
          />
        </g>
      ))}

      <rect
        x="310"
        y="52"
        width="166"
        height="30"
        rx="15"
        className="wrap-search"
      />
      <text x="326" y="71" className="wrap-text">
        Search support near you
      </text>
      {listings.map(({ y, cat, name, km, active }) => (
        <g key={cat}>
          <rect
            x="310"
            y={y}
            width="166"
            height="36"
            rx="3"
            className={active ? "wrap-card is-active" : "wrap-card"}
          />
          <text x="322" y={y + 14} className="wrap-cat">
            {cat}
          </text>
          <text x="322" y={y + 28} className="wrap-name">
            {name}
          </text>
          <text x="466" y={y + 28} className="wrap-text" textAnchor="end">
            {km}
          </text>
        </g>
      ))}

      <rect
        x="310"
        y="232"
        width="166"
        height="44"
        rx="10"
        className="wrap-chat"
      />
      <text x="324" y="250" className="wrap-cat">
        AI ASSISTANT
      </text>
      <text x="324" y="266" className="wrap-text">
        Coming soon
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={446 + i * 9} cy="254" r="2.2" className="wrap-dot">
          <animate
            attributeName="opacity"
            values="0.25;1;0.25"
            dur="1.2s"
            begin={`${i * 0.2}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  );
}

const figures: Record<number, { figure: React.ReactNode; caption: string }> = {
  7: {
    figure: <ArchitectureFigure />,
    caption: "Plicketz, planned architecture",
  },
  8: {
    figure: <WraparoundFigure />,
    caption: "Wraparound 360, map discovery (illustration)",
  },
};

function StatusBadge({ status }: { status?: Project["status"] }) {
  if (!status) return null;
  return (
    <span className={`status status-${status.split(" ")[0].toLowerCase()}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="case-links">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-gold"
        >
          Visit site <ArrowUpRight size={15} />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-quiet"
        >
          <Github size={15} /> Source code
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const featured = featuredOrder
    .map((id) => projectsData.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));
  const archive = projectsData.filter(
    (project) => !featuredOrder.includes(project.id),
  );

  return (
    <section id="work" className="section work">
      <div className="shell">
        <header className="section-head section-head-split" data-reveal>
          <div>
            <p className="kicker">
              <Decrypt text="Selected work" />
            </p>
            <h2 className="display">
              Four projects,
              <br />
              <em>in detail.</em>
            </h2>
          </div>
          <p className="section-intro">
            A live AI product, a support platform for underserved communities,
            the client studio I co-founded, and a ticketing platform I&apos;m
            building now.
          </p>
        </header>

        <div className="cases">
          {featured.map((project, i) => {
            const shot = screenshots[project.id];
            return (
              <article
                className={`case ${i % 2 ? "case-flip" : ""}`}
                key={project.id}
                data-reveal
              >
                <figure className="case-media">
                  <div className="case-frame">
                    {shot ? (
                      <div className="case-shot">
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={1280}
                          height={720}
                          sizes="(max-width: 900px) 92vw, 640px"
                        />
                      </div>
                    ) : (
                      figures[project.id]?.figure
                    )}
                  </div>
                  <figcaption className="case-caption">
                    {shot ? shot.caption : figures[project.id]?.caption}
                  </figcaption>
                </figure>

                <div className="case-body">
                  <div className="case-index">
                    <span className="case-number">0{i + 1}</span>
                    <span className="case-type">
                      {project.type === "Freelance"
                        ? "Client studio"
                        : project.type}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h3 className="case-title">{project.title}</h3>
                  <p className="case-desc">{project.description}</p>
                  <ul className="case-points">
                    {(contributions[project.id] ?? []).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="case-tools">{project.techStack.join(" · ")}</p>
                  <Links project={project} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="archive" data-reveal>
          <div className="archive-head">
            <h3>More projects</h3>
            <span>Select a project to read more</span>
          </div>
          {archive.map((project) => (
            <details className="archive-row" key={project.id}>
              <summary>
                <span className="archive-title">{project.title}</span>
                <span className="archive-type hide-sm">{project.type}</span>
                <span className="archive-stack hide-md">
                  {project.techStack.slice(0, 3).join(" · ")}
                </span>
                <span className="archive-toggle" aria-hidden="true">
                  <Plus size={16} />
                </span>
              </summary>
              <div className="archive-detail">
                <p className="archive-lede">{project.description}</p>
                <p>{project.detail}</p>
                <p className="case-tools">{project.techStack.join(" · ")}</p>
                <Links project={project} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
