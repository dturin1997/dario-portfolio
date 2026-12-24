export function ArchitecturalIllustration() {
  return (
    <svg
      viewBox="0 0 400 280"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full text-accent-secondary"
    >
      <g
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.25"
      >
        <path d="M20 40H380" />
        <path d="M20 80H380" />
        <path d="M20 120H380" />
        <path d="M20 160H380" />
        <path d="M20 200H380" />
        <path d="M20 240H380" />

        <path d="M40 20V260" />
        <path d="M100 20V260" />
        <path d="M160 20V260" />
        <path d="M220 20V260" />
        <path d="M280 20V260" />
        <path d="M340 20V260" />
      </g>

      <g
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      >
        <path d="M60 180L200 100L340 180L200 260Z" />

        <path d="M60 130L200 50L340 130L200 210Z" />

        <path d="M60 80L200 0L340 80L200 160Z" />

        <path d="M60 80V180" />
        <path d="M200 160V260" />
        <path d="M340 80V180" />

        <path d="M130 120V220" strokeDasharray="5 5" />
        <path d="M270 120V220" strokeDasharray="5 5" />
      </g>

      <g
        stroke="var(--accent-hover)"
        strokeWidth="1.5"
      >
        <circle cx="200" cy="160" r="5" />
        <circle cx="60" cy="80" r="4" />
        <circle cx="340" cy="80" r="4" />

        <path d="M200 160L270 120L340 80" />
      </g>
    </svg>
  );
}