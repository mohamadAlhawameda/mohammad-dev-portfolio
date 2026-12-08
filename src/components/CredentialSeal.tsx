/** A small coral seal for the Claude certification, echoing the badge's colour. */
export default function CredentialSeal({ className }: { className?: string }) {
  const rays = Array.from({ length: 12 }, (_, i) => (i * 360) / 12);
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M24 2.5 31.6 5l7.3 4.2 4.4 7.4 1.9 8.2-1.6 8.1-4.8 7-7.6 4.4-8.1 1.2-8-2-6.9-4.9-4.1-7.4L3.1 23l2.3-8.1 5-6.6 7-4.3Z"
        fill="#d97757"
      />
      <g stroke="#fbf3ea" strokeWidth="1.9" strokeLinecap="round">
        {rays.map((deg, i) => (
          <line
            key={deg}
            x1="24"
            y1="24"
            x2="24"
            y2={i % 2 ? 15.5 : 13}
            transform={`rotate(${deg} 24 24)`}
          />
        ))}
      </g>
    </svg>
  );
}
