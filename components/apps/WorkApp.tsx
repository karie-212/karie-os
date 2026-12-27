"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Banknote,
  Database,
  FolderOpen,
  LayoutGrid,
  Radar,
  Server,
  UserRound,
  Wrench,
} from "lucide-react";
import { GITHUB_URL, PROJECTS } from "@/config/content";
import { cn } from "@/lib/cn";
import { useWindowManager } from "@/providers/window-manager";
import type { WindowId } from "@/types/app";
import type { ProjectCategory } from "@/types/content";

type FilterValue = ProjectCategory | "All projects";

const CATEGORIES: Array<{ label: string; value: FilterValue; icon: typeof Server }> = [
  { label: "All projects", value: "All projects", icon: LayoutGrid },
  { label: "APIs & Services", value: "APIs & Services", icon: Server },
  { label: "Systems & Data", value: "Systems & Data", icon: Database },
  { label: "Developer Tools", value: "Developer Tools", icon: Wrench },
];

const SYSTEM_SHORTCUTS: Array<{ id: WindowId; label: string; icon: typeof UserRound }> = [
  { id: "about", label: "About Me", icon: UserRound },
  { id: "process", label: "Process & Pricing", icon: Banknote },
  { id: "contact", label: "Contact", icon: Radar },
];

export function WorkApp() {
  const [filter, setFilter] = useState<FilterValue>("All projects");
  const { openWindow } = useWindowManager();

  const projects = useMemo(
    () =>
      filter === "All projects"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === filter),
    [filter]
  );

  return (
    <div className="flex h-full">
      <aside className="hidden w-48 shrink-0 flex-col gap-5 overflow-y-auto border-r border-black/5 bg-black/[0.02] p-3 text-sm sm:flex dark:border-white/5 dark:bg-white/[0.02]">
        <div>
          <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            Favorites
          </p>
          <div className="flex flex-col gap-0.5">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const active = filter === category.value;
              return (
                <button
                  key={category.value}
                  onClick={() => setFilter(category.value)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1.5 text-left transition",
                    active
                      ? "bg-blue-500 text-white"
                      : "text-neutral-600 hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/5"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                  <span className="truncate">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            System
          </p>
          <div className="flex flex-col gap-0.5">
            {SYSTEM_SHORTCUTS.map((shortcut) => {
              const Icon = shortcut.icon;
              return (
                <button
                  key={shortcut.id}
                  onClick={() => openWindow(shortcut.id)}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-neutral-600 transition hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/5"
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                  {shortcut.label}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      <div className="thin-scrollbar min-w-0 flex-1 overflow-y-auto p-4">
        <div className="mb-3 flex items-center justify-between sm:hidden">
          <select
            aria-label="Filter projects"
            value={filter}
            onChange={(event) => setFilter(event.target.value as FilterValue)}
            className="w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm dark:border-white/10 dark:bg-neutral-800"
          >
            {CATEGORIES.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {projects.length === 0 ? (
          <div
            role="status"
            className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-black/10 px-6 py-12 text-center dark:border-white/10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/[0.04] text-neutral-400 dark:bg-white/[0.06] dark:text-neutral-500">
              <FolderOpen className="h-6 w-6" strokeWidth={1.8} />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
              No projects yet
            </h3>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
              Selected backend projects and case studies will be added here
              soon.
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-sm transition hover:bg-neutral-50 dark:border-white/10 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
            >
              View GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/5 dark:bg-neutral-800/60"
              >
                <div className={cn("h-24 w-full bg-gradient-to-br", project.gradient)} />
                <div className="p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                      {project.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-neutral-400">{project.domain}</p>
                  <p className="mt-2 text-[13px] leading-snug text-neutral-600 dark:text-neutral-300">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-medium text-neutral-500 dark:bg-white/10 dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
