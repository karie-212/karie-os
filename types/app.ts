import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";

export type WindowId =
  | "about"
  | "work"
  | "process"
  | "contact"
  | "terminal"
  | "vscode"
  | "zed"
  | "orca"
  | "docker"
  | "claude"
  | "fork";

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
  mobileIcon: LucideIcon;
  mobileGradient: string;
  badge?: number;
  showInMenuBar?: boolean;
  showOnMobile?: boolean;
  Component: ComponentType;
}

export type DockAction =
  | { type: "window"; windowId: WindowId }
  | { type: "photos" }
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

export type MenuBarDropdown = "apple" | "view" | null;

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
