"use client";

import { useId } from "react";
import Link from "next/link";
import {
  usePathname,
  useRouter,
} from "next/navigation";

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
  getIndexFromRotation,
  snapRotation,
} from "./semi-wheel.rotation";

import {
  useSemiWheelGesture,
} from "./useSemiWheelGesture";

import styles from "./SemiWheel.module.css";

interface SemiWheelProps {
  orientation?: WheelOrientation;
}

export function SemiWheel({
  orientation = "desktop",
}: SemiWheelProps) {
  const pathname = usePathname();
  
  const router = useRouter();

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
       * Selects the nearest navigation section
       * after a completed drag gesture.
       */
      function handleGestureComplete(
        finalRotation: number,
      ) {
        const snappedRotation = snapRotation(
          finalRotation,
          sectionAngle,
        );

        const targetIndex = getIndexFromRotation(
          snappedRotation,
          sectionAngle,
          navigationItems.length,
        );

        const targetItem =
          navigationItems[targetIndex];

        if (targetIndex === activeIndex) {
          return;
        }

        router.push(targetItem.href);
      }

  const {
    phase,
    visualRotation,
    handlers,
  } = useSemiWheelGesture({
    center: layout.center,

    rotation,

    onGestureComplete: handleGestureComplete,
  });

  /**
   * Calculate the currently visible sector positions.
   */
  const visibleSectors = getVisibleSectorPositions(
    visualRotation,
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
      <div className={styles.glassBackdrop} aria-hidden="true" />
      <svg
        className={styles.svg}
        viewBox={layout.viewBox}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Semi-wheel navigation"
        data-rotation={visualRotation}
        data-gesture-phase={phase}
        onDragStart={(event) => event.preventDefault()}
        {...handlers}
      >
        {/* Glass clipping geometry */}

        <defs>
          <clipPath id={clipId}>
            <path d={outlinePath} />
          </clipPath>
        </defs>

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

            /**
             * Find the instance with the largest
             * visible angular width.
             *
             * When both instances have equal width,
             * the first instance is selected.
             */
            const primaryInstance = visibleSectors
              .filter(
                (candidate) =>
                  candidate.index === sector.index,
              )
              .reduce((largest, candidate) => {
                const largestWidth =
                  largest.visibleEndAngle -
                  largest.visibleStartAngle;

                const candidateWidth =
                  candidate.visibleEndAngle -
                  candidate.visibleStartAngle;

                return candidateWidth > largestWidth
                  ? candidate
                  : largest;
              });

            const isPrimaryInstance =
              sector === primaryInstance;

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

            const sectorClassName = [
              styles.sectorLink,
              isActive ? styles.active : "",
            ].join(" ");

            /**
             * Shared visual content.
             *
             * Both the interactive sector and its
             * decorative duplicate use identical
             * SVG geometry and styling.
             */
            const sectorContent = (
              <>
                <path
                  d={path}
                  className={styles.sector}
                />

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
                          {lineIndex > 0 ? " " : ""}{line}
                        </tspan>
                      ),
                    )}
                  </text>
                </g>
              </>
            );

            /**
             * Secondary instances are purely decorative.
             *
             * They cannot receive keyboard focus
             * or trigger navigation.
             */
            if (!isPrimaryInstance) {
              return (
                <g
                  key={`${item.id}-duplicate`}
                  className={[
                    sectorClassName,
                    styles.decorativeSector,
                  ].join(" ")}
                  aria-hidden="true"
                  data-section={item.id}
                  data-sector-instance="decorative"
                >
                  {sectorContent}
                </g>
              );
            }

            /**
             * Every navigation item has exactly
             * one interactive link.
             *
             * Its React key remains stable
             * throughout wheel rotation.
             */
            return (
              <Link
                key={item.id}
                href={item.href}
                onKeyDown={(event) => {
                  if (event.altKey || event.ctrlKey || event.metaKey) return;
                  const forward = ["ArrowRight", "ArrowDown"].includes(event.key);
                  if (!forward && !["ArrowLeft", "ArrowUp"].includes(event.key)) return;

                  event.preventDefault();
                  const count = navigationItems.length;
                  const next = (sector.index + (forward ? 1 : -1) + count) % count;
                  event.currentTarget.closest('svg')?.querySelector<SVGAElement>(
                    `a[data-section="${navigationItems[next].id}"]`,
                  )?.focus();
                }}
                aria-label={item.label}
                aria-current={
                  isActive ? "page" : undefined
                }
                className={sectorClassName}
                data-section={item.id}
                data-sector-instance="interactive"
              >
                {sectorContent}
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