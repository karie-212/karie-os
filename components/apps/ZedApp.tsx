import { ChevronRight, FolderOpen, GitBranch } from "lucide-react";

const PROJECT_TREE = [
  "app/page.tsx",
  "components/window/WindowFrame.tsx",
  "config/apps.ts",
  "providers/window-manager.tsx",
];

const BUFFER_LINES = [
  'import { MenuBar } from "@/components/desktop/MenuBar";',
  'import { Dock } from "@/components/desktop/Dock";',
  'import { DesktopHero } from "@/components/desktop/DesktopHero";',
  'import { WindowsLayer } from "@/components/window/WindowsLayer";',
  "",
  "export default function Home() {",
  "  return (",
  '    <main className="relative h-screen w-full overflow-hidden">',
  "      <MenuBar />",
  "      <DesktopHero />",
  "      <Dock />",
  "      <WindowsLayer />",
  "    </main>",
  "  );",
  "}",
];

export function ZedApp() {
  return (
    <div className="flex h-full flex-col bg-[#1b1d23] text-neutral-200">
      <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-white/10 bg-[#17191e] px-3.5 text-xs text-neutral-400">
        <span className="text-neutral-200">karie</span>
        <ChevronRight className="h-3.5 w-3.5 text-neutral-600" />
        <span>app</span>
        <ChevronRight className="h-3.5 w-3.5 text-neutral-600" />
        <span className="text-neutral-100">page.tsx</span>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-48 shrink-0 border-r border-white/10 bg-[#17191e] p-3 text-xs sm:block">
          <div className="mb-2 flex items-center gap-1.5 font-medium text-neutral-300">
            <FolderOpen className="h-3.5 w-3.5 text-neutral-400" />
            <span>karie</span>
          </div>
          <ul className="space-y-1">
            {PROJECT_TREE.map((item, idx) => (
              <li
                key={item}
                className={
                  idx === 0
                    ? "truncate rounded bg-white/10 px-2 py-1 text-neutral-100"
                    : "truncate rounded px-2 py-1 text-neutral-400"
                }
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>

        <div className="thin-scrollbar flex-1 overflow-auto p-4 font-mono text-xs leading-6">
          {BUFFER_LINES.map((line, index) => (
            <div key={index} className="flex gap-4">
              <span className="w-6 shrink-0 select-none text-right text-neutral-600">
                {index + 1}
              </span>
              <span className="whitespace-pre text-neutral-200">{line}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-white/10 bg-[#17191e] px-3 text-[11px] text-neutral-400">
        <span className="flex items-center gap-1.5">
          <GitBranch className="h-3 w-3" />
          main
        </span>
        <div className="flex items-center gap-3">
          <span>TSX</span>
          <span>Zed</span>
        </div>
      </div>
    </div>
  );
}
