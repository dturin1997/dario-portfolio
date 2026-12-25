export interface Point {
  x: number;
  y: number;
}

export function degreesToRadians(
  degrees: number,
): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Stabilizes SVG coordinates across server and browser
 * environments to prevent hydration mismatches.
 */
function normalizeCoordinate(value: number): number {
  return Number(value.toFixed(4));
}

export function polarToCartesian(
  center: Point,
  radius: number,
  angle: number,
): Point {
  const radians = degreesToRadians(angle);

  return {
    x: normalizeCoordinate(
      center.x + radius * Math.cos(radians),
    ),
    y: normalizeCoordinate(
      center.y + radius * Math.sin(radians),
    ),
  };
}

export function createAnnularSector(
  center: Point,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number,
): string {
  const outerStart = polarToCartesian(
    center,
    outerRadius,
    startAngle,
  );

  const outerEnd = polarToCartesian(
    center,
    outerRadius,
    endAngle,
  );

  const innerStart = polarToCartesian(
    center,
    innerRadius,
    startAngle,
  );

  const innerEnd = polarToCartesian(
    center,
    innerRadius,
    endAngle,
  );

  const largeArcFlag =
    endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x} ${outerStart.y}`,

    `A ${outerRadius} ${outerRadius}
       0 ${largeArcFlag} 1
       ${outerEnd.x} ${outerEnd.y}`,

    `L ${innerEnd.x} ${innerEnd.y}`,

    `A ${innerRadius} ${innerRadius}
       0 ${largeArcFlag} 0
       ${innerStart.x} ${innerStart.y}`,

    "Z",
  ].join(" ");
}