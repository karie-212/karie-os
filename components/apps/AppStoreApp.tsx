"use client";

import {
  CheckCircle2,
  Code2,
  Compass,
  Server,
} from "lucide-react";
import { useMemo, useState, type ComponentType } from "react";
import {
  ClaudeImageIcon,
  DockerImageIcon,
  ForkImageIcon,
  OrcaImageIcon,
  TerminalImageIcon,
  VSCodeImageIcon,
  ZedImageIcon,
} from "@/components/icons/AppIcons";
import { cn } from "@/lib/cn";
import { useWindowManager } from "@/providers/window-manager";
import type { WindowId } from "@/types/app";

type StoreSection = "discover" | "editors" | "devops" | "installed";

interface StoreAppItem {
  id: WindowId;
  name: string;
  subtitle: string;
  category: "editors" | "devops";
  Icon: ComponentType;
}

const SECTIONS: Array<{
  id: StoreSection;
  label: string;
  icon: typeof Compass;
}> = [
  { id: "discover", label: "Discover", icon: Compass },
  { id: "editors", label: "Editors & AI", icon: Code2 },
  { id: "devops", label: "DevOps & Git", icon: Server },
  { id: "installed", label: "Installed", icon: CheckCircle2 },
];

const STORE_APPS: StoreAppItem[] = [
  {
    id: "vscode",
    name: "Visual Studio Code",
    subtitle: "Code editing and debugging workbench",
    category: "editors",
    Icon: VSCodeImageIcon,
  },
  {
    id: "zed",
    name: "Zed",
    subtitle: "High-performance multiplayer code editor",
    category: "editors",
    Icon: ZedImageIcon,
  },
  {
    id: "orca",
    name: "Orca ADE",
    subtitle: "Parallel AI coding agents and git worktrees",
    category: "editors",
    Icon: OrcaImageIcon,
  },
  {
    id: "claude",
    name: "Claude",
    subtitle: "AI assistant for architecture and code review",
    category: "editors",
    Icon: ClaudeImageIcon,
  },
  {
    id: "terminal",
    name: "Terminal",
    subtitle: "macOS zsh command-line shell",
    category: "devops",
    Icon: TerminalImageIcon,
  },
  {
    id: "docker",
    name: "Docker Desktop",
    subtitle: "Local containers, databases, and Compose stacks",
    category: "devops",
    Icon: DockerImageIcon,
  },
  {
    id: "fork",
    name: "Fork",
    subtitle: "Fast and friendly Git client for macOS",
    category: "devops",
    Icon: ForkImageIcon,
  },
];

export function AppStoreApp() {
  const [section, setSection] = useState<StoreSection>("discover");
  const { openWindow } = useWindowManager();

  const visibleApps = useMemo(() => {
    if (section === "discover" || section === "installed") {
      return STORE_APPS;
    }
    return STORE_APPS.filter((app) => app.category === section);
  }, [section]);

  return (
    <div className="flex h-full">
      <aside className="hidden w-48 shrink-0 flex-col gap-1 border-r border-black/5 bg-black/[0.02] p-3 text-sm sm:flex dark:border-white/5 dark:bg-white/[0.02]">
        <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          App Store
        </p>
        {SECTIONS.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition",
                active
                  ? "bg-blue-500 text-white"
                  : "text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/5"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </aside>

      <div className="thin-scrollbar min-w-0 flex-1 overflow-y-auto p-5">
        <div className="mb-4 sm:hidden">
          <select
            aria-label="Filter App Store section"
            value={section}
            onChange={(event) => setSection(event.target.value as StoreSection)}
            className="w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm dark:border-white/10 dark:bg-neutral-800"
          >
            {SECTIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4 flex items-center justify-between border-b border-black/5 pb-3 dark:border-white/10">
          <h1 className="text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            {SECTIONS.find((item) => item.id === section)?.label}
          </h1>
          <span className="text-xs text-neutral-400">
            {visibleApps.length} apps
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {visibleApps.map((item) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-[#f5f5f7] p-3 transition hover:bg-[#eeeef2] dark:border-white/[0.07] dark:bg-white/[0.04] dark:hover:bg-white/[0.07]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-12 w-12 shrink-0 drop-shadow-sm">
                    <Icon />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => openWindow(item.id)}
                  className="flex h-7 min-w-[70px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white px-4 text-[13px] font-semibold tracking-[-0.01em] text-[#007aff] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 dark:border-white/15 dark:bg-white/[0.14] dark:text-[#58a6ff]"
                >
                  Open
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
