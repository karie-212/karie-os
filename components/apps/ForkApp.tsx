import { GitBranch, GitCommitHorizontal, GitFork, Inbox } from "lucide-react";

const BRANCHES = [
  { name: "main", active: true },
  { name: "feat/dev-apps", active: false },
  { name: "refactor/registry", active: false },
];

const COMMITS = [
  {
    hash: "8f4c2a1",
    message: "feat: add macOS desktop stacks and clean up actions",
    branch: "HEAD -> main",
    author: "Karie",
    dotClass: "bg-sky-400",
  },
  {
    hash: "5d91b0e",
    message: "style: format macOS menu bar and analog clock widget",
    branch: null,
    author: "Karie",
    dotClass: "bg-emerald-400",
  },
  {
    hash: "3a7e19c",
    message: "refactor: consolidate unified app registry and window frames",
    branch: null,
    author: "Karie",
    dotClass: "bg-violet-400",
  },
  {
    hash: "bc458ac",
    message: "wip: initial portfolio setup",
    branch: "origin/main",
    author: "Karie",
    dotClass: "bg-neutral-500",
  },
];

export function ForkApp() {
  return (
    <div className="flex h-full flex-col bg-[#181b22] text-neutral-200">
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-48 shrink-0 border-r border-white/10 bg-[#14171d] p-3 text-xs sm:block">
          <div className="mb-3 flex items-center gap-1.5 px-2 text-neutral-300">
            <GitFork className="h-3.5 w-3.5 text-sky-400" />
            <span className="font-semibold">karie</span>
          </div>

          <p className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
            Local Branches
          </p>
          <ul className="space-y-1">
            {BRANCHES.map((branch) => (
              <li
                key={branch.name}
                className={
                  branch.active
                    ? "flex items-center gap-2 rounded-md bg-sky-500/15 px-2 py-1 font-medium text-sky-300"
                    : "flex items-center gap-2 rounded-md px-2 py-1 text-neutral-400"
                }
              >
                <GitBranch className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{branch.name}</span>
              </li>
            ))}
          </ul>

          <p className="mb-1.5 mt-4 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
            Workspace
          </p>
          <div className="flex items-center justify-between rounded-md px-2 py-1 text-neutral-400">
            <span className="flex items-center gap-2">
              <Inbox className="h-3.5 w-3.5" />
              Local Changes
            </span>
            <span className="rounded bg-white/10 px-1.5 text-[10px] text-neutral-300">
              0
            </span>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-9 shrink-0 items-center justify-between border-b border-white/10 bg-[#14171d] px-4 text-xs text-neutral-400">
            <span className="flex items-center gap-1.5 font-medium text-neutral-200">
              <GitCommitHorizontal className="h-4 w-4 text-sky-400" />
              All Commits
            </span>
            <span className="font-mono text-[11px]">origin/main</span>
          </div>

          <div className="thin-scrollbar flex-1 divide-y divide-white/[0.06] overflow-auto">
            {COMMITS.map((commit) => (
              <div
                key={commit.hash}
                className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs hover:bg-white/[0.03]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${commit.dotClass}`} />
                  {commit.branch && (
                    <span className="shrink-0 rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                      {commit.branch}
                    </span>
                  )}
                  <span className="truncate text-neutral-200">{commit.message}</span>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-[11px] text-neutral-500">
                  <span className="hidden sm:inline">{commit.author}</span>
                  <span className="font-mono text-neutral-400">{commit.hash}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-white/10 bg-[#14171d] px-3 text-[11px] text-neutral-400">
        <span>Fork Git Client</span>
        <span>main - clean</span>
      </div>
    </div>
  );
}
