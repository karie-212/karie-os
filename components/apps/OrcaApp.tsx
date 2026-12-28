"use client";

import { PanelBottom, PanelLeft, PanelRight } from "lucide-react";
import { useState } from "react";
import {
  TitlebarIconButton,
  WindowTitlebarActions,
} from "@/components/window/DesktopWindow";
import { cn } from "@/lib/cn";

interface WorktreeItem {
  id: string;
  name: string;
  base: string;
  agent: string;
  status: string;
  dotClass: string;
  logs: string[];
  diffs: Array<{ path: string; added: number; removed: number }>;
}

const WORKTREES: WorktreeItem[] = [
  {
    id: "wt-ui",
    name: "wt/macos-apps",
    base: "main",
    agent: "Claude Code",
    status: "Running",
    dotClass: "bg-emerald-400",
    logs: [
      "$ git worktree list --porcelain",
      "worktree /Users/karie/karie-os/.orca/wt-macos-apps",
      "branch refs/heads/wt/macos-apps",
      "agent: verifying Contact, Calendar, Photos, and dev windows",
      "build: tsc --noEmit && npm run lint -> passed",
    ],
    diffs: [
      { path: "components/apps/CalendarApp.tsx", added: 318, removed: 0 },
      { path: "components/apps/PhotosApp.tsx", added: 294, removed: 0 },
      { path: "components/apps/ContactApp.tsx", added: 112, removed: 96 },
    ],
  },
  {
    id: "wt-docs",
    name: "wt/readme-i18n",
    base: "main",
    agent: "Codex CLI",
    status: "Ready",
    dotClass: "bg-sky-400",
    logs: [
      "$ git status -sb",
      "## wt/readme-i18n",
      "docs: synced English, Vietnamese, and Simplified Chinese READMEs",
      "status: clean working tree",
    ],
    diffs: [
      { path: "README.md", added: 14, removed: 14 },
      { path: "README.vi.md", added: 242, removed: 0 },
      { path: "README.zh.md", added: 242, removed: 0 },
    ],
  },
  {
    id: "main",
    name: "main",
    base: "origin/main",
    agent: "Idle",
    status: "Clean",
    dotClass: "bg-neutral-500",
    logs: [
      "$ git log -1 --oneline",
      "48aafaf feat(apps): replace SoundCloud iframe with custom dark macOS player",
      "status: up to date with origin/main",
    ],
    diffs: [],
  },
];

export function OrcaApp() {
  const [activeId, setActiveId] = useState(WORKTREES[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [diffOpen, setDiffOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const active =
    WORKTREES.find((item) => item.id === activeId) ?? WORKTREES[0];
  const totalAdded = active.diffs.reduce((sum, item) => sum + item.added, 0);
  const totalRemoved = active.diffs.reduce((sum, item) => sum + item.removed, 0);

  return (
    <div className="flex h-full bg-[#141518] text-neutral-200">
      <WindowTitlebarActions>
        <TitlebarIconButton
          label="Toggle Worktrees Sidebar"
          active={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <PanelLeft className="h-3.5 w-3.5" />
        </TitlebarIconButton>
        <TitlebarIconButton
          label="Toggle Changed Files Panel"
          active={diffOpen}
          onClick={() => setDiffOpen((open) => !open)}
        >
          <PanelBottom className="h-3.5 w-3.5" />
        </TitlebarIconButton>
        <TitlebarIconButton
          label="Toggle Inspector Panel"
          active={inspectorOpen}
          onClick={() => setInspectorOpen((open) => !open)}
        >
          <PanelRight className="h-3.5 w-3.5" />
        </TitlebarIconButton>
      </WindowTitlebarActions>

      {sidebarOpen && (
        <aside className="hidden w-52 shrink-0 flex-col border-r border-white/[0.08] bg-[#181a1f] p-3 text-xs sm:flex">
          <p className="mb-2.5 px-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
            Worktrees
          </p>

          <div className="space-y-1">
            {WORKTREES.map((wt) => {
              const selected = wt.id === active.id;
              return (
                <button
                  key={wt.id}
                  type="button"
                  onClick={() => setActiveId(wt.id)}
                  className={cn(
                    "w-full rounded-lg px-2.5 py-2 text-left transition",
                    selected
                      ? "bg-white/[0.09] text-neutral-100"
                      : "text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200"
                  )}
                >
                  <div className="flex items-center gap-2 font-medium">
                    <span
                      className={cn("h-1.5 w-1.5 shrink-0 rounded-full", wt.dotClass)}
                    />
                    <span className="truncate font-mono text-[11.5px]">
                      {wt.name}
                    </span>
                  </div>
                  <p className="mt-0.5 pl-3.5 text-[11px] text-neutral-500">
                    {wt.agent}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-white/[0.08] bg-[#17191e] px-4 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-mono text-neutral-200">
              {active.name}
            </span>
            <span className="text-neutral-600">/</span>
            <span className="truncate text-neutral-400">{active.agent}</span>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] text-neutral-300">
            <span className={cn("h-1.5 w-1.5 rounded-full", active.dotClass)} />
            {active.status}
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col divide-y divide-white/[0.08]">
          <div className="thin-scrollbar flex-1 overflow-auto p-4 font-mono text-xs leading-6">
            <p className="mb-2 font-sans text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
              Session Output
            </p>
            <div className="space-y-1 text-neutral-300">
              {active.logs.map((line) => (
                <p
                  key={line}
                  className={
                    line.startsWith("$") ? "text-neutral-100" : "text-neutral-400"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>

          {diffOpen && (
            <div className="thin-scrollbar h-44 shrink-0 overflow-auto bg-[#16181d] p-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
                  Changed Files
                </span>
                <span className="text-[11px] text-neutral-500">
                  {active.diffs.length}{" "}
                  {active.diffs.length === 1 ? "file" : "files"}
                </span>
              </div>

              {active.diffs.length === 0 ? (
                <p className="text-xs text-neutral-500">
                  Working tree is clean.
                </p>
              ) : (
                <div className="space-y-1.5 font-mono text-xs">
                  {active.diffs.map((item) => (
                    <div
                      key={item.path}
                      className="flex items-center justify-between gap-4 rounded-md px-2 py-1 hover:bg-white/[0.03]"
                    >
                      <span className="truncate text-neutral-300">
                        {item.path}
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-[11px] tabular-nums">
                        <span className="text-emerald-400">+{item.added}</span>
                        {item.removed > 0 && (
                          <span className="text-rose-400">-{item.removed}</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {inspectorOpen && (
        <aside className="hidden w-52 shrink-0 flex-col border-l border-white/[0.08] bg-[#181a1f] p-3.5 text-xs lg:flex">
          <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
            Inspector
          </p>
          <dl className="space-y-2.5">
            <div>
              <dt className="text-[11px] text-neutral-500">Branch</dt>
              <dd className="mt-0.5 truncate font-mono text-neutral-200">
                {active.name}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-neutral-500">Base</dt>
              <dd className="mt-0.5 font-mono text-neutral-300">
                {active.base}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] text-neutral-500">Agent</dt>
              <dd className="mt-0.5 text-neutral-200">{active.agent}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-neutral-500">Diff Summary</dt>
              <dd className="mt-0.5 flex items-center gap-2 font-mono text-[11.5px] tabular-nums">
                <span className="text-emerald-400">+{totalAdded}</span>
                <span className="text-rose-400">-{totalRemoved}</span>
              </dd>
            </div>
          </dl>
        </aside>
      )}
    </div>
  );
}
