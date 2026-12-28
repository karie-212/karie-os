"use client";

import { GitBranch, PanelLeft } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

type ForkView = "commits" | "changes";

interface CommitEntry {
  hash: string;
  message: string;
  branch?: string;
  author: string;
  date: string;
  dotClass: string;
  files: Array<{ status: "A" | "M" | "D"; path: string }>;
}

const COMMITS: CommitEntry[] = [
  {
    hash: "24bc251",
    message: "docs: redesign README with desktop preview",
    branch: "HEAD -> main",
    author: "Karie",
    date: "Dec 27",
    dotClass: "bg-sky-400",
    files: [
      { status: "M", path: "README.md" },
      { status: "A", path: "docs/screenshots/desktop.webp" },
    ],
  },
  {
    hash: "315dc91",
    message: "feat(apps): add SoundCloud playlist window",
    branch: "origin/main",
    author: "Karie",
    date: "Dec 27",
    dotClass: "bg-emerald-400",
    files: [
      { status: "A", path: "components/apps/SoundCloudApp.tsx" },
      { status: "A", path: "public/soundcloud-icon.svg" },
      { status: "M", path: "config/dock.ts" },
    ],
  },
  {
    hash: "64a1cd7",
    message: "feat(apps): add macOS App Store window and Dock integration",
    author: "Karie",
    date: "Dec 26",
    dotClass: "bg-violet-400",
    files: [
      { status: "A", path: "components/apps/AppStoreApp.tsx" },
      { status: "M", path: "config/apps.ts" },
    ],
  },
  {
    hash: "72a2546",
    message: "feat(shell): add macOS desktop, widgets, stacks, and dock",
    author: "Karie",
    date: "Dec 25",
    dotClass: "bg-neutral-400",
    files: [
      { status: "A", path: "components/desktop/DesktopHero.tsx" },
      { status: "A", path: "components/desktop/DesktopWidgets.tsx" },
      { status: "A", path: "components/desktop/Dock.tsx" },
    ],
  },
];

const BRANCHES = [
  { name: "main", active: true },
  { name: "origin/main", active: false },
];

export function ForkApp() {
  const [view, setView] = useState<ForkView>("commits");
  const [selectedHash, setSelectedHash] = useState(COMMITS[0].hash);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const selectedCommit =
    COMMITS.find((commit) => commit.hash === selectedHash) ?? COMMITS[0];

  return (
    <div className="flex h-full bg-[#181b22] text-neutral-200">
      {sidebarOpen && (
        <aside className="hidden w-52 shrink-0 flex-col border-r border-white/[0.08] bg-[#14171d] p-3 text-xs sm:flex">
          <div className="mb-3 flex items-center justify-between px-1.5">
            <span className="font-semibold text-neutral-100">karie-os</span>
            <button
              type="button"
              aria-label="Collapse sidebar"
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-1 text-neutral-400 transition hover:bg-white/[0.07] hover:text-neutral-100"
            >
              <PanelLeft className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
            Workspace
          </p>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => setView("changes")}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition",
                view === "changes"
                  ? "bg-sky-500/15 font-medium text-sky-300"
                  : "text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200"
              )}
            >
              <span>Local Changes</span>
              <span className="rounded bg-white/[0.08] px-1.5 text-[10px] tabular-nums text-neutral-300">
                0
              </span>
            </button>
            <button
              type="button"
              onClick={() => setView("commits")}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition",
                view === "commits"
                  ? "bg-sky-500/15 font-medium text-sky-300"
                  : "text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200"
              )}
            >
              <span>All Commits</span>
              <span className="text-[10px] tabular-nums text-neutral-500">
                {COMMITS.length}
              </span>
            </button>
          </div>

          <p className="mb-1 mt-4 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
            Branches
          </p>
          <ul className="space-y-0.5">
            {BRANCHES.map((branch) => (
              <li
                key={branch.name}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2 py-1",
                  branch.active
                    ? "font-medium text-neutral-100"
                    : "text-neutral-400"
                )}
              >
                <GitBranch className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                <span className="truncate">{branch.name}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#14171d] px-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            {!sidebarOpen && (
              <button
                type="button"
                aria-label="Expand sidebar"
                onClick={() => setSidebarOpen(true)}
                className="hidden rounded-md p-1 text-neutral-400 transition hover:bg-white/[0.07] hover:text-neutral-100 sm:inline-flex"
              >
                <PanelLeft className="h-3.5 w-3.5" />
              </button>
            )}
            <span className="font-medium text-neutral-200">
              {view === "commits" ? "All Commits" : "Local Changes"}
            </span>
          </div>
          <span className="font-mono text-[11px] text-neutral-500">main</span>
        </div>

        {view === "changes" ? (
          <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-medium text-neutral-200">
              Working tree clean
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              No unstaged or staged changes on branch main.
            </p>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col divide-y divide-white/[0.08]">
            <div className="thin-scrollbar flex-1 divide-y divide-white/[0.05] overflow-auto">
              {COMMITS.map((commit) => {
                const selected = commit.hash === selectedCommit.hash;
                return (
                  <button
                    key={commit.hash}
                    type="button"
                    onClick={() => setSelectedHash(commit.hash)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-xs transition",
                      selected
                        ? "bg-sky-500/15"
                        : "hover:bg-white/[0.03]"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full",
                          commit.dotClass
                        )}
                      />
                      {commit.branch && (
                        <span className="shrink-0 rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                          {commit.branch}
                        </span>
                      )}
                      <span className="truncate text-neutral-200">
                        {commit.message}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-[11px] text-neutral-500">
                      <span className="hidden sm:inline">{commit.date}</span>
                      <span className="font-mono text-neutral-400">
                        {commit.hash}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="thin-scrollbar h-40 shrink-0 overflow-auto bg-[#15181f] p-4 text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-medium text-neutral-100">
                  {selectedCommit.message}
                </p>
                <span className="shrink-0 font-mono text-[11px] text-neutral-500">
                  {selectedCommit.hash}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-neutral-500">
                {selectedCommit.author} · {selectedCommit.date}
              </p>

              <ul className="mt-3 space-y-1 font-mono text-[11.5px]">
                {selectedCommit.files.map((file) => (
                  <li
                    key={file.path}
                    className="flex items-center gap-2.5 text-neutral-300"
                  >
                    <span
                      className={cn(
                        "w-3 text-center text-[10.5px] font-semibold",
                        file.status === "A"
                          ? "text-emerald-400"
                          : file.status === "D"
                            ? "text-rose-400"
                            : "text-amber-400"
                      )}
                    >
                      {file.status}
                    </span>
                    <span className="truncate">{file.path}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
