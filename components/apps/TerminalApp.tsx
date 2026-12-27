const SESSION_LINES = [
  { command: "pwd", output: "/Users/karie/Desktop/karie" },
  { command: "git status -sb", output: "## main...origin/main" },
];

export function TerminalApp() {
  return (
    <div className="flex h-full flex-col bg-[#121316] font-mono text-[13px] text-neutral-200">
      <div className="thin-scrollbar flex-1 space-y-3 overflow-y-auto p-5">
        <p className="text-xs text-neutral-500">
          Last login: ttys001 on karie - zsh
        </p>

        {SESSION_LINES.map((entry) => (
          <div key={entry.command} className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-emerald-400">karie@macbook</span>
              <span className="text-sky-400">~</span>
              <span className="text-neutral-500">%</span>
              <span className="text-neutral-100">{entry.command}</span>
            </div>
            <p className="pl-2 text-neutral-400">{entry.output}</p>
          </div>
        ))}

        <div className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400">karie@macbook</span>
          <span className="text-sky-400">~</span>
          <span className="text-neutral-500">%</span>
          <span className="inline-block h-4 w-2 animate-pulse bg-neutral-200" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 bg-[#18191d] px-4 py-1.5 text-[11px] text-neutral-500">
        <span>zsh</span>
        <span>~/Desktop/karie</span>
      </div>
    </div>
  );
}
