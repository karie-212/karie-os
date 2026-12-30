export const WINDOW_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.9,
};

export const SHEET_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 34,
  mass: 1,
};

export const TOAST_SPRING = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
};

export const STORAGE_KEYS = {
  ICON_POSITIONS: "karie:icon-positions",
  SYSTEM_PREFS: "karie:system-prefs",
  BOOTED: "karie:booted",
} as const;

export const DESKTOP_GRID = {
  rowsPerColumn: 5,
  columnWidth: 96,
  rowHeight: 92,
} as const;

export const BASE_WINDOW_Z_INDEX = 100;
export const TOAST_DURATION_MS = 2000;
export const SLEEP_DURATION_MS = 1400;
