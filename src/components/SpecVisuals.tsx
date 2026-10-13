"use client";

import { useEffect, useRef, useState } from "react";

/** Packets travelling client → API → database. */
export function FlowVisual() {
  const path = "M30 60 H130 M150 60 H250";
  return (
    <svg viewBox="0 0 280 120" className="spec-svg" aria-hidden="true">
      <path d={path} className="spec-wire" />
      {[
        [20, "Client"],
        [140, "API"],
        [260, "Data"],
      ].map(([x, label]) => (
        <g key={label as string}>
          <rect
            x={(x as number) - 18}
            y="42"
            width="36"
            height="36"
            className="spec-node"
          />
          <text x={x as number} y="100" className="spec-label">
            {label}
          </text>
        </g>
      ))}
      {[0, 0.8, 1.6].map((delay) => (
        <circle key={delay} r="2.6" className="spec-packet">
          <animateMotion
            dur="2.4s"
            begin={`${delay}s`}
            repeatCount="indefinite"
            path="M38 60 H242"
          />
        </circle>
      ))}
      <circle r="2.2" className="spec-packet spec-packet-return">
        <animateMotion
          dur="2.4s"
          begin="1.2s"
          repeatCount="indefinite"
          path="M242 66 H38"
        />
      </circle>
    </svg>
  );
}

/** A delivery pipeline that keeps re-running. */
export function PipelineVisual() {
  const stages = ["build", "test", "deploy", "serve"];
  return (
    <div className="pipeline" aria-hidden="true">
      {stages.map((stage, i) => (
        <div
          className="pipeline-row"
          key={stage}
          style={{ animationDelay: `${i * 0.7}s` }}
        >
          <span className="pipeline-name">{stage}</span>
          <span className="pipeline-bar">
            <span style={{ animationDelay: `${i * 0.7}s` }} />
          </span>
          <span className="pipeline-ok">ok</span>
        </div>
      ))}
    </div>
  );
}

/** A layout being drawn, line by line. */
export function WireframeVisual() {
  return (
    <svg viewBox="0 0 280 120" className="spec-svg wire" aria-hidden="true">
      <rect x="10" y="8" width="260" height="104" rx="4" pathLength="1" />
      <line x1="10" y1="24" x2="270" y2="24" pathLength="1" />
      <rect x="22" y="36" width="110" height="10" pathLength="1" />
      <rect x="22" y="54" width="80" height="6" pathLength="1" />
      <rect x="22" y="66" width="96" height="6" pathLength="1" />
      <rect x="22" y="86" width="44" height="14" rx="7" pathLength="1" />
      <circle cx="210" cy="68" r="32" pathLength="1" />
      <circle cx="210" cy="68" r="20" pathLength="1" />
    </svg>
  );
}

const HEX = "0123456789abcdef";

/** A hash that keeps re-signing itself. */
export function HashVisual() {
  const [lines, setLines] = useState<string[]>(["", "", ""]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const random = (n: number) =>
      Array.from({ length: n }, () => HEX[Math.floor(Math.random() * 16)]).join(
        "",
      );
    const make = () => [
      `sha256:${random(18)}`,
      `jwt.${random(8)}.${random(8)}`,
      `tls1.3 · ${random(12)}`,
    ];
    setLines(make());
    if (reduced) return;
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
    );
    if (ref.current) observer.observe(ref.current);
    const id = window.setInterval(() => visible && setLines(make()), 140);
    return () => {
      window.clearInterval(id);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="hash" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 40 48" className="hash-lock">
        <path d="M10 22V14a10 10 0 0 1 20 0v8" />
        <rect x="4" y="22" width="32" height="22" rx="3" />
        <circle cx="20" cy="32" r="3" />
        <path d="M20 35v4" />
      </svg>
      <div className="hash-lines">
        {lines.map((line, i) => (
          <span key={i} suppressHydrationWarning>
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
