"use client";

import { useRef, useState, type FormEvent } from "react";

interface TerminalEntry {
  id: number;
  command: string;
  output: string[];
}

const INITIAL_HISTORY: TerminalEntry[] = [
  { id: 1, command: "pwd", output: ["/Users/karie/Desktop/karie-os"] },
  { id: 2, command: "git status -sb", output: ["## main...origin/main"] },
];

function runCommand(raw: string): string[] | "CLEAR" {
  const cmd = raw.trim();
  switch (cmd) {
    case "":
      return [];
    case "clear":
      return "CLEAR";
    case "help":
      return ["Commands: help, whoami, pwd, ls, git status, clear"];
    case "whoami":
      return ["karie - backend developer"];
    case "pwd":
      return ["/Users/karie/Desktop/karie-os"];
    case "ls":
      return ["app/  components/  config/  hooks/  lib/  providers/  public/  types/"];
    case "git status":
    case "git status -sb":
      return ["## main...origin/main"];
    default:
      return [`zsh: command not found: ${cmd.split(/\s+/)[0]}`];
  }
}

export function TerminalApp() {
  const [history, setHistory] = useState<TerminalEntry[]>(INITIAL_HISTORY);
  const [input, setInput] = useState("");
  const nextIdRef = useRef(3);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = runCommand(input);
    if (result === "CLEAR") {
      setHistory([]);
    } else if (input.trim().length > 0) {
      setHistory((prev) => [
        ...prev,
        { id: nextIdRef.current++, command: input.trim(), output: result },
      ]);
    }
    setInput("");
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="thin-scrollbar flex h-full cursor-text flex-col overflow-y-auto bg-[#121316] p-5 font-mono text-[13px] text-neutral-200"
    >
      <p className="mb-3 text-xs text-neutral-500">
        Last login: ttys001 on karie-macbook - zsh (type &quot;help&quot;)
      </p>

      <div className="space-y-3">
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-emerald-400">karie@macbook</span>
              <span className="text-sky-400">~</span>
              <span className="text-neutral-500">%</span>
              <span className="text-neutral-100">{entry.command}</span>
            </div>
            {entry.output.map((line, index) => (
              <p key={index} className="pl-2 text-neutral-400">
                {line}
              </p>
            ))}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-0.5">
          <span className="text-emerald-400">karie@macbook</span>
          <span className="text-sky-400">~</span>
          <span className="text-neutral-500">%</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Terminal command input"
            spellCheck={false}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-neutral-100 outline-none caret-neutral-200"
          />
        </form>
      </div>
    </div>
  );
}
