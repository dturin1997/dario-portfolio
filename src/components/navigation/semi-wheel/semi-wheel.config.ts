import { navigationItems } from "@/config/navigation";

export type WheelOrientation = "desktop" | "mobile";

export const WHEEL_CONFIG = {
  outerRadius: 250,
  innerRadius: 85,
  hubRadius: 65,

  visibleAngle: 180,
  sectionAngle: 180 / navigationItems.length,
  sectionGap: 1.5,

  labelRadius: 170,

  iconSize: 28,
  labelFontSize: 16,
  hubIconSize: 28,
} as const;

export const WHEEL_LAYOUTS = {
  desktop: {
    center: {
      x: 0,
      y: 260,
    },

    startAngle: -90,
    viewBox: "0 0 260 520",

    hubIconPosition: {
      x: 28,
      y: 260,
    },
  },

  mobile: {
    center: {
      x: 260,
      y: 260,
    },

    startAngle: -180,
    viewBox: "0 0 520 260",

    hubIconPosition: {
      x: 260,
      y: 232,
    },
  },
} as const;