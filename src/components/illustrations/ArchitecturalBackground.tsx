function ArchitecturalTower() {
  return (
    <svg
      viewBox="0 0 360 480"
      fill="none"
      focusable="false"
      className="architecture-tower"
    >
      <g
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      >
        {/* Main structure */}

        <path d="M60 120L180 50L300 120L180 190Z" />

        <path d="M60 120V360L180 430L300 360V120" />

        <path d="M180 190V430" />

        {/* Horizontal structural divisions */}

        {Array.from({ length: 7 }, (_, index) => {
          const offset = index * 30;

          return (
            <path
              key={index}
              d={`
                M60 ${150 + offset}
                L180 ${220 + offset}
                L300 ${150 + offset}
              `}
            />
          );
        })}

        {/* Vertical structural divisions */}

        {Array.from({ length: 5 }, (_, index) => {
          const x = 80 + index * 20;
          const y = 120 + ((x - 60) * 70) / 120;

          return (
            <path
              key={index}
              d={`M${x} ${y}V${y + 240}`}
            />
          );
        })}

        {Array.from({ length: 5 }, (_, index) => {
          const x = 200 + index * 20;
          const y = 190 - ((x - 180) * 70) / 120;

          return (
            <path
              key={index}
              d={`M${x} ${y}V${y + 240}`}
            />
          );
        })}

        {/* Roof details */}

        <path d="M100 120L180 74L260 120L180 166Z" />

        <path d="M140 120L180 97L220 120L180 143Z" />
      </g>

      {/* Construction guides */}

      <g
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="4 6"
      >
        <path d="M20 120H340" />
        <path d="M20 360H340" />
        <path d="M180 20V460" />
        <path d="M60 90V390" />
        <path d="M300 90V390" />
      </g>
    </svg>
  );
}

function StructuralLayers() {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      focusable="false"
      className="architecture-layers"
    >
      <g
        stroke="currentColor"
        strokeWidth="0.8"
      >
        {Array.from({ length: 5 }, (_, index) => {
          const offset = index * 40;

          return (
            <path
              key={index}
              d={`
                M40 ${100 + offset}
                L240 ${20 + offset}
                L440 ${100 + offset}
                L240 ${180 + offset}
                Z
              `}
            />
          );
        })}

        <path d="M40 100V260" />
        <path d="M240 180V340" />
        <path d="M440 100V260" />
      </g>

      <g
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="5 6"
      >
        <path d="M140 60V300" />
        <path d="M340 60V300" />
        <path d="M20 180H460" />
      </g>

      <g fill="currentColor">
        <circle cx="40" cy="100" r="2.5" />
        <circle cx="240" cy="180" r="2.5" />
        <circle cx="440" cy="100" r="2.5" />
      </g>
    </svg>
  );
}

function ConstructionDiagram() {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      focusable="false"
      className="architecture-diagram"
    >
      <g
        stroke="currentColor"
        strokeWidth="0.7"
      >
        <circle cx="160" cy="160" r="130" />
        <circle cx="160" cy="160" r="100" />
        <circle cx="160" cy="160" r="70" />
        <circle cx="160" cy="160" r="40" />

        <path d="M160 10V310" />
        <path d="M10 160H310" />

        <path d="M54 54L266 266" />
        <path d="M266 54L54 266" />

        <path d="M160 30L290 160L160 290L30 160Z" />
      </g>

      <circle
        cx="160"
        cy="160"
        r="115"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="3 8"
      />
    </svg>
  );
}

export function ArchitecturalBackground() {
  return (
    <div
      className="architecture-decoration"
      aria-hidden="true"
    >
      <ArchitecturalTower />
      <StructuralLayers />
      <ConstructionDiagram />
    </div>
  );
}