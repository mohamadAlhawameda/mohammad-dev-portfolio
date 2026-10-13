"use client";

import { useEffect, useRef, useState } from "react";
import { INTRO_SESSION_KEY } from "@/lib/site";

const COMMAND = "whoami";
const NAME = "MOHAMMAD ALHAWAMDEH";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#$%&*+=";

// Timeline, in seconds.
const TYPE_START = 0.35;
const TYPE_STEP = 0.11;
const DECODE_START = 1.25;
const DECODE_STEP = 0.07;
const DECODE_SPIN = 0.5; // how long each character scrambles before locking
const PROGRESS_START = 0.35;
const PROGRESS_END = 3.4;
const EXIT_AT = 4700; // ms
const EXIT_MS = 1300;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

export default function Intro() {
  const [phase, setPhase] = useState<"run" | "exit" | "done">("run");
  const finishRef = useRef<() => void>(() => {});
  const rootRef = useRef<HTMLDivElement>(null);
  const commandRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_SESSION_KEY) === "seen";
    } catch {
      // Storage can be unavailable; the intro still plays and ends on its own.
    }
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (seen || reduced) {
      html.classList.add("hero-go");
      setPhase("done");
      return;
    }

    html.classList.add("intro-lock");
    let finished = false;
    let frame = 0;
    let doneTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem(INTRO_SESSION_KEY, "seen");
      } catch {
        // Without storage the intro simply plays again next visit.
      }
      cancelAnimationFrame(frame);
      if (nameRef.current) nameRef.current.textContent = NAME;
      setPhase("exit");
      html.classList.remove("intro-lock");
      html.classList.add("hero-go");
      doneTimer = window.setTimeout(() => setPhase("done"), EXIT_MS);
    };
    finishRef.current = finish;
    const exitTimer = window.setTimeout(finish, EXIT_AT);

    const start = performance.now();
    let lastScramble = 0;
    const tick = (now: number) => {
      const t = (now - start) / 1000;

      // 1. Type the command.
      const typed = Math.max(
        0,
        Math.min(COMMAND.length, Math.floor((t - TYPE_START) / TYPE_STEP) + 1),
      );
      if (commandRef.current)
        commandRef.current.textContent = COMMAND.slice(
          0,
          t < TYPE_START ? 0 : typed,
        );
      rootRef.current?.classList.toggle("intro-typing", t < DECODE_START);

      // 2. Decode the name, left to right. Scrambled glyphs refresh every ~50ms.
      if (nameRef.current && t >= DECODE_START && now - lastScramble > 50) {
        lastScramble = now;
        let markup = "";
        for (let i = 0; i < NAME.length; i++) {
          const char = NAME[i];
          const lockAt = DECODE_START + DECODE_SPIN + i * DECODE_STEP;
          const showAt = DECODE_START + i * DECODE_STEP * 0.5;
          if (char === " ") markup += "&nbsp;";
          else if (t >= lockAt) markup += char;
          else if (t >= showAt)
            markup += `<span class="intro-glyph">${randomGlyph()}</span>`;
          else markup += "&nbsp;";
        }
        nameRef.current.innerHTML = markup;
      }

      // 3. Progress bar.
      const progress = easeOut(
        Math.min(
          1,
          Math.max(0, (t - PROGRESS_START) / (PROGRESS_END - PROGRESS_START)),
        ),
      );
      if (barRef.current)
        barRef.current.style.transform = `scaleX(${progress})`;
      if (percentRef.current)
        percentRef.current.textContent = `${String(Math.round(progress * 100)).padStart(3, "0")}%`;

      if (t < PROGRESS_END + 0.2) frame = requestAnimationFrame(tick);
      else if (nameRef.current) nameRef.current.textContent = NAME;
    };
    frame = requestAnimationFrame(tick);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKey);
      html.classList.remove("intro-lock");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      ref={rootRef}
      className={`intro intro-${phase} intro-typing`}
      role="presentation"
    >
      <div className="intro-curtain" />
      <div className="intro-term" aria-hidden="true">
        <p className="intro-cmd">
          <span className="intro-prompt">~ $</span> <span ref={commandRef} />
          <span className="intro-cursor" />
        </p>
        <p className="intro-name">
          <span ref={nameRef} suppressHydrationWarning>
            {" ".repeat(NAME.length)}
          </span>
        </p>
        <div className="intro-meter">
          <div className="intro-meter-row">
            <span>Software Engineer · Toronto</span>
            <span ref={percentRef}>000%</span>
          </div>
          <span className="intro-bar">
            <span ref={barRef} />
          </span>
        </div>
      </div>
      <button className="intro-skip" onClick={() => finishRef.current()}>
        Skip
      </button>
    </div>
  );
}
