import {
  describe,
  expect,
  it,
} from "vitest";

import {
  radiansToDegrees,
  getPointDistance,
  getPointerAngle,
  GESTURE_CONFIG,
  createIdleGesture,
  createPendingGesture,
  getDragThreshold,
  hasExceededDragThreshold,
  isValidRotationPoint,
  type GesturePointerType,
} from "./semi-wheel.gesture";

describe("radiansToDegrees", () => {
  it.each([
    [0, 0],
    [Math.PI / 4, 45],
    [Math.PI / 2, 90],
    [Math.PI, 180],
    [2 * Math.PI, 360],
    [-Math.PI / 2, -90],
  ])(
    "converts %s radians to %s degrees",
    (radians, expected) => {
      expect(
        radiansToDegrees(radians),
      ).toBeCloseTo(expected);
    },
  );
});

describe("getPointDistance", () => {
  it("calculates horizontal distance", () => {
    expect(
      getPointDistance(
        { x: 0, y: 0 },
        { x: 10, y: 0 },
      ),
    ).toBe(10);
  });

  it("calculates vertical distance", () => {
    expect(
      getPointDistance(
        { x: 0, y: 0 },
        { x: 0, y: 10 },
      ),
    ).toBe(10);
  });

  it("calculates diagonal distance", () => {
    expect(
      getPointDistance(
        { x: 0, y: 0 },
        { x: 3, y: 4 },
      ),
    ).toBe(5);
  });

  it("returns zero for identical points", () => {
    expect(
      getPointDistance(
        { x: 100, y: 200 },
        { x: 100, y: 200 },
      ),
    ).toBe(0);
  });
});

describe("getPointerAngle", () => {
  const center = {
    x: 260,
    y: 260,
  };

  it.each([
    [360, 260, 0],
    [360, 360, 45],
    [260, 360, 90],
    [160, 360, 135],
    [160, 260, 180],
    [160, 160, 225],
    [260, 160, 270],
    [360, 160, 315],
  ])(
    "resolves point (%s, %s) to %s degrees",
    (x, y, expected) => {
      expect(
        getPointerAngle(
          { x, y },
          center,
        ),
      ).toBeCloseTo(expected);
    },
  );

  it("returns null at the wheel center", () => {
    expect(
      getPointerAngle(center, center),
    ).toBeNull();
  });

  it("rejects non-finite coordinates", () => {
    expect(
      getPointerAngle(
        { x: Infinity, y: 260 },
        center,
      ),
    ).toBeNull();
  });

  it("rejects NaN coordinates", () => {
    expect(
      getPointerAngle(
        { x: NaN, y: 260 },
        center,
      ),
    ).toBeNull();
  });

  it("supports the desktop wheel center", () => {
    expect(
      getPointerAngle(
        { x: 100, y: 260 },
        { x: 0, y: 260 },
      ),
    ).toBeCloseTo(0);
  });

  it("is independent of pointer distance", () => {
    const firstAngle = getPointerAngle(
      { x: 270, y: 270 },
      center,
    );

    const secondAngle = getPointerAngle(
      { x: 460, y: 460 },
      center,
    );

    expect(firstAngle).toBeCloseTo(45);
    expect(secondAngle).toBeCloseTo(45);
  });
});

describe("createIdleGesture", () => {
  it("creates an idle gesture", () => {
    expect(
      createIdleGesture(),
    ).toEqual({
      phase: "idle",
    });
  });
});

describe("createPendingGesture", () => {
  it("initializes a pending mouse gesture", () => {
    const gesture = createPendingGesture(
      1,
      "mouse",
      { x: 100, y: 200 },
      45,
      -90,
    );

    expect(gesture).toEqual({
      phase: "pending",

      pointerId: 1,

      pointerType: "mouse",

      startClientPoint: {
        x: 100,
        y: 200,
      },

      previousAngle: 45,

      initialRotation: -90,

      currentRotation: -90,
    });
  });

  it("supports touch gestures", () => {
    const gesture = createPendingGesture(
      5,
      "touch",
      { x: 200, y: 400 },
      270,
      -45,
    );

    expect(gesture.pointerId).toBe(5);

    expect(gesture.pointerType).toBe(
      "touch",
    );

    expect(gesture.phase).toBe(
      "pending",
    );
  });

  it("preserves the initial rotation", () => {
    const gesture = createPendingGesture(
      1,
      "mouse",
      { x: 0, y: 0 },
      0,
      -720,
    );

    expect(
      gesture.initialRotation,
    ).toBe(-720);

    expect(
      gesture.currentRotation,
    ).toBe(-720);
  });

  it("copies the starting coordinates", () => {
    const point = {
      x: 100,
      y: 200,
    };

    const gesture = createPendingGesture(
      1,
      "mouse",
      point,
      45,
      0,
    );

    point.x = 500;

    expect(
      gesture.startClientPoint.x,
    ).toBe(100);
  });
});

describe("getDragThreshold", () => {
  it("returns the mouse threshold", () => {
    expect(
      getDragThreshold("mouse"),
    ).toBe(6);
  });

  it("returns the touch threshold", () => {
    expect(
      getDragThreshold("touch"),
    ).toBe(10);
  });

  it("returns the pen threshold", () => {
    expect(
      getDragThreshold("pen"),
    ).toBe(6);
  });
});

describe("hasExceededDragThreshold", () => {
  const start = {
    x: 100,
    y: 100,
  };

  const cases: [
    GesturePointerType,
    number,
    boolean,
  ][] = [
    ["mouse", 0, false],
    ["mouse", 5, false],
    ["mouse", 6, true],
    ["mouse", 7, true],

    ["touch", 5, false],
    ["touch", 9, false],
    ["touch", 10, true],
    ["touch", 15, true],

    ["pen", 5, false],
    ["pen", 6, true],
  ];

  it.each(cases)(
    "evaluates %s movement of %s pixels",
    (pointerType, distance, expected) => {
      expect(
        hasExceededDragThreshold(
          start,
          {
            x: start.x + distance,
            y: start.y,
          },
          pointerType,
        ),
      ).toBe(expected);
    },
  );

  it("supports diagonal movement", () => {
    expect(
      hasExceededDragThreshold(
        { x: 0, y: 0 },
        { x: 6, y: 8 },
        "touch",
      ),
    ).toBe(true);
  });

  it("supports negative movement", () => {
    expect(
      hasExceededDragThreshold(
        { x: 100, y: 100 },
        { x: 90, y: 100 },
        "touch",
      ),
    ).toBe(true);
  });

  it("rejects invalid coordinates", () => {
    expect(
      hasExceededDragThreshold(
        start,
        { x: Infinity, y: 100 },
        "mouse",
      ),
    ).toBe(false);
  });
});

describe("isValidRotationPoint", () => {
  const center = {
    x: 260,
    y: 260,
  };

  const minimumRadius =
    GESTURE_CONFIG.minimumRotationRadius;

  it("rejects the wheel center", () => {
    expect(
      isValidRotationPoint(
        center,
        center,
      ),
    ).toBe(false);
  });

  it("rejects points inside the minimum radius", () => {
    expect(
      isValidRotationPoint(
        {
          x: center.x + minimumRadius - 1,
          y: center.y,
        },
        center,
      ),
    ).toBe(false);
  });

  it("accepts points on the minimum radius", () => {
    expect(
      isValidRotationPoint(
        {
          x: center.x + minimumRadius,
          y: center.y,
        },
        center,
      ),
    ).toBe(true);
  });

  it("accepts points inside the interactive ring", () => {
    expect(
      isValidRotationPoint(
        { x: 430, y: 260 },
        center,
      ),
    ).toBe(true);
  });

  it("accepts points outside the outer radius", () => {
    expect(
      isValidRotationPoint(
        { x: 600, y: 260 },
        center,
      ),
    ).toBe(true);
  });

  it("rejects invalid coordinates", () => {
    expect(
      isValidRotationPoint(
        { x: NaN, y: 260 },
        center,
      ),
    ).toBe(false);
  });
});