"use client";

import { useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { CodeXml } from "lucide-react";

import { navigationItems } from "@/config/navigation";

import { navigationIcons } from "../navigation-icons";

import {
  WHEEL_CONFIG,
  WHEEL_LAYOUTS,
  type WheelOrientation,
} from "./semi-wheel.config";

import {
  createAnnularSector,
  polarToCartesian,
} from "./semi-wheel.geometry";

import {
  getVisibleSectorPositions,
} from "./semi-wheel.rotation";

import styles from "./SemiWheel.module.css";

interface SemiWheelProps {
  orientation?: WheelOrientation;
}

export function SemiWheel({
  orientation = "desktop",
}: SemiWheelProps) {
  const pathname = usePathname();

  const clipId = useId();

  const layout = WHEEL_LAYOUTS[orientation];

  const {
    outerRadius,
    innerRadius,
    hubRadius,
    visibleAngle,
    sectionAngle,
    sectionGap,
    labelRadius,
    iconSize,
    labelFontSize,
    hubIconSize,
  } = WHEEL_CONFIG;

  /**
   * Determine the active navigation section
   * from the current application route.
   */
  const activeIndex = navigationItems.findIndex(
    (item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href ||
          pathname.startsWith(`${item.href}/`),
  );

  /**
   * Derive the wheel rotation from the active section.
   *
   * Unknown routes retain the initial wheel position.
   */
  const rotation =
    activeIndex >= 0
      ? -activeIndex * sectionAngle
      : 0;

  /**
   * Calculate the currently visible sector positions.
   */
  const visibleSectors = getVisibleSectorPositions(
    rotation,
    layout.startAngle,
    visibleAngle,
    navigationItems.length,
  );

  const outlinePath = createAnnularSector(
    layout.center,
    innerRadius,
    outerRadius,
    layout.startAngle,
    layout.startAngle + visibleAngle,
  );

  return (
    <nav
      className={`${styles.wheel} ${styles[orientation]}`}
      aria-label="Primary navigation"
    >
      <svg
        className={styles.svg}
        viewBox={layout.viewBox}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Semi-wheel navigation"
        data-rotation={rotation}
      >
        {/* Glass clipping geometry */}

        <defs>
          <clipPath id={clipId}>
            <path d={outlinePath} />
          </clipPath>
        </defs>

        {/* Background blur */}

        <foreignObject
          x={0}
          y={0}
          width={orientation === "desktop" ? 260 : 520}
          height={orientation === "desktop" ? 520 : 260}
          clipPath={`url(#${clipId})`}
          pointerEvents="none"
          aria-hidden="true"
        >
          <div className={styles.glassBackdrop} />
        </foreignObject>

        {/* Continuous wheel surface */}

        <path
          d={outlinePath}
          className={styles.wheelSurface}
          aria-hidden="true"
        />

        {/* Circular navigation sectors */}

        <g clipPath={`url(#${clipId})`}>
          {visibleSectors.map((sector) => {
            const item = navigationItems[sector.index];

            const startAngle =
              sector.startAngle + sectionGap / 2;

            const endAngle =
              sector.endAngle - sectionGap / 2;

            const path = createAnnularSector(
              layout.center,
              innerRadius,
              outerRadius,
              startAngle,
              endAngle,
            );

            const labelPosition = polarToCartesian(
              layout.center,
              labelRadius,
              sector.centerAngle,
            );

            const isActive =
              sector.index === activeIndex;

            const Icon = navigationIcons[item.id];

            const labelLines = item.label.split(" ");

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.label}
                aria-current={
                  isActive ? "page" : undefined
                }
                className={[
                  styles.sectorLink,
                  isActive ? styles.active : "",
                ].join(" ")}
                data-section={item.id}
              >
                {/* Interactive sector */}

                <path
                  d={path}
                  className={styles.sector}
                />

                {/* Upright icon and label */}

                <g
                  transform={`
                    translate(
                      ${labelPosition.x}
                      ${labelPosition.y}
                    )
                  `}
                  className={styles.sectorContent}
                  aria-hidden="true"
                >
                  <Icon
                    x={-iconSize / 2}
                    y={-32}
                    width={iconSize}
                    height={iconSize}
                    strokeWidth={1.6}
                  />

                  <text
                    textAnchor="middle"
                    fontSize={labelFontSize}
                    className={styles.label}
                  >
                    {labelLines.map(
                      (line, lineIndex) => (
                        <tspan
                          key={`${line}-${lineIndex}`}
                          x={0}
                          y={15 + lineIndex * 19}
                        >
                          {line}
                        </tspan>
                      ),
                    )}
                  </text>
                </g>
              </Link>
            );
          })}
        </g>

        {/* Wheel boundaries */}

        <path
          d={outlinePath}
          className={styles.outline}
          aria-hidden="true"
        />

        {/* Central hub */}

        <circle
          cx={layout.center.x}
          cy={layout.center.y}
          r={hubRadius}
          className={styles.hub}
          aria-hidden="true"
        />

        {/* Developer symbol */}

        <CodeXml
          x={
            layout.hubIconPosition.x -
            hubIconSize / 2
          }
          y={
            layout.hubIconPosition.y -
            hubIconSize / 2
          }
          width={hubIconSize}
          height={hubIconSize}
          strokeWidth={1.6}
          className={styles.hubIcon}
          aria-hidden="true"
        />
      </svg>
    </nav>
  );
}