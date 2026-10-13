// Monogram: an M and A sharing one engraved stroke, set inside a bezel ring.
export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22.5" className="mark-ring" />
      <circle cx="24" cy="24" r="19" className="mark-ring-inner" />
      <path
        className="mark-glyph"
        d="M12 32V16.5L19.5 27L27 16.5V32M27 32L32.5 16.5L38 32M29.4 26H35.6"
      />
    </svg>
  );
}
