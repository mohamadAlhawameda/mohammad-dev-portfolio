"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Calendar, Check, Copy, X } from "lucide-react";
import { site } from "@/lib/site";
import { Decrypt } from "./Decrypt";

const fields = [
  {
    name: "name",
    label: "Name",
    placeholder: "Alex Taylor",
    autoComplete: "name",
    maxLength: 150,
  },
  {
    name: "email",
    label: "Email",
    placeholder: "alex@company.com",
    autoComplete: "email",
    maxLength: 254,
    type: "email",
  },
  {
    name: "subject",
    label: "Subject",
    placeholder: "A role, a project, an idea",
    maxLength: 200,
  },
] as const;

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [meetingOpen, setMeetingOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!meetingOpen) return;
    dialogRef.current?.showModal();
    document.documentElement.classList.add("menu-lock");
    return () => document.documentElement.classList.remove("menu-lock");
  }, [meetingOpen]);

  useEffect(() => {
    const open = () => setMeetingOpen(true);
    window.addEventListener("meeting:open", open);
    return () => window.removeEventListener("meeting:open", open);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.error ||
            "Your message could not be sent. Please try again or email me directly.",
        );
      }
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Please try again or email me directly.",
      );
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  function closeMeeting() {
    dialogRef.current?.close();
    setMeetingOpen(false);
  }

  return (
    <section id="contact" className="section contact">
      <div className="shell">
        <header className="section-head" data-reveal>
          <p className="kicker">
            <Decrypt text="Contact" />
          </p>
          <h2 className="display display-xl">
            Let&apos;s <em>talk.</em>
          </h2>
        </header>

        <div className="contact-layout">
          <div className="contact-info" data-reveal>
            <p className="contact-lede">
              For engineering roles, client projects, or a conversation about my
              work, send me a message or book a call.
            </p>

            <div className="contact-email-row">
              <a href={`mailto:${site.email}`} className="contact-email">
                {site.email}
              </a>
              <button
                className="btn-icon"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>
              <span className="copy-toast" aria-live="polite">
                {copied ? "Copied" : ""}
              </span>
            </div>

            <dl className="contact-lines">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={site.phoneHref}>{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    mohammad-alhawamdeh <ArrowUpRight size={12} />
                  </a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    mohamadAlhawameda <ArrowUpRight size={12} />
                  </a>
                </dd>
              </div>
            </dl>

            <button
              className="meeting-card"
              onClick={() => setMeetingOpen(true)}
            >
              <Calendar size={18} />
              <span>
                <strong>Prefer to talk?</strong>
                <small>Book a 30-minute call</small>
              </span>
              <ArrowUpRight size={18} />
            </button>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            {fields.map((field) => (
              <div className="field" key={field.name}>
                <label htmlFor={`contact-${field.name}`}>{field.label}</label>
                <input
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={"type" in field ? field.type : "text"}
                  autoComplete={
                    "autoComplete" in field ? field.autoComplete : undefined
                  }
                  placeholder={field.placeholder}
                  maxLength={field.maxLength}
                  required
                  value={form[field.name]}
                  onChange={(event) =>
                    setForm({ ...form, [field.name]: event.target.value })
                  }
                />
              </div>
            ))}
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="A few details to get us started"
                required
                maxLength={10000}
                value={form.message}
                onChange={(event) =>
                  setForm({ ...form, message: event.target.value })
                }
              />
            </div>
            <div className="form-foot">
              <div
                className="form-status"
                aria-live="polite"
                aria-atomic="true"
              >
                {status === "success" && (
                  <p className="form-success">
                    Thank you. I&apos;ll be in touch soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="form-error">{errorMessage}</p>
                )}
              </div>
              <button
                className="btn btn-primary"
                type="submit"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending…" : "Send message"}
                <ArrowUpRight size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="meeting-dialog"
        aria-labelledby="meeting-title"
        onClose={() => setMeetingOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMeeting();
        }}
      >
        <div className="meeting-head">
          <h3 id="meeting-title">Book a call</h3>
          <button
            autoFocus
            onClick={closeMeeting}
            className="btn-icon"
            aria-label="Close meeting scheduler"
          >
            <X size={18} />
          </button>
        </div>
        {meetingOpen && (
          <iframe
            src={site.calendly}
            title="Schedule a 30-minute meeting with Mohammad"
            className="meeting-frame"
          />
        )}
        <a
          href={site.calendly}
          target="_blank"
          rel="noopener noreferrer"
          className="meeting-fallback"
        >
          Open the scheduler in a new tab <ArrowUpRight size={13} />
        </a>
      </dialog>
    </section>
  );
}
