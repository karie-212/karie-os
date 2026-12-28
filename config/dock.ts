import {
  AppStoreImageIcon,
  CalendarImageIcon,
  ClaudeImageIcon,
  ContactIcon,
  DockerImageIcon,
  FinderImageIcon,
  ForkImageIcon,
  GitHubImageIcon,
  InstagramImageIcon,
  NotesImageIcon,
  OrcaImageIcon,
  PhotosImageIcon,
  SafariImageIcon,
  SettingsImageIcon,
  SoundCloudImageIcon,
  SpotifyImageIcon,
  TelegramImageIcon,
  TerminalImageIcon,
  TikTokImageIcon,
  TrashImageIcon,
  VSCodeImageIcon,
  ZedImageIcon,
} from "@/components/icons/AppIcons";
import { GITHUB_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/config/content";
import type { DockItemConfig } from "@/types/app";

export const DESKTOP_DOCK_ITEMS: DockItemConfig[] = [
  {
    id: "finder",
    label: "Finder",
    Icon: FinderImageIcon,
    action: { type: "window", windowId: "work" },
  },
  {
    id: "photos",
    label: "Photos",
    Icon: PhotosImageIcon,
    action: { type: "window", windowId: "photos" },
  },
  {
    id: "notes",
    label: "Notes",
    Icon: NotesImageIcon,
    action: { type: "window", windowId: "about" },
  },
  {
    id: "safari",
    label: "Safari",
    Icon: SafariImageIcon,
    action: { type: "window", windowId: "contact" },
  },
  {
    id: "calendar",
    label: "Calendar",
    Icon: CalendarImageIcon,
    action: { type: "window", windowId: "calendar" },
  },
  {
    id: "appstore",
    label: "App Store",
    Icon: AppStoreImageIcon,
    action: { type: "window", windowId: "appstore" },
  },
  {
    id: "vscode",
    label: "VS Code",
    Icon: VSCodeImageIcon,
    action: { type: "window", windowId: "vscode" },
  },
  {
    id: "zed",
    label: "Zed",
    Icon: ZedImageIcon,
    action: { type: "window", windowId: "zed" },
  },
  {
    id: "orca",
    label: "Orca ADE",
    Icon: OrcaImageIcon,
    action: { type: "window", windowId: "orca" },
  },
  {
    id: "terminal",
    label: "Terminal",
    Icon: TerminalImageIcon,
    action: { type: "window", windowId: "terminal" },
  },
  {
    id: "docker",
    label: "Docker",
    Icon: DockerImageIcon,
    action: { type: "window", windowId: "docker" },
  },
  {
    id: "claude",
    label: "Claude",
    Icon: ClaudeImageIcon,
    action: { type: "window", windowId: "claude" },
  },
  {
    id: "fork",
    label: "Fork",
    Icon: ForkImageIcon,
    action: { type: "window", windowId: "fork" },
  },
  {
    id: "github",
    label: "GitHub",
    Icon: GitHubImageIcon,
    action: { type: "external", href: GITHUB_URL },
  },
  {
    id: "tiktok",
    label: "TikTok",
    Icon: TikTokImageIcon,
    action: { type: "external", href: TIKTOK_URL },
  },
  {
    id: "telegram",
    label: "Telegram",
    Icon: TelegramImageIcon,
    action: {
      type: "toast",
      message: "Telegram is not active - reach me on TikTok or Email",
    },
  },
  {
    id: "instagram",
    label: "Instagram",
    Icon: InstagramImageIcon,
    action: { type: "external", href: INSTAGRAM_URL },
  },
  {
    id: "spotify",
    label: "Spotify",
    Icon: SpotifyImageIcon,
    action: {
      type: "toast",
      message: "Currently listening to lo-fi coding beats",
    },
  },
  {
    id: "soundcloud",
    label: "SoundCloud",
    Icon: SoundCloudImageIcon,
    action: { type: "window", windowId: "soundcloud" },
  },
  {
    id: "settings",
    label: "System Settings",
    Icon: SettingsImageIcon,
    dividerBefore: true,
    action: {
      type: "toast",
      message: "Already tuned for production - nothing to tweak",
    },
  },
  {
    id: "trash",
    label: "Trash",
    Icon: TrashImageIcon,
    action: {
      type: "toast",
      message: "Full of abandoned side projects and Friday hotfixes",
    },
  },
];

export const MOBILE_DOCK_ITEMS: DockItemConfig[] = [
  {
    id: "tiktok",
    label: "TikTok",
    Icon: TikTokImageIcon,
    action: { type: "external", href: TIKTOK_URL },
  },
  {
    id: "instagram",
    label: "Instagram",
    Icon: InstagramImageIcon,
    action: { type: "external", href: INSTAGRAM_URL },
  },
  {
    id: "contact",
    label: "Contact",
    Icon: ContactIcon,
    action: { type: "window", windowId: "contact" },
  },
  {
    id: "work",
    label: "Work",
    Icon: FinderImageIcon,
    action: { type: "window", windowId: "work" },
  },
];
