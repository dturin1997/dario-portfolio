/**
 * Number of degrees in one complete revolution.
 */
export const FULL_ROTATION = 360;

/**
 * Number of degrees in half a revolution.
 */
export const HALF_ROTATION = 180;

/**
 * Normalizes an angle to the interval [0, 360).
 *
 * Supports positive angles, negative angles,
 * and multiple complete revolutions.
 */
export function normalizeAngle(angle: number): number {
  return (
    ((angle % FULL_ROTATION) + FULL_ROTATION) %
    FULL_ROTATION
  );
}

/**
 * Wraps an integer index within a circular collection.
 *
 * For a collection containing four items:
 *  4 becomes 0.
 * -1 becomes 3.
 */
export function wrapIndex(
  index: number,
  itemCount: number,
): number {
  if (!Number.isInteger(itemCount) || itemCount <= 0) {
    throw new RangeError(
      "Item count must be a positive integer.",
    );
  }

  if (!Number.isInteger(index)) {
    throw new RangeError(
      "Index must be an integer.",
    );
  }

  return ((index % itemCount) + itemCount) % itemCount;
}

/**
 * Returns the next index in a circular collection.
 */
export function getNextIndex(
  currentIndex: number,
  itemCount: number,
): number {
  return wrapIndex(currentIndex + 1, itemCount);
}

/**
 * Returns the previous index in a circular collection.
 */
export function getPreviousIndex(
  currentIndex: number,
  itemCount: number,
): number {
  return wrapIndex(currentIndex - 1, itemCount);
}

/**
 * Calculates the shortest signed angular displacement
 * between two angles.
 *
 * Returns an angle in the interval [-180, 180).
 *
 * Positive values represent clockwise rotation.
 * Negative values represent counterclockwise rotation.
 *
 * Exact 180-degree ties resolve counterclockwise.
 */
export function getShortestAngularDelta(
  currentAngle: number,
  targetAngle: number,
): number {
  return (
    normalizeAngle(
      targetAngle - currentAngle + HALF_ROTATION,
    ) - HALF_ROTATION
  );
}

/**
 * Resolves the closest equivalent target angle
 * relative to the current accumulated rotation.
 *
 * Preserves complete revolutions instead of resetting
 * the rotation to the interval [0, 360).
 */
export function getNearestEquivalentAngle(
  currentAngle: number,
  targetAngle: number,
): number {
  return (
    currentAngle +
    getShortestAngularDelta(currentAngle, targetAngle)
  );
}

/**
 * Calculates the angular spacing between navigation
 * sections within the visible wheel arc.
 */
export function getSectionAngle(
  visibleAngle: number,
  itemCount: number,
): number {
  if (
    !Number.isFinite(visibleAngle) ||
    visibleAngle <= 0 ||
    visibleAngle > FULL_ROTATION
  ) {
    throw new RangeError(
      "Visible angle must be greater than 0 and at most 360.",
    );
  }

  if (!Number.isInteger(itemCount) || itemCount <= 0) {
    throw new RangeError(
      "Item count must be a positive integer.",
    );
  }

  return visibleAngle / itemCount;
}

/**
 * Snaps an accumulated rotation to the nearest
 * section boundary.
 */
export function snapRotation(
  rotation: number,
  sectionAngle: number,
): number {
  if (!Number.isFinite(rotation)) {
    throw new RangeError(
      "Rotation must be a finite number.",
    );
  }

  if (
    !Number.isFinite(sectionAngle) ||
    sectionAngle <= 0
  ) {
    throw new RangeError(
      "Section angle must be a positive finite number.",
    );
  }

  const snappedRotation =
    Math.round(rotation / sectionAngle) * sectionAngle;

  return snappedRotation === 0 ? 0 : snappedRotation;
}

/**
 * Determines the active navigation index from
 * the current accumulated rotation.
 *
 * Negative rotation advances the navigation.
 * Positive rotation reverses the navigation.
 */
export function getIndexFromRotation(
  rotation: number,
  sectionAngle: number,
  itemCount: number,
): number {
  const snappedRotation = snapRotation(
    rotation,
    sectionAngle,
  );

  const sectionOffset = Math.round(
    -snappedRotation / sectionAngle,
  );

  return wrapIndex(sectionOffset, itemCount);
}

/**
 * Calculates the closest accumulated rotation
 * that corresponds to a requested navigation index.
 *
 * Uses the logical navigation cycle rather than
 * a full 360-degree physical revolution.
 */
export function getRotationForIndex(
  currentRotation: number,
  targetIndex: number,
  sectionAngle: number,
  itemCount: number,
): number {
  if (!Number.isFinite(currentRotation)) {
    throw new RangeError(
      "Rotation must be a finite number.",
    );
  }

  if (
    !Number.isFinite(sectionAngle) ||
    sectionAngle <= 0
  ) {
    throw new RangeError(
      "Section angle must be a positive finite number.",
    );
  }

  const normalizedIndex = wrapIndex(
    targetIndex,
    itemCount,
  );

  const cycleAngle = sectionAngle * itemCount;
  const halfCycle = cycleAngle / 2;

  const targetRotation =
    -normalizedIndex * sectionAngle;

  const difference =
    targetRotation - currentRotation;

  const shortestDelta =
    (
      ((difference + halfCycle) % cycleAngle) +
      cycleAngle
    ) % cycleAngle - halfCycle;

  const result = currentRotation + shortestDelta;

  return result === 0 ? 0 : result;
}

/**
 * Represents one visible instance of a navigation sector.
 *
 * A section can appear twice when it crosses the
 * boundaries of the visible wheel arc.
 */
export interface WheelSectorPosition {
  key: string;
  index: number;
  startAngle: number;
  endAngle: number;
  centerAngle: number;
  visibleStartAngle: number;
  visibleEndAngle: number;
  isFullyVisible: boolean;
}

/**
 * Calculates the visible sector positions for an
 * accumulated wheel rotation.
 *
 * Recycles navigation sections across the visible
 * boundaries to support continuous circular rotation.
 */
export function getVisibleSectorPositions(
  rotation: number,
  startAngle: number,
  visibleAngle: number,
  itemCount: number,
): WheelSectorPosition[] {
  if (!Number.isFinite(rotation)) {
    throw new RangeError(
      "Rotation must be a finite number.",
    );
  }

  if (!Number.isFinite(startAngle)) {
    throw new RangeError(
      "Start angle must be a finite number.",
    );
  }

  const sectionAngle = getSectionAngle(
    visibleAngle,
    itemCount,
  );

  const cycleAngle = sectionAngle * itemCount;

  const visibleEndAngle = startAngle + visibleAngle;

  const normalizedRotation =
    ((rotation % cycleAngle) + cycleAngle) %
    cycleAngle;

  const positions: WheelSectorPosition[] = [];

  for (let index = 0; index < itemCount; index++) {
    const baseStartAngle =
      startAngle +
      index * sectionAngle +
      normalizedRotation;

    for (let cycle = -1; cycle <= 0; cycle++) {
      const sectorStartAngle =
        baseStartAngle + cycle * cycleAngle;

      const sectorEndAngle =
        sectorStartAngle + sectionAngle;

      const intersectsVisibleArc =
        sectorEndAngle > startAngle &&
        sectorStartAngle < visibleEndAngle;

      if (!intersectsVisibleArc) {
        continue;
      }

      positions.push({
        key: `${index}-${cycle}`,

        index,

        startAngle: sectorStartAngle,

        endAngle: sectorEndAngle,

        centerAngle:
          sectorStartAngle + sectionAngle / 2,

        visibleStartAngle: Math.max(
          sectorStartAngle,
          startAngle,
        ),

        visibleEndAngle: Math.min(
          sectorEndAngle,
          visibleEndAngle,
        ),

        isFullyVisible:
          sectorStartAngle >= startAngle &&
          sectorEndAngle <= visibleEndAngle,
      });
    }
  }

  return positions.sort(
    (a, b) => a.startAngle - b.startAngle,
  );
}