import type { ComponentType } from "react";

export type WindowId =
  | "about"
  | "work"
  | "process"
  | "contact"
  | "appstore"
  | "terminal"
  | "vscode"
  | "zed"
  | "orca"
  | "docker"
  | "claude"
  | "fork"
  | "soundcloud"
  | "calendar"
  | "photos";

export type WindowChrome = "default" | "dark";

export interface WindowGeometry {
  width: number;
  height: number;
  offsetX: number;
  offsetY: number;
}

export interface AppDefinition {
  id: WindowId;
  title: string;
  shortLabel: string;
  chrome: WindowChrome;
  geometry: WindowGeometry;
  Icon: ComponentType;
  badge?: number;
  showInMenuBar?: boolean;
  showOnMobile?: boolean;
  Component: ComponentType;
}

export type DockAction =
  | { type: "window"; windowId: WindowId }
  | { type: "external"; href: string }
  | { type: "toast"; message: string };

export interface DockItemConfig {
  id: string;
  label: string;
  Icon: ComponentType;
  action: DockAction;
  dividerBefore?: boolean;
}

export type DesktopIconAction =
  | { type: "window"; windowId: WindowId }
  | { type: "toast"; message: string };

export type DesktopIconGroup = "Portfolio" | "Workspace" | "Misc";

export type DesktopSortMode = "default" | "name";

export type MenuBarDropdown =
  | "apple"
  | "view"
  | "control-center"
  | "notifications"
  | null;

export type WallpaperId = "default" | "sequoia" | "sonoma" | "midnight";

export type ThemeMode = "light" | "dark";

export interface DesktopIconConfig {
  id: string;
  label: string;
  group: DesktopIconGroup;
  icon: ComponentType;
  badge?: number;
  action: DesktopIconAction;
}

export interface Position {
  x: number;
  y: number;
}
