import { GitBranch, GitCompare, TerminalSquare } from "lucide-react";

const WORKTREES = [
  { name: "main", agent: "Idle", active: false, dotClass: "bg-neutral-500" },
  { name: "wt/architecture", agent: "Claude Code", active: true, dotClass: "bg-emerald-400" },
  { name: "wt/dev-apps", agent: "Codex CLI", active: false, dotClass: "bg-sky-400" },
];

const AGENT_LOGS = [
  "worktree: .orca/wt-architecture",
  "agent: ready for parallel tasks",
  "status: clean working tree",
];

const DIFF_SUMMARY = [
  { path: "config/apps.ts", stat: "+96 -0" },
  { path: "components/window/WindowFrame.tsx", stat: "+42 -0" },
  { path: "components/desktop/Dock.tsx", stat: "+34 -58" },
];

export function OrcaApp() {
  return (
    <div className="flex h-full flex-col bg-[#131417] text-neutral-200">
      <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
        <aside className="shrink-0 border-b border-white/10 bg-[#181a1f] p-3 sm:w-52 sm:border-b-0 sm:border-r">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
            Worktrees &amp; Agents
          </p>
          <div className="space-y-1.5">
            {WORKTREES.map((wt) => (
              <div
                key={wt.name}
                className={
                  wt.active
                    ? "rounded-lg border border-white/10 bg-white/[0.07] px-2.5 py-2"
                    : "rounded-lg px-2.5 py-2 text-neutral-400"
                }
              >
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-100">
                  <span className={`h-2 w-2 rounded-full ${wt.dotClass}`} />
                  <GitBranch className="h-3.5 w-3.5 text-neutral-400" />
                  <span className="truncate">{wt.name}</span>
                </div>
                <p className="mt-0.5 pl-4 text-[11px] text-neutral-400">{wt.agent}</p>
              </div>
            ))}
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col divide-y divide-white/10">
          <div className="thin-scrollbar flex-1 overflow-auto p-4 font-mono text-xs">
            <div className="mb-3 flex items-center gap-2 text-[11px] font-sans font-medium text-neutral-400">
              <TerminalSquare className="h-3.5 w-3.5 text-emerald-400" />
              <span>Agent Terminal - wt/architecture</span>
            </div>
            <div className="space-y-1.5 text-neutral-300">
              {AGENT_LOGS.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div className="thin-scrollbar h-40 shrink-0 overflow-auto bg-[#16181d] p-4">
            <div className="mb-2.5 flex items-center gap-2 text-[11px] font-medium text-neutral-400">
              <GitCompare className="h-3.5 w-3.5 text-sky-400" />
              <span>Workspace Changes</span>
            </div>
            <div className="space-y-1.5 font-mono text-xs">
              {DIFF_SUMMARY.map((item) => (
                <div key={item.path} className="flex items-center justify-between gap-4">
                  <span className="truncate text-neutral-300">{item.path}</span>
                  <span className="shrink-0 text-emerald-400">{item.stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-white/10 bg-[#181a1f] px-3 text-[11px] text-neutral-400">
        <span>Orca ADE</span>
        <span>3 worktrees</span>
      </div>
    </div>
  );
}
