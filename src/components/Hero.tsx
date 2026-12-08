import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import GuillocheDial from "./GuillocheDial";
import { DecryptCycle } from "./Decrypt";
import CredentialSeal from "./CredentialSeal";
import { site } from "@/lib/site";
import { featuredCredential } from "@/lib/credentials";

const roles = [
  "Software Engineer",
  "Backend & APIs",
  "Cloud Infrastructure",
  "Full-Stack Products",
];

const facts = [
  { label: "Currently", value: "Co-founder & Lead Developer, WebSolArch" },
  { label: "Education", value: "B.Tech, McMaster University, 2026" },
  { label: "Focus", value: "Backend systems, APIs and cloud" },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="shell hero-meta">
        <p className="hero-role">
          <span className="hero-prompt" aria-hidden="true">
            ~ $
          </span>
          <DecryptCycle words={roles} />
          <span className="hero-cursor" aria-hidden="true" />
        </p>
        <span>Toronto, Canada</span>
      </div>

      <div className="shell hero-body">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label="Mohammad Alhawamdeh">
            <span className="hero-line" aria-hidden="true">
              <span>Mohammad</span>
            </span>
            <span className="hero-line hero-line-italic" aria-hidden="true">
              <span>
                Alhawamdeh<i className="gold-dot">.</i>
              </span>
            </span>
          </h1>

          <div className="hero-lede">
            <a
              href="#credentials"
              className="hero-cred"
              aria-label={`${featuredCredential.name}, ${featuredCredential.level}, issued by ${featuredCredential.issuer}. See credentials.`}
            >
              <CredentialSeal className="hero-cred-seal" />
              <span className="hero-cred-text">
                <span className="hero-cred-kicker">
                  Certified by {featuredCredential.issuer}
                </span>
                <strong>
                  {featuredCredential.name}
                  <span> · {featuredCredential.level}</span>
                </strong>
              </span>
              <ArrowDownRight size={16} className="hero-cred-arrow" />
            </a>
            <p className="hero-statement">
              Backend depth,
              <br />
              <em>full-stack perspective.</em>
            </p>
            <p className="hero-text">
              I build web applications, APIs and the infrastructure behind them.
              My work spans product development, cloud deployment and custom
              websites for businesses.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">
                View selected work <ArrowDownRight size={16} />
              </a>
              <a
                className="btn btn-ghost"
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <figure className="hero-dial">
          <div className="dial-frame">
            <GuillocheDial />
          </div>
          <figcaption>Toronto, local time</figcaption>
        </figure>
      </div>

      <dl className="shell hero-facts">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
