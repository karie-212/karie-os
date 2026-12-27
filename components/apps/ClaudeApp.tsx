import { ArrowUp, MessageSquare, Sparkles } from "lucide-react";

const RECENT_CHATS = [
  { title: "Review PostgreSQL index plan", active: true },
  { title: "Rate limiter edge cases", active: false },
  { title: "Clean architecture refactor", active: false },
];

export function ClaudeApp() {
  return (
    <div className="flex h-full flex-col bg-[#1e1d1b] text-neutral-200">
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-52 shrink-0 border-r border-white/10 bg-[#171614] p-3 text-xs sm:block">
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
            Recents
          </p>
          <ul className="space-y-1">
            {RECENT_CHATS.map((chat) => (
              <li
                key={chat.title}
                className={
                  chat.active
                    ? "flex items-center gap-2 rounded-lg bg-white/10 px-2.5 py-2 text-neutral-100"
                    : "flex items-center gap-2 rounded-lg px-2.5 py-2 text-neutral-400"
                }
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                <span className="truncate">{chat.title}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="thin-scrollbar flex-1 space-y-4 overflow-y-auto p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#e38663]">
              <Sparkles className="h-4 w-4" />
              <span>Claude Workspace</span>
            </div>

            <div className="ml-auto max-w-md rounded-2xl bg-[#2a2926] px-4 py-3 text-xs leading-relaxed text-neutral-200">
              Help me verify whether a composite index on (tenant_id, created_at
              DESC) covers our paginated audit log query.
            </div>

            <div className="max-w-lg space-y-2 text-xs leading-relaxed text-neutral-300">
              <p>
                Yes - filtering by an equality predicate on{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-neutral-100">
                  tenant_id
                </code>{" "}
                and ordering by{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-neutral-100">
                  created_at DESC
                </code>{" "}
                matches the index order directly without a sort node.
              </p>
              <p className="text-neutral-400">
                Include the primary key as a tie-breaker when using keyset
                pagination to avoid duplicate rows on identical timestamps.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 p-3.5">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#262522] px-3.5 py-2.5 text-xs text-neutral-500">
              <span>Message Claude...</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#d97757] text-white">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-white/10 bg-[#171614] px-3 text-[11px] text-neutral-400">
        <span>Claude Desktop</span>
        <span>Ready</span>
      </div>
    </div>
  );
}
