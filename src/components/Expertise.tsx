import {
  FlowVisual,
  HashVisual,
  PipelineVisual,
  WireframeVisual,
} from "./SpecVisuals";
import { Decrypt } from "./Decrypt";

const areas = [
  {
    title: "Backend architecture",
    body: "REST APIs, authentication and data models, built in clear layers so they stay easy to change as the product grows.",
    tools: ["Node.js", "Express", "Spring Boot", "Django", ".NET"],
    visual: <FlowVisual />,
  },
  {
    title: "Cloud & delivery",
    body: "Deployments on AWS behind Nginx and PM2. I set up the domains, TLS and CI myself, and keep things running afterwards.",
    tools: ["AWS", "Docker", "Nginx", "PM2", "CI/CD"],
    visual: <PipelineVisual />,
  },
  {
    title: "Product interfaces",
    body: "Responsive interfaces in React and Next.js, with the same attention to typography, motion and accessibility as the API underneath.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind"],
    visual: <WireframeVisual />,
  },
  {
    title: "Security",
    body: "JWT and OAuth 2.0, role-based access and input validation, designed in from the start rather than added at the end.",
    tools: ["JWT", "OAuth 2.0", "RBAC", "TLS"],
    visual: <HashVisual />,
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="section">
      <div className="shell">
        <header className="section-head section-head-split" data-reveal>
          <div>
            <p className="kicker">
              <Decrypt text="Expertise" />
            </p>
            <h2 className="display">
              Four things
              <br />
              <em>I do well.</em>
            </h2>
          </div>
          <p className="section-intro">
            Most of my work sits behind the interface: the API, the data and the
            servers it runs on. I care just as much about the part people see.
          </p>
        </header>

        <div className="spec-grid">
          {areas.map(({ title, body, tools, visual }, i) => (
            <article
              className="spec-card"
              key={title}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="spec-no">0{i + 1}</span>
              <div className="spec-visual">{visual}</div>
              <h3>{title}</h3>
              <p>{body}</p>
              <p className="spec-tools">{tools.join(" · ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
