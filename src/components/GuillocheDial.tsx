"use client";

import { useEffect, useRef } from "react";

const GOLD = "201, 169, 110";
const GOLD_BRIGHT = "230, 205, 152";
const IVORY = "234, 227, 212";
const BEATS_PER_SECOND = 8; // Sweep like a 28,800 vph mechanical movement.

function torontoOffsetMs() {
  const now = new Date();
  const there = new Date(
    now.toLocaleString("en-US", { timeZone: "America/Toronto" }),
  );
  const here = new Date(now.toLocaleString("en-US"));
  return there.getTime() - here.getTime();
}

export default function GuillocheDial() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const offset = torontoOffsetMs();
    let size = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    // Pointer position in dial space (-1..1); eased toward the target each frame.
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, strength: 0, target: 0 };
    const fonts = { serif: "serif", mono: "monospace" };
    const readFonts = () => {
      const style = getComputedStyle(document.documentElement);
      fonts.serif = style.getPropertyValue("--font-serif").trim() || "serif";
      fonts.mono = style.getPropertyValue("--font-mono").trim() || "monospace";
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = rect.width;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    };

    const drawHand = (
      angle: number,
      length: number,
      tail: number,
      width: number,
      color: string,
    ) => {
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-width, tail);
      ctx.lineTo(-width * 0.35, -length);
      ctx.lineTo(0, -length - width * 1.6);
      ctx.lineTo(width * 0.35, -length);
      ctx.lineTo(width, tail);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.shadowColor = "rgba(0,0,0,0.55)";
      ctx.shadowBlur = width * 3;
      ctx.shadowOffsetY = width * 1.2;
      ctx.fill();
      ctx.restore();
    };

    const draw = (now: number) => {
      const s = size;
      if (!s) return;
      const c = s / 2;
      const R = c * 0.96;
      const t = reduced ? 0 : now / 1000;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.strength += (pointer.target - pointer.strength) * 0.05;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, s, s);
      ctx.translate(c, c);

      // Dial plate: a faint radial sheen that follows the pointer like light on metal.
      const sheen = ctx.createRadialGradient(
        pointer.x * R * 0.5,
        pointer.y * R * 0.5,
        R * 0.05,
        0,
        0,
        R,
      );
      sheen.addColorStop(0, `rgba(${GOLD}, ${0.1 + pointer.strength * 0.06})`);
      sheen.addColorStop(0.55, "rgba(20, 19, 18, 0.35)");
      sheen.addColorStop(1, "rgba(10, 10, 11, 0)");
      ctx.fillStyle = sheen;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fill();

      // Guilloché: interlaced rosettes. Neighbouring rings share a phase twist so
      // their crossings form the moiré you see on engine-turned dials.
      const rings = 46;
      const inner = R * 0.2;
      const outer = R * 0.74;
      const step = (outer - inner) / rings;
      const petals = 18;
      const samples = 260;
      const px = pointer.x * R;
      const py = pointer.y * R;
      const sigma2 = (R * 0.32) ** 2;
      ctx.lineWidth = Math.max(0.5, s / 1200);
      for (let j = 0; j < rings; j++) {
        const base = inner + j * step;
        const amp = step * 2.4;
        const twist = j * 0.19 + t * 0.12;
        ctx.beginPath();
        for (let k = 0; k <= samples; k++) {
          const a = (k / samples) * Math.PI * 2;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          let r = base + amp * Math.sin(petals * a + twist);
          // The pointer presses the pattern outward like a loupe on the dial.
          const dx = ca * r - px;
          const dy = sa * r - py;
          r +=
            pointer.strength *
            step *
            5 *
            Math.exp(-(dx * dx + dy * dy) / sigma2);
          const x = ca * r;
          const y = sa * r;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.1 + 0.22 * Math.sin((j / rings) * Math.PI);
        ctx.strokeStyle = `rgba(${GOLD}, ${alpha})`;
        ctx.stroke();
      }

      // Chapter ring.
      ctx.strokeStyle = `rgba(${GOLD}, 0.55)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(${GOLD}, 0.25)`;
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.8, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 60; i++) {
        const major = i % 5 === 0;
        const a = (i / 60) * Math.PI * 2;
        ctx.save();
        ctx.rotate(a);
        ctx.strokeStyle = major
          ? `rgba(${GOLD_BRIGHT}, 0.95)`
          : `rgba(${GOLD}, 0.45)`;
        ctx.lineWidth = major ? Math.max(1.5, s / 260) : 1;
        ctx.beginPath();
        ctx.moveTo(0, -R + 4);
        ctx.lineTo(0, -R + (major ? R * 0.1 : R * 0.045));
        ctx.stroke();
        ctx.restore();
      }

      // Minute numerals in the mono face, like a railway track.
      ctx.fillStyle = `rgba(${IVORY}, 0.55)`;
      ctx.font = `${Math.max(9, s / 52)}px ${fonts.mono}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 1; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const rr = R * 0.86;
        ctx.fillText(
          String(i * 5).padStart(2, "0"),
          Math.cos(a) * rr,
          Math.sin(a) * rr,
        );
      }

      // Dial signatures.
      ctx.fillStyle = `rgba(${IVORY}, 0.9)`;
      ctx.font = `italic ${Math.max(12, s / 26)}px ${fonts.serif}`;
      ctx.fillText("Alhawamdeh", 0, -R * 0.42);
      ctx.fillStyle = `rgba(${GOLD}, 0.8)`;
      ctx.font = `${Math.max(8, s / 64)}px ${fonts.mono}`;
      ctx.fillText("TORONTO", 0, R * 0.44);

      // Toronto time.
      const date = new Date(Date.now() + offset);
      const ms = date.getMilliseconds();
      const sec =
        date.getSeconds() +
        Math.floor((ms / 1000) * BEATS_PER_SECOND) / BEATS_PER_SECOND;
      const min = date.getMinutes() + sec / 60;
      const hr = (date.getHours() % 12) + min / 60;

      drawHand(
        (hr / 12) * Math.PI * 2,
        R * 0.46,
        R * 0.08,
        Math.max(2.2, s / 150),
        `rgba(${GOLD_BRIGHT}, 1)`,
      );
      drawHand(
        (min / 60) * Math.PI * 2,
        R * 0.7,
        R * 0.08,
        Math.max(1.6, s / 210),
        `rgba(${GOLD_BRIGHT}, 1)`,
      );

      ctx.save();
      ctx.rotate((sec / 60) * Math.PI * 2);
      ctx.strokeStyle = `rgba(${IVORY}, 0.95)`;
      ctx.lineWidth = Math.max(0.8, s / 600);
      ctx.beginPath();
      ctx.moveTo(0, R * 0.16);
      ctx.lineTo(0, -R * 0.84);
      ctx.stroke();
      ctx.fillStyle = `rgba(${IVORY}, 0.95)`;
      ctx.beginPath();
      ctx.arc(0, R * 0.13, Math.max(2.5, s / 140), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = `rgba(${GOLD_BRIGHT}, 1)`;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(3.5, s / 95), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(10, 10, 11, 1)";
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.2, s / 300), 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = (now: number) => {
      draw(now);
      if (visible) frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      const inside = Math.hypot(pointer.tx, pointer.ty) < 1.15;
      pointer.target = inside ? 1 : 0;
    };
    const onPointerLeave = () => {
      pointer.target = 0;
    };

    readFonts();
    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) start();
    });
    visibility.observe(canvas);
    const onVisibilityChange = () => {
      visible = !document.hidden;
      if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!reduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }
    // Wait for the webfonts so the dial signature renders in Bodoni, not a fallback.
    document.fonts?.ready.then(() => {
      readFonts();
      draw(performance.now());
    });
    start();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="dial-canvas"
      role="img"
      aria-label="An engine-turned watch dial showing the current time in Toronto"
    />
  );
}
