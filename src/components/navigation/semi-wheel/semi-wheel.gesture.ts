import type { Point } from "./semi-wheel.geometry";

import { normalizeAngle } from "./semi-wheel.rotation";

/**
 * Converts browser viewport coordinates into the
 * SVG's internal coordinate system.
 *
 * Accounts for SVG scaling, positioning,
 * viewBox transformations and CSS transformations.
 *
 * Returns null when a valid transformation
 * cannot be calculated.
 */
export function clientToSvgPoint(
  svg: SVGSVGElement,
  clientX: number,
  clientY: number,
): Point | null {
  if (
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY)
  ) {
    return null;
  }

  const matrix = svg.getScreenCTM();

  if (!matrix) {
    return null;
  }

  const point = svg.createSVGPoint();

  point.x = clientX;
  point.y = clientY;

  try {
    const transformedPoint = point.matrixTransform(
      matrix.inverse(),
    );

    if (
      !Number.isFinite(transformedPoint.x) ||
      !Number.isFinite(transformedPoint.y)
    ) {
      return null;
    }

    return {
      x: transformedPoint.x,
      y: transformedPoint.y,
    };
  } catch {
    return null;
  }
}

/**
 * Converts radians into degrees.
 */
export function radiansToDegrees(
  radians: number,
): number {
  return (radians * 180) / Math.PI;
}

/**
 * Calculates the distance between two points.
 */
export function getPointDistance(
  first: Point,
  second: Point,
): number {
  return Math.hypot(
    second.x - first.x,
    second.y - first.y,
  );
}

/**
 * Calculates the pointer angle relative to
 * the wheel center.
 *
 * Returns an angle in the interval [0, 360).
 *
 * Positive angles follow the clockwise
 * SVG coordinate system.
 *
 * Returns null for invalid coordinates or
 * when the pointer is exactly at the center.
 */
export function getPointerAngle(
  pointer: Point,
  center: Point,
): number | null {
  const deltaX = pointer.x - center.x;
  const deltaY = pointer.y - center.y;

  if (
    !Number.isFinite(deltaX) ||
    !Number.isFinite(deltaY)
  ) {
    return null;
  }

  if (deltaX === 0 && deltaY === 0) {
    return null;
  }

  const radians = Math.atan2(
    deltaY,
    deltaX,
  );

  return normalizeAngle(
    radiansToDegrees(radians),
  );
}

/**
 * Supported pointer input types.
 */
export type GesturePointerType =
  | "mouse"
  | "touch"
  | "pen";

/**
 * Gesture lifecycle phases.
 */
export type GesturePhase =
  | "idle"
  | "pending"
  | "dragging";

/**
 * Gesture configuration.
 *
 * Drag thresholds use viewport CSS pixels.
 * The minimum radius uses local SVG units.
 */
export const GESTURE_CONFIG = {
  dragThreshold: {
    mouse: 6,
    touch: 10,
    pen: 6,
  },

  minimumRotationRadius: 65,
} as const;

/**
 * Represents an active pointer interaction.
 */
export interface ActiveGestureState {
  phase: "pending" | "dragging";

  pointerId: number;

  pointerType: GesturePointerType;

  startClientPoint: Point;

  previousAngle: number | null;

  initialRotation: number;

  currentRotation: number;
}

/**
 * Represents the complete gesture lifecycle.
 */
export type GestureState =
  | { phase: "idle" }
  | ActiveGestureState;

/**
 * Creates the initial idle gesture state.
 */
export function createIdleGesture(): GestureState {
  return {
    phase: "idle",
  };
}

/**
 * Creates a pending gesture when a pointer
 * begins interacting with the wheel.
 */
export function createPendingGesture(
  pointerId: number,
  pointerType: GesturePointerType,
  startClientPoint: Point,
  initialAngle: number,
  initialRotation: number,
): ActiveGestureState {
  return {
    phase: "pending",

    pointerId,

    pointerType,

    startClientPoint: {
      ...startClientPoint,
    },

    previousAngle: initialAngle,

    initialRotation,

    currentRotation: initialRotation,
  };
}

/**
 * Returns the drag threshold for a pointer type.
 */
export function getDragThreshold(
  pointerType: GesturePointerType,
): number {
  return GESTURE_CONFIG.dragThreshold[
    pointerType
  ];
}

/**
 * Determines whether pointer movement has
 * reached the drag threshold.
 *
 * Uses viewport coordinates rather than
 * local SVG coordinates.
 */
export function hasExceededDragThreshold(
  startPoint: Point,
  currentPoint: Point,
  pointerType: GesturePointerType,
): boolean {
  const distance = getPointDistance(
    startPoint,
    currentPoint,
  );

  return (
    Number.isFinite(distance) &&
    distance >= getDragThreshold(pointerType)
  );
}

/**
 * Determines whether a pointer is sufficiently
 * far from the wheel center to calculate a
 * stable rotation angle.
 *
 * Uses local SVG coordinates.
 */
export function isValidRotationPoint(
  pointer: Point,
  center: Point,
): boolean {
  const distance = getPointDistance(
    pointer,
    center,
  );

  return (
    Number.isFinite(distance) &&
    distance >=
      GESTURE_CONFIG.minimumRotationRadius
  );
}