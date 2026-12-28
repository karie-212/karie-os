import { AboutApp } from "@/components/apps/AboutApp";
import { AppStoreApp } from "@/components/apps/AppStoreApp";
import { CalendarApp } from "@/components/apps/CalendarApp";
import { ClaudeApp } from "@/components/apps/ClaudeApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { DockerApp } from "@/components/apps/DockerApp";
import { ForkApp } from "@/components/apps/ForkApp";
import { OrcaApp } from "@/components/apps/OrcaApp";
import { PhotosApp } from "@/components/apps/PhotosApp";
import { ProcessApp } from "@/components/apps/ProcessApp";
import { SoundCloudApp } from "@/components/apps/SoundCloudApp";
import { TerminalApp } from "@/components/apps/TerminalApp";
import { VsCodeApp } from "@/components/apps/VsCodeApp";
import { WorkApp } from "@/components/apps/WorkApp";
import { ZedApp } from "@/components/apps/ZedApp";
import {
  AppStoreImageIcon,
  CalendarImageIcon,
  ClaudeImageIcon,
  ContactIcon,
  DockerImageIcon,
  FinderImageIcon,
  ForkImageIcon,
  OrcaImageIcon,
  PhotosImageIcon,
  ProcessIcon,
  SoundCloudImageIcon,
  TerminalImageIcon,
  VSCodeImageIcon,
  ZedImageIcon,
} from "@/components/icons/AppIcons";
import { Avatar } from "@/components/icons/Avatar";
import { PROJECTS } from "@/config/content";
import type { AppDefinition, WindowId } from "@/types/app";

export const APPS: Record<WindowId, AppDefinition> = {
  about: {
    id: "about",
    title: "ABOUT ME",
    shortLabel: "About",
    chrome: "default",
    geometry: { width: 500, height: 430, offsetX: -210, offsetY: -15 },
    Icon: Avatar,
    showOnMobile: true,
    Component: AboutApp,
  },
  work: {
    id: "work",
    title: "WORK - FINDER",
    shortLabel: "Work",
    chrome: "default",
    geometry: { width: 880, height: 580, offsetX: 0, offsetY: 0 },
    Icon: FinderImageIcon,
    badge: PROJECTS.length || undefined,
    showInMenuBar: true,
    showOnMobile: true,
    Component: WorkApp,
  },
  process: {
    id: "process",
    title: "PROCESS & PRICING",
    shortLabel: "Process & Pricing",
    chrome: "default",
    geometry: { width: 820, height: 600, offsetX: 60, offsetY: 20 },
    Icon: ProcessIcon,
    badge: 5,
    showInMenuBar: true,
    showOnMobile: true,
    Component: ProcessApp,
  },
  calendar: {
    id: "calendar",
    title: "CALENDAR",
    shortLabel: "Calendar",
    chrome: "default",
    geometry: { width: 880, height: 600, offsetX: 25, offsetY: 10 },
    Icon: CalendarImageIcon,
    showOnMobile: true,
    Component: CalendarApp,
  },
  photos: {
    id: "photos",
    title: "PHOTOS",
    shortLabel: "Photos",
    chrome: "default",
    geometry: { width: 860, height: 560, offsetX: -30, offsetY: -10 },
    Icon: PhotosImageIcon,
    showOnMobile: true,
    Component: PhotosApp,
  },
  contact: {
    id: "contact",
    title: "CONTACT",
    shortLabel: "Contact",
    chrome: "default",
    geometry: { width: 540, height: 620, offsetX: -40, offsetY: 15 },
    Icon: ContactIcon,
    showInMenuBar: true,
    showOnMobile: true,
    Component: ContactApp,
  },
  appstore: {
    id: "appstore",
    title: "APP STORE",
    shortLabel: "App Store",
    chrome: "default",
    geometry: { width: 900, height: 590, offsetX: 10, offsetY: -10 },
    Icon: AppStoreImageIcon,
    showOnMobile: true,
    Component: AppStoreApp,
  },
  terminal: {
    id: "terminal",
    title: "TERMINAL - ZSH",
    shortLabel: "Terminal",
    chrome: "dark",
    geometry: { width: 680, height: 440, offsetX: -80, offsetY: -20 },
    Icon: TerminalImageIcon,
    showOnMobile: true,
    Component: TerminalApp,
  },
  vscode: {
    id: "vscode",
    title: "VISUAL STUDIO CODE",
    shortLabel: "VS Code",
    chrome: "dark",
    geometry: { width: 920, height: 580, offsetX: 30, offsetY: -10 },
    Icon: VSCodeImageIcon,
    showOnMobile: true,
    Component: VsCodeApp,
  },
  zed: {
    id: "zed",
    title: "ZED",
    shortLabel: "Zed",
    chrome: "dark",
    geometry: { width: 880, height: 560, offsetX: -20, offsetY: 20 },
    Icon: ZedImageIcon,
    showOnMobile: true,
    Component: ZedApp,
  },
  orca: {
    id: "orca",
    title: "ORCA ADE",
    shortLabel: "Orca ADE",
    chrome: "dark",
    geometry: { width: 940, height: 600, offsetX: 50, offsetY: 15 },
    Icon: OrcaImageIcon,
    showOnMobile: true,
    Component: OrcaApp,
  },
  docker: {
    id: "docker",
    title: "DOCKER DESKTOP",
    shortLabel: "Docker",
    chrome: "dark",
    geometry: { width: 860, height: 520, offsetX: -30, offsetY: 10 },
    Icon: DockerImageIcon,
    showOnMobile: true,
    Component: DockerApp,
  },
  claude: {
    id: "claude",
    title: "CLAUDE",
    shortLabel: "Claude",
    chrome: "dark",
    geometry: { width: 840, height: 540, offsetX: 40, offsetY: -15 },
    Icon: ClaudeImageIcon,
    showOnMobile: true,
    Component: ClaudeApp,
  },
  fork: {
    id: "fork",
    title: "FORK - GIT CLIENT",
    shortLabel: "Fork",
    chrome: "dark",
    geometry: { width: 880, height: 540, offsetX: -10, offsetY: 25 },
    Icon: ForkImageIcon,
    showOnMobile: true,
    Component: ForkApp,
  },
  soundcloud: {
    id: "soundcloud",
    title: "SOUNDCLOUD",
    shortLabel: "SoundCloud",
    chrome: "dark",
    geometry: { width: 620, height: 540, offsetX: 35, offsetY: 15 },
    Icon: SoundCloudImageIcon,
    showOnMobile: true,
    Component: SoundCloudApp,
  },
};

export const APP_LIST: AppDefinition[] = Object.values(APPS);

export const MENUBAR_APPS: AppDefinition[] = APP_LIST.filter(
  (app) => app.showInMenuBar
);

export const MOBILE_HOME_APPS: AppDefinition[] = APP_LIST.filter(
  (app) => app.showOnMobile
);
