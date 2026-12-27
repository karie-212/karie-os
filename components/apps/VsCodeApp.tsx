import { Blocks, FileCode2, Files, GitBranch, Search } from "lucide-react";

const EXPLORER_FILES = [
  { name: "app/page.tsx", active: false },
  { name: "config/apps.ts", active: true },
  { name: "config/dock.ts", active: false },
  { name: "providers/window-manager.tsx", active: false },
];

const CODE_LINES = [
  'import type { AppDefinition, WindowId } from "@/types/app";',
  "",
  "export const APPS: Record<WindowId, AppDefinition> = {",
  '  about: { id: "about", chrome: "default" },',
  '  work: { id: "work", chrome: "default" },',
  '  terminal: { id: "terminal", chrome: "dark" },',
  '  vscode: { id: "vscode", chrome: "dark" },',
  '  zed: { id: "zed", chrome: "dark" },',
  '  orca: { id: "orca", chrome: "dark" },',
  "};",
];

export function VsCodeApp() {
  return (
    <div className="flex h-full flex-col bg-[#1e1e1e] text-neutral-200">
      <div className="flex min-h-0 flex-1">
        <div className="flex w-11 shrink-0 flex-col items-center gap-4 border-r border-white/10 bg-[#181818] py-3 text-neutral-500">
          <Files className="h-4 w-4 text-neutral-100" strokeWidth={1.8} />
          <Search className="h-4 w-4" strokeWidth={1.8} />
          <GitBranch className="h-4 w-4" strokeWidth={1.8} />
          <Blocks className="h-4 w-4" strokeWidth={1.8} />
        </div>

        <aside className="hidden w-48 shrink-0 border-r border-white/10 bg-[#252526] p-3 text-xs sm:block">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Explorer
          </p>
          <p className="mb-2 font-medium text-neutral-300">karie</p>
          <ul className="space-y-1">
            {EXPLORER_FILES.map((file) => (
              <li
                key={file.name}
                className={
                  file.active
                    ? "flex items-center gap-1.5 rounded bg-white/10 px-2 py-1 text-neutral-100"
                    : "flex items-center gap-1.5 rounded px-2 py-1 text-neutral-400"
                }
              >
                <FileCode2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span className="truncate">{file.name}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-9 shrink-0 items-center border-b border-white/10 bg-[#252526] text-xs">
            <div className="flex h-full items-center gap-2 border-t-2 border-t-sky-500 bg-[#1e1e1e] px-3.5 text-neutral-100">
              <FileCode2 className="h-3.5 w-3.5 text-sky-400" />
              <span>apps.ts</span>
            </div>
            <div className="flex h-full items-center gap-2 px-3.5 text-neutral-500">
              <span>dock.ts</span>
            </div>
          </div>

          <div className="thin-scrollbar flex-1 overflow-auto p-4 font-mono text-xs leading-6">
            {CODE_LINES.map((line, index) => (
              <div key={index} className="flex gap-4">
                <span className="w-6 shrink-0 select-none text-right text-neutral-600">
                  {index + 1}
                </span>
                <span className="whitespace-pre text-neutral-200">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between bg-[#007acc] px-3 text-[11px] text-white">
        <span className="flex items-center gap-1.5">
          <GitBranch className="h-3 w-3" />
          main
        </span>
        <div className="flex items-center gap-3">
          <span>UTF-8</span>
          <span>TypeScript React</span>
        </div>
      </div>
    </div>
  );
}
