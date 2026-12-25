import {
  navigationItems,
  type NavigationId,
} from "@/config/navigation";

import {
  WHEEL_CONFIG,
  WHEEL_LAYOUTS,
  type WheelOrientation,
} from "./semi-wheel.config";

import {
  createAnnularSector,
} from "./semi-wheel.geometry";

import styles from "./SemiWheel.module.css";

interface SemiWheelProps {
  orientation?: WheelOrientation;
  activeSection?: NavigationId;
}

export function SemiWheel({
  orientation = "desktop",
  activeSection = "about",
}: SemiWheelProps) {
  const layout = WHEEL_LAYOUTS[orientation];

  const {
    outerRadius,
    innerRadius,
    hubRadius,
    visibleAngle,
    sectionAngle,
    sectionGap,
  } = WHEEL_CONFIG;

  const outlinePath = createAnnularSector(
    layout.center,
    innerRadius,
    outerRadius,
    layout.startAngle,
    layout.startAngle + visibleAngle,
  );

  return (
    <div
      className={`${styles.wheel} ${styles[orientation]}`}
      aria-hidden="true"
    >
      <svg
        className={styles.svg}
        viewBox={layout.viewBox}
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        {/* Continuous wheel surface */}

        <path
          d={outlinePath}
          className={styles.wheelSurface}
        />

        {/* Individual navigation sectors */}

        {navigationItems.map((item, index) => {
          const startAngle =
            layout.startAngle +
            index * sectionAngle +
            sectionGap / 2;

          const endAngle =
            layout.startAngle +
            (index + 1) * sectionAngle -
            sectionGap / 2;

          const path = createAnnularSector(
            layout.center,
            innerRadius,
            outerRadius,
            startAngle,
            endAngle,
          );

          const isActive =
            item.id === activeSection;

          return (
            <path
              key={item.id}
              d={path}
              data-section={item.id}
              className={[
                styles.sector,
                isActive ? styles.active : "",
              ].join(" ")}
            />
          );
        })}

        {/* Outer and inner boundaries */}

        <path
          d={outlinePath}
          className={styles.outline}
        />

        {/* Central hub */}

        <circle
          cx={layout.center.x}
          cy={layout.center.y}
          r={hubRadius}
          className={styles.hub}
        />
      </svg>
    </div>
  );
}