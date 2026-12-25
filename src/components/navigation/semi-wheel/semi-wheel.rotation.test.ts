import { describe, expect, it } from "vitest";

import {
  normalizeAngle,
  wrapIndex,
  getNextIndex,
  getPreviousIndex,
  getShortestAngularDelta,
  getNearestEquivalentAngle,
  getSectionAngle,
  snapRotation,
  getIndexFromRotation,
  getRotationForIndex,
  getVisibleSectorPositions,
} from "./semi-wheel.rotation";

const ITEM_COUNT = 4;
const VISIBLE_ANGLE = 180;
const SECTION_ANGLE = 45;
const DESKTOP_START = -90;
const MOBILE_START = -180;

describe("normalizeAngle", () => {
  it.each([
    [0, 0],
    [90, 90],
    [180, 180],
    [360, 0],
    [450, 90],
    [720, 0],
    [-45, 315],
    [-90, 270],
    [-360, 0],
    [-450, 270],
  ])("normalizes %s degrees to %s", (input, expected) => {
    expect(normalizeAngle(input)).toBe(expected);
  });
});

describe("wrapIndex", () => {
  it.each([
    [-8, 0],
    [-4, 0],
    [-3, 1],
    [-2, 2],
    [-1, 3],
    [0, 0],
    [1, 1],
    [2, 2],
    [3, 3],
    [4, 0],
    [5, 1],
    [7, 3],
    [8, 0],
  ])("wraps index %s to %s", (input, expected) => {
    expect(wrapIndex(input, ITEM_COUNT)).toBe(expected);
  });

  it("rejects an empty collection", () => {
    expect(() => wrapIndex(0, 0)).toThrow(RangeError);
  });

  it("rejects a negative collection size", () => {
    expect(() => wrapIndex(0, -4)).toThrow(RangeError);
  });

  it("rejects fractional indexes", () => {
    expect(() => wrapIndex(1.5, ITEM_COUNT)).toThrow(
      RangeError,
    );
  });
});

describe("circular navigation", () => {
  it("wraps forward from the last section", () => {
    expect(getNextIndex(3, ITEM_COUNT)).toBe(0);
  });

  it("wraps backward from the first section", () => {
    expect(getPreviousIndex(0, ITEM_COUNT)).toBe(3);
  });

  it("supports repeated forward navigation", () => {
    let index = 0;

    const sequence = [index];

    for (let step = 0; step < 8; step++) {
      index = getNextIndex(index, ITEM_COUNT);
      sequence.push(index);
    }

    expect(sequence).toEqual([
      0, 1, 2, 3, 0, 1, 2, 3, 0,
    ]);
  });

  it("supports repeated backward navigation", () => {
    let index = 0;

    const sequence = [index];

    for (let step = 0; step < 8; step++) {
      index = getPreviousIndex(index, ITEM_COUNT);
      sequence.push(index);
    }

    expect(sequence).toEqual([
      0, 3, 2, 1, 0, 3, 2, 1, 0,
    ]);
  });
});

describe("getShortestAngularDelta", () => {
  it.each([
    [0, 90, 90],
    [90, 0, -90],
    [350, 10, 20],
    [10, 350, -20],
    [710, 10, 20],
    [-710, 350, -20],
    [0, 180, -180],
    [180, 0, -180],
    [45, 45, 0],
    [720, 0, 0],
    [359, 1, 2],
    [1, 359, -2],
  ])(
    "calculates displacement from %s to %s",
    (current, target, expected) => {
      expect(
        getShortestAngularDelta(current, target),
      ).toBe(expected);
    },
  );
});

describe("getNearestEquivalentAngle", () => {
  it.each([
    [350, 10, 370],
    [10, 350, -10],
    [710, 10, 730],
    [-710, 350, -730],
    [720, 0, 720],
  ])(
    "preserves accumulated rotation from %s to %s",
    (current, target, expected) => {
      expect(
        getNearestEquivalentAngle(current, target),
      ).toBe(expected);
    },
  );
});

describe("getSectionAngle", () => {
  it("divides the visible arc into four sections", () => {
    expect(
      getSectionAngle(VISIBLE_ANGLE, ITEM_COUNT),
    ).toBe(SECTION_ANGLE);
  });

  it("rejects an invalid visible angle", () => {
    expect(() => getSectionAngle(0, 4)).toThrow(
      RangeError,
    );
  });

  it("rejects an invalid item count", () => {
    expect(() => getSectionAngle(180, 0)).toThrow(
      RangeError,
    );
  });
});

describe("snapRotation", () => {
  it.each([
    [12, 0],
    [28, 45],
    [50, 45],
    [78, 90],
    [130, 135],
    [-12, 0],
    [-28, -45],
    [-78, -90],
    [370, 360],
    [720, 720],
    [-720, -720],
  ])("snaps %s degrees to %s", (rotation, expected) => {
    expect(
      snapRotation(rotation, SECTION_ANGLE),
    ).toBe(expected);
  });

  it("rejects non-finite rotation", () => {
    expect(() =>
      snapRotation(Infinity, SECTION_ANGLE),
    ).toThrow(RangeError);
  });

  it("rejects invalid section spacing", () => {
    expect(() => snapRotation(45, 0)).toThrow(
      RangeError,
    );
  });
});

describe("getIndexFromRotation", () => {
  it.each([
    [0, 0],
    [-45, 1],
    [-90, 2],
    [-135, 3],
    [-180, 0],
    [-225, 1],
    [45, 3],
    [90, 2],
    [135, 1],
    [180, 0],
    [360, 0],
    [-360, 0],
  ])(
    "resolves rotation %s to index %s",
    (rotation, expected) => {
      expect(
        getIndexFromRotation(
          rotation,
          SECTION_ANGLE,
          ITEM_COUNT,
        ),
      ).toBe(expected);
    },
  );
});

describe("getRotationForIndex", () => {
  it.each([
    [0, 1, -45],
    [0, 3, 45],
    [-135, 0, -180],
    [-180, 1, -225],
    [0, 2, -90],
    [-45, 3, -135],
    [180, 0, 180],
  ])(
    "rotates from %s to index %s",
    (current, target, expected) => {
      expect(
        getRotationForIndex(
          current,
          target,
          SECTION_ANGLE,
          ITEM_COUNT,
        ),
      ).toBe(expected);
    },
  );

  it("resolves every target index correctly", () => {
    for (let current = -720; current <= 720; current += 15) {
      for (let target = 0; target < ITEM_COUNT; target++) {
        const rotation = getRotationForIndex(
          current,
          target,
          SECTION_ANGLE,
          ITEM_COUNT,
        );

        expect(
          getIndexFromRotation(
            rotation,
            SECTION_ANGLE,
            ITEM_COUNT,
          ),
        ).toBe(target);

        expect(
          Math.abs(rotation - current),
        ).toBeLessThanOrEqual(VISIBLE_ANGLE / 2);
      }
    }
  });
});

describe("getVisibleSectorPositions", () => {
  function getDesktopPositions(rotation: number) {
    return getVisibleSectorPositions(
      rotation,
      DESKTOP_START,
      VISIBLE_ANGLE,
      ITEM_COUNT,
    );
  }

  it("renders four initial sectors", () => {
    const sectors = getDesktopPositions(0);

    expect(sectors).toHaveLength(4);

    expect(sectors.map((sector) => sector.index)).toEqual([
      0, 1, 2, 3,
    ]);

    expect(
      sectors.every((sector) => sector.isFullyVisible),
    ).toBe(true);
  });

  it("recycles sectors during forward rotation", () => {
    expect(
      getDesktopPositions(-45).map((sector) => sector.index),
    ).toEqual([1, 2, 3, 0]);
  });

  it("recycles sectors during backward rotation", () => {
    expect(
      getDesktopPositions(45).map((sector) => sector.index),
    ).toEqual([3, 0, 1, 2]);
  });

  it("renders partial sectors at both boundaries", () => {
    const sectors = getDesktopPositions(-22.5);

    expect(sectors).toHaveLength(5);

    expect(sectors.map((sector) => sector.index)).toEqual([
      0, 1, 2, 3, 0,
    ]);

    expect(sectors[0].isFullyVisible).toBe(false);
    expect(sectors[4].isFullyVisible).toBe(false);

    expect(sectors[0].visibleStartAngle).toBe(-90);
    expect(sectors[4].visibleEndAngle).toBe(90);
  });

  it.each([
    -720,
    -360,
    -180,
    0,
    180,
    360,
    720,
  ])("preserves circular order at rotation %s", (rotation) => {
    expect(
      getDesktopPositions(rotation).map(
        (sector) => sector.index,
      ),
    ).toEqual([0, 1, 2, 3]);
  });

  it("supports mobile orientation", () => {
    const sectors = getVisibleSectorPositions(
      -45,
      MOBILE_START,
      VISIBLE_ANGLE,
      ITEM_COUNT,
    );

    expect(sectors.map((sector) => sector.index)).toEqual([
      1, 2, 3, 0,
    ]);

    expect(
      sectors.map((sector) => sector.centerAngle),
    ).toEqual([-157.5, -112.5, -67.5, -22.5]);
  });

  it("covers the entire visible arc during rotation", () => {
    for (let rotation = -360; rotation <= 360; rotation += 5) {
      const sectors = getDesktopPositions(rotation);

      const totalVisibleAngle = sectors.reduce(
        (total, sector) =>
          total +
          sector.visibleEndAngle -
          sector.visibleStartAngle,
        0,
      );

      expect(totalVisibleAngle).toBeCloseTo(VISIBLE_ANGLE);

      expect(sectors.length).toBeGreaterThanOrEqual(4);
      expect(sectors.length).toBeLessThanOrEqual(5);
    }
  });
});