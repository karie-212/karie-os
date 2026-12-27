import { FolderGlyph } from "@/components/icons/AppIcons";
import { Avatar } from "@/components/icons/Avatar";
import { PROJECTS } from "@/config/content";
import type { DesktopIconConfig } from "@/types/app";

export const DESKTOP_ICONS: DesktopIconConfig[] = [
  {
    id: "about",
    label: "About",
    group: "Portfolio",
    icon: Avatar,
    action: { type: "window", windowId: "about" },
  },
  {
    id: "work",
    label: "Work",
    group: "Portfolio",
    icon: FolderGlyph,
    badge: PROJECTS.length || undefined,
    action: { type: "window", windowId: "work" },
  },
  {
    id: "process",
    label: "Process & Pricing",
    group: "Portfolio",
    icon: FolderGlyph,
    badge: 5,
    action: { type: "window", windowId: "process" },
  },
  {
    id: "contact",
    label: "Contact",
    group: "Portfolio",
    icon: FolderGlyph,
    action: { type: "window", windowId: "contact" },
  },
  {
    id: "skills",
    label: "Skills",
    group: "Portfolio",
    icon: FolderGlyph,
    action: { type: "toast", message: "Technical skills list coming soon" },
  },
  {
    id: "api-specs",
    label: "api-specs",
    group: "Workspace",
    icon: FolderGlyph,
    action: { type: "window", windowId: "vscode" },
  },
  {
    id: "docker-compose",
    label: "docker-compose",
    group: "Workspace",
    icon: FolderGlyph,
    action: { type: "window", windowId: "docker" },
  },
  {
    id: "ai-agents",
    label: "ai-agents",
    group: "Workspace",
    icon: FolderGlyph,
    badge: 3,
    action: { type: "window", windowId: "orca" },
  },
  {
    id: "dotfiles",
    label: "dotfiles",
    group: "Workspace",
    icon: FolderGlyph,
    action: { type: "window", windowId: "zed" },
  },
  {
    id: "karie",
    label: "Karie",
    group: "Misc",
    icon: FolderGlyph,
    action: { type: "toast", message: "Just me, being me" },
  },
  {
    id: "projects",
    label: "Projects",
    group: "Misc",
    icon: FolderGlyph,
    action: {
      type: "toast",
      message: "Projects are being curated in the Work folder",
    },
  },
  {
    id: "db-backups",
    label: "db-backups",
    group: "Misc",
    icon: FolderGlyph,
    action: { type: "toast", message: "Never run DROP TABLE on Friday" },
  },
  {
    id: "2am-ideas",
    label: "2am-ideas",
    group: "Misc",
    icon: FolderGlyph,
    action: { type: "toast", message: "14 unfinished side projects and counting" },
  },
  {
    id: "pics",
    label: "pics",
    group: "Misc",
    icon: FolderGlyph,
    action: { type: "toast", message: "No pics in here yet" },
  },
];
