"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CornerDownLeft, Search } from "lucide-react";
import { INTRO_SESSION_KEY, sections, site } from "@/lib/site";
import { featuredCredential } from "@/lib/credentials";

type Command = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
};

const go = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const openTab = (url: string) =>
  window.open(url, "_blank", "noopener,noreferrer");

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const commands = useMemo<Command[]>(
    () => [
      ...sections.map(({ id, label }) => ({
        id: `go-${id}`,
        group: "Navigate",
        label,
        run: () => go(id),
      })),
      {
        id: "top",
        group: "Navigate",
        label: "Back to the top",
        run: () => go("top"),
      },
      {
        id: "copy",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        run: () => {
          navigator.clipboard?.writeText(site.email).then(
            () => {
              setToast("Email copied");
              window.setTimeout(() => setToast(""), 1600);
            },
            () => (window.location.href = `mailto:${site.email}`),
          );
        },
      },
      {
        id: "call",
        group: "Actions",
        label: "Book a 30-minute call",
        run: () => {
          go("contact");
          window.dispatchEvent(new CustomEvent("meeting:open"));
        },
      },
      {
        id: "loadtest",
        group: "Actions",
        label: "Run the load test",
        hint: "system design",
        run: () => go("loadtest"),
      },
      {
        id: "intro",
        group: "Actions",
        label: "Replay the intro",
        run: () => {
          try {
            sessionStorage.removeItem(INTRO_SESSION_KEY);
          } catch {}
          window.scrollTo(0, 0);
          window.location.reload();
        },
      },
      {
        id: "resume",
        group: "Open",
        label: "Résumé (PDF)",
        hint: "new tab",
        run: () => openTab(site.resume),
      },
      {
        id: "verify-claude",
        group: "Open",
        label: "Verify Claude Certified Architect",
        hint: "Credly",
        run: () => openTab(featuredCredential.verifyUrl),
      },
      {
        id: "github",
        group: "Open",
        label: "GitHub",
        hint: "new tab",
        run: () => openTab(site.github),
      },
      {
        id: "linkedin",
        group: "Open",
        label: "LinkedIn",
        hint: "new tab",
        run: () => openTab(site.linkedin),
      },
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery("");
      setIndex(0);
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const run = (command?: Command) => {
    if (!command) return;
    setOpen(false);
    window.setTimeout(command.run, 60);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIndex((i) => (i + 1) % Math.max(1, filtered.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIndex((i) => (i - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(filtered[index]);
    }
  };

  let lastGroup = "";

  return (
    <>
      <dialog
        ref={dialogRef}
        className="palette"
        aria-label="Command menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        <div className="palette-box" onKeyDown={onKeyDown}>
          <div className="palette-search">
            <Search size={16} />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Type a command or search…"
              aria-label="Search commands"
              aria-controls="palette-list"
              aria-activedescendant={
                filtered[index] ? `cmd-${filtered[index].id}` : undefined
              }
              role="combobox"
              aria-expanded="true"
            />
            <kbd>esc</kbd>
          </div>
          <ul id="palette-list" className="palette-list" role="listbox">
            {filtered.length === 0 && (
              <li className="palette-empty">No matching commands.</li>
            )}
            {filtered.map((command, i) => {
              const header = command.group !== lastGroup ? command.group : null;
              lastGroup = command.group;
              return (
                <li key={command.id} role="presentation">
                  {header && <span className="palette-group">{header}</span>}
                  <button
                    id={`cmd-${command.id}`}
                    role="option"
                    aria-selected={i === index}
                    className="palette-item"
                    onMouseMove={() => setIndex(i)}
                    onClick={() => run(command)}
                    tabIndex={-1}
                  >
                    <ArrowRight size={14} className="palette-arrow" />
                    <span>{command.label}</span>
                    {command.hint && <small>{command.hint}</small>}
                    {i === index && (
                      <CornerDownLeft size={13} className="palette-enter" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="palette-foot">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> navigate
            </span>
            <span>
              <kbd>↵</kbd> run
            </span>
            <span className="palette-brand">MA / command</span>
          </div>
        </div>
      </dialog>
      <div
        className={`toast ${toast ? "toast-on" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </>
  );
}
