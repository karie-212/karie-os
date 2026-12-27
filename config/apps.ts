import {
  Banknote,
  Bot,
  Briefcase,
  Code2,
  Container,
  GitFork,
  Radar,
  Sparkles,
  SquareCode,
  Terminal,
  UserRound,
} from "lucide-react";
import { AboutApp } from "@/components/apps/AboutApp";
import { ClaudeApp } from "@/components/apps/ClaudeApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { DockerApp } from "@/components/apps/DockerApp";
import { ForkApp } from "@/components/apps/ForkApp";
import { OrcaApp } from "@/components/apps/OrcaApp";
import { ProcessApp } from "@/components/apps/ProcessApp";
import { TerminalApp } from "@/components/apps/TerminalApp";
import { VsCodeApp } from "@/components/apps/VsCodeApp";
import { WorkApp } from "@/components/apps/WorkApp";
import { ZedApp } from "@/components/apps/ZedApp";
import { PROJECTS } from "@/config/content";
import type { AppDefinition, WindowId } from "@/types/app";

export const APPS: Record<WindowId, AppDefinition> = {
  about: {
    id: "about",
    title: "ABOUT ME",
    shortLabel: "About",
    chrome: "default",
    geometry: { width: 540, height: 600, offsetX: -210, offsetY: -15 },
    mobileIcon: UserRound,
    mobileGradient: "from-slate-400 to-slate-600",
    showOnMobile: true,
    Component: AboutApp,
  },
  work: {
    id: "work",
    title: "WORK - FINDER",
    shortLabel: "Work",
    chrome: "default",
    geometry: { width: 880, height: 580, offsetX: 0, offsetY: 0 },
    mobileIcon: Briefcase,
    mobileGradient: "from-blue-400 to-indigo-600",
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
    mobileIcon: Banknote,
    mobileGradient: "from-emerald-400 to-teal-600",
    badge: 5,
    showInMenuBar: true,
    showOnMobile: true,
    Component: ProcessApp,
  },
  contact: {
    id: "contact",
    title: "CONTACT - AIRDROP",
    shortLabel: "Contact",
    chrome: "default",
    geometry: { width: 820, height: 520, offsetX: -40, offsetY: 50 },
    mobileIcon: Radar,
    mobileGradient: "from-fuchsia-400 to-purple-600",
    showInMenuBar: true,
    showOnMobile: true,
    Component: ContactApp,
  },
  terminal: {
    id: "terminal",
    title: "TERMINAL - ZSH",
    shortLabel: "Terminal",
    chrome: "dark",
    geometry: { width: 680, height: 440, offsetX: -80, offsetY: -20 },
    mobileIcon: Terminal,
    mobileGradient: "from-neutral-700 to-neutral-950",
    showOnMobile: true,
    Component: TerminalApp,
  },
  vscode: {
    id: "vscode",
    title: "VISUAL STUDIO CODE",
    shortLabel: "VS Code",
    chrome: "dark",
    geometry: { width: 920, height: 580, offsetX: 30, offsetY: -10 },
    mobileIcon: Code2,
    mobileGradient: "from-sky-500 to-blue-700",
    showOnMobile: true,
    Component: VsCodeApp,
  },
  zed: {
    id: "zed",
    title: "ZED",
    shortLabel: "Zed",
    chrome: "dark",
    geometry: { width: 880, height: 560, offsetX: -20, offsetY: 20 },
    mobileIcon: SquareCode,
    mobileGradient: "from-zinc-700 to-zinc-950",
    showOnMobile: true,
    Component: ZedApp,
  },
  orca: {
    id: "orca",
    title: "ORCA ADE",
    shortLabel: "Orca ADE",
    chrome: "dark",
    geometry: { width: 940, height: 600, offsetX: 50, offsetY: 15 },
    mobileIcon: Bot,
    mobileGradient: "from-slate-800 to-black",
    showOnMobile: true,
    Component: OrcaApp,
  },
  docker: {
    id: "docker",
    title: "DOCKER DESKTOP",
    shortLabel: "Docker",
    chrome: "dark",
    geometry: { width: 860, height: 520, offsetX: -30, offsetY: 10 },
    mobileIcon: Container,
    mobileGradient: "from-sky-500 to-blue-700",
    showOnMobile: true,
    Component: DockerApp,
  },
  claude: {
    id: "claude",
    title: "CLAUDE",
    shortLabel: "Claude",
    chrome: "dark",
    geometry: { width: 840, height: 540, offsetX: 40, offsetY: -15 },
    mobileIcon: Sparkles,
    mobileGradient: "from-orange-400 to-amber-700",
    showOnMobile: true,
    Component: ClaudeApp,
  },
  fork: {
    id: "fork",
    title: "FORK - GIT CLIENT",
    shortLabel: "Fork",
    chrome: "dark",
    geometry: { width: 880, height: 540, offsetX: -10, offsetY: 25 },
    mobileIcon: GitFork,
    mobileGradient: "from-slate-600 to-slate-900",
    showOnMobile: true,
    Component: ForkApp,
  },
};

export const APP_LIST: AppDefinition[] = Object.values(APPS);

export const MENUBAR_APPS: AppDefinition[] = APP_LIST.filter(
  (app) => app.showInMenuBar
);

export const MOBILE_HOME_APPS: AppDefinition[] = APP_LIST.filter(
  (app) => app.showOnMobile
);
