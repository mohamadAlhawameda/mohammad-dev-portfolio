"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand, ShieldCheck, X } from "lucide-react";
import { Decrypt } from "./Decrypt";
import CredentialSeal from "./CredentialSeal";
import {
  credentials,
  featuredCredential as fc,
  type CredentialImage,
} from "@/lib/credentials";

export default function Credentials() {
  const [viewing, setViewing] = useState<CredentialImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (viewing && !dialog.open) dialog.showModal();
    if (!viewing && dialog.open) dialog.close();
  }, [viewing]);

  return (
    <section id="credentials" className="section creds">
      <div className="shell">
        <header className="section-head section-head-split" data-reveal>
          <div>
            <p className="kicker">
              <Decrypt text="Credentials" />
            </p>
            <h2 className="display">
              Certified,
              <br />
              <em>and verifiable.</em>
            </h2>
          </div>
          <p className="section-intro">
            Certifications, degrees and recognition, each with the original
            document. The Anthropic certification can be checked directly on
            Credly.
          </p>
        </header>

        <article className="cred-feature" data-reveal>
          <div className="cred-feature-copy">
            <div className="cred-feature-head">
              <CredentialSeal className="cred-seal" />
              <div>
                <p className="cred-eyebrow">
                  {fc.issuer} · Professional certification
                </p>
                <p className="cred-status">
                  <ShieldCheck size={14} /> Active · verified on Credly
                </p>
              </div>
            </div>

            <h3 className="cred-title">
              {fc.name}
              <br />
              <em>{fc.level}</em>
            </h3>
            <p className="cred-summary">{fc.summary}</p>

            <dl className="cred-meta">
              <div>
                <dt>Issuer</dt>
                <dd>{fc.issuer}</dd>
              </div>
              <div>
                <dt>Credential</dt>
                <dd>{fc.code}</dd>
              </div>
              <div>
                <dt>Issued</dt>
                <dd>
                  <time dateTime={fc.issuedISO}>{fc.issued}</time>
                </dd>
              </div>
              <div>
                <dt>Valid until</dt>
                <dd>{fc.expires}</dd>
              </div>
            </dl>

            <ul className="cred-skills" aria-label="Areas covered">
              {fc.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            <div className="cred-actions">
              <a
                className="btn btn-primary"
                href={fc.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify on Credly <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setViewing(fc.image)}
              >
                View certificate <Expand size={15} />
              </button>
            </div>
          </div>

          <button
            type="button"
            className="cred-feature-media"
            onClick={() => setViewing(fc.image)}
            aria-label="Enlarge the Claude Certified Architect certificate"
          >
            <Image
              src={fc.image.src}
              alt={fc.image.alt}
              width={fc.image.width}
              height={fc.image.height}
              sizes="(max-width: 960px) 92vw, 620px"
              priority={false}
            />
          </button>
        </article>

        <ul className="cred-grid">
          {credentials.map((c, i) => (
            <li
              key={c.title}
              className={`cred-card${c.image ? " cred-card-doc" : ""}`}
              data-reveal
              style={{ transitionDelay: `${(i % 3) * 70}ms` }}
            >
              <div className="cred-card-top">
                <span className="cred-kind">{c.kind}</span>
                <span className="cred-date">{c.date}</span>
              </div>
              <h3>{c.title}</h3>
              <p className="cred-issuer">{c.issuer}</p>
              {c.note && <p className="cred-note">{c.note}</p>}
              {c.image && (
                <button
                  type="button"
                  className="cred-thumb"
                  onClick={() => setViewing(c.image!)}
                >
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    width={c.image.width}
                    height={c.image.height}
                    sizes="(max-width: 640px) 90vw, 360px"
                  />
                  <span className="cred-thumb-label">
                    View document <Expand size={13} />
                  </span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="cred-viewer"
        aria-label={viewing?.alt ?? "Certificate"}
        onClose={() => setViewing(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setViewing(null);
        }}
      >
        {viewing && (
          <button
            type="button"
            className="btn-icon cred-viewer-close"
            onClick={() => setViewing(null)}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        )}
        {viewing && (
          <figure>
            <Image
              src={viewing.src}
              alt={viewing.alt}
              width={viewing.width}
              height={viewing.height}
              sizes="92vw"
              loading="eager"
            />
            <figcaption>{viewing.alt}</figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
