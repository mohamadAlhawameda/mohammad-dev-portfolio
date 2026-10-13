"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#$%&*+=";
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

const escape = (char: string) =>
  char === " "
    ? "&nbsp;"
    : char === "&"
      ? "&amp;"
      : char === "<"
        ? "&lt;"
        : char === ">"
          ? "&gt;"
          : char;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scramble `el` from `from` into `to`, locking characters left to right.
 * Returns a cancel function.
 */
function scramble(el: HTMLElement, from: string, to: string, duration: number) {
  const length = Math.max(from.length, to.length);
  const start = performance.now();
  let frame = 0;
  let last = 0;
  // Each position locks a little after the one before it, with slight jitter.
  const lockAt = Array.from(
    { length },
    (_, i) =>
      (0.35 + (i / Math.max(1, length - 1)) * 0.55 + Math.random() * 0.1) *
      duration,
  );

  const tick = (now: number) => {
    const elapsed = now - start;
    if (now - last > 45 || elapsed >= duration) {
      last = now;
      let markup = "";
      for (let i = 0; i < length; i++) {
        const target = to[i] ?? "";
        if (elapsed >= lockAt[i]) markup += escape(target);
        else if (target === " " || (from[i] === " " && !target))
          markup += "&nbsp;";
        else markup += `<span class="decrypt-glyph">${randomGlyph()}</span>`;
      }
      el.innerHTML = markup;
    }
    if (elapsed < duration) frame = requestAnimationFrame(tick);
    else el.textContent = to;
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

/** Decrypts its text once, the first time it scrolls into view. */
export function Decrypt({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let cancel = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        cancel = scramble(el, text, text, 650 + text.length * 35);
      },
      { threshold: 0.8 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancel();
    };
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} className="decrypt" aria-hidden="true">
        {text}
      </span>
    </>
  );
}

/** Cycles through `words`, decrypting each into the next. Pauses while off screen. */
export function DecryptCycle({
  words,
  interval = 3400,
}: {
  words: string[];
  interval?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || words.length < 2 || prefersReducedMotion()) return;
    let index = 0;
    let visible = true;
    let cancel = () => {};
    const observer = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
    );
    observer.observe(el);

    const id = window.setInterval(() => {
      if (!visible || document.hidden) return;
      const from = words[index];
      index = (index + 1) % words.length;
      cancel();
      cancel = scramble(el, from, words[index], 900);
    }, interval);

    return () => {
      window.clearInterval(id);
      observer.disconnect();
      cancel();
    };
  }, [words, interval]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span ref={ref} className="decrypt" aria-hidden="true">
        {words[0]}
      </span>
    </>
  );
}
