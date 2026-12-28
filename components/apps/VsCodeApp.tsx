"use client";

import {
  ChevronDown,
  ChevronRight,
  Files,
  GitBranch,
  PanelBottom,
  PanelLeft,
  PanelRight,
  Search,
} from "lucide-react";
import { useState } from "react";
import {
  TitlebarIconButton,
  WindowTitlebarActions,
} from "@/components/window/DesktopWindow";
import { cn } from "@/lib/cn";

interface CodeToken {
  text: string;
  tone?: "keyword" | "type" | "string" | "comment" | "punct";
}

interface EditorFile {
  path: string;
  name: string;
  badge: "TS" | "TSX";
  language: string;
  symbols: string[];
  lines: CodeToken[][];
}

const TOKEN_CLASSES: Record<NonNullable<CodeToken["tone"]>, string> = {
  keyword: "text-[#569cd6]",
  type: "text-[#4ec9b0]",
  string: "text-[#ce9178]",
  comment: "text-[#6a9955]",
  punct: "text-neutral-500",
};

const FILES: EditorFile[] = [
  {
    path: "config/apps.ts",
    name: "apps.ts",
    badge: "TS",
    language: "TypeScript",
    symbols: ["APPS", "APP_LIST", "MENUBAR_APPS", "MOBILE_HOME_APPS"],
    lines: [
      [
        { text: "import type", tone: "keyword" },
        { text: " { " },
        { text: "AppDefinition", tone: "type" },
        { text: ", " },
        { text: "WindowId", tone: "type" },
        { text: " } " },
        { text: "from", tone: "keyword" },
        { text: ' "@/types/app"', tone: "string" },
        { text: ";", tone: "punct" },
      ],
      [],
      [
        { text: "export const", tone: "keyword" },
        { text: " APPS: " },
        { text: "Record", tone: "type" },
        { text: "<" },
        { text: "WindowId", tone: "type" },
        { text: ", " },
        { text: "AppDefinition", tone: "type" },
        { text: "> = {" },
      ],
      [
        { text: "  about: { id: " },
        { text: '"about"', tone: "string" },
        { text: ", chrome: " },
        { text: '"default"', tone: "string" },
        { text: " }," },
      ],
      [
        { text: "  work: { id: " },
        { text: '"work"', tone: "string" },
        { text: ", chrome: " },
        { text: '"default"', tone: "string" },
        { text: " }," },
      ],
      [
        { text: "  contact: { id: " },
        { text: '"contact"', tone: "string" },
        { text: ", chrome: " },
        { text: '"default"', tone: "string" },
        { text: " }," },
      ],
      [
        { text: "  calendar: { id: " },
        { text: '"calendar"', tone: "string" },
        { text: ", chrome: " },
        { text: '"default"', tone: "string" },
        { text: " }," },
      ],
      [
        { text: "  photos: { id: " },
        { text: '"photos"', tone: "string" },
        { text: ", chrome: " },
        { text: '"default"', tone: "string" },
        { text: " }," },
      ],
      [
        { text: "  claude: { id: " },
        { text: '"claude"', tone: "string" },
        { text: ", chrome: " },
        { text: '"dark"', tone: "string" },
        { text: " }," },
      ],
      [{ text: "};" }],
    ],
  },
  {
    path: "config/dock.ts",
    name: "dock.ts",
    badge: "TS",
    language: "TypeScript",
    symbols: ["DESKTOP_DOCK_ITEMS", "MOBILE_DOCK_ITEMS"],
    lines: [
      [
        { text: "import type", tone: "keyword" },
        { text: " { " },
        { text: "DockItemConfig", tone: "type" },
        { text: " } " },
        { text: "from", tone: "keyword" },
        { text: ' "@/types/app"', tone: "string" },
        { text: ";", tone: "punct" },
      ],
      [],
      [
        { text: "export const", tone: "keyword" },
        { text: " DESKTOP_DOCK_ITEMS: " },
        { text: "DockItemConfig", tone: "type" },
        { text: "[] = [" },
      ],
      [
        { text: "  { id: " },
        { text: '"finder"', tone: "string" },
        { text: ", action: { type: " },
        { text: '"window"', tone: "string" },
        { text: ", windowId: " },
        { text: '"work"', tone: "string" },
        { text: " } }," },
      ],
      [
        { text: "  { id: " },
        { text: '"photos"', tone: "string" },
        { text: ", action: { type: " },
        { text: '"window"', tone: "string" },
        { text: ", windowId: " },
        { text: '"photos"', tone: "string" },
        { text: " } }," },
      ],
      [
        { text: "  { id: " },
        { text: '"calendar"', tone: "string" },
        { text: ", action: { type: " },
        { text: '"window"', tone: "string" },
        { text: ", windowId: " },
        { text: '"calendar"', tone: "string" },
        { text: " } }," },
      ],
      [
        { text: "  { id: " },
        { text: '"soundcloud"', tone: "string" },
        { text: ", action: { type: " },
        { text: '"window"', tone: "string" },
        { text: ", windowId: " },
        { text: '"soundcloud"', tone: "string" },
        { text: " } }," },
      ],
      [{ text: "];" }],
    ],
  },
  {
    path: "app/page.tsx",
    name: "page.tsx",
    badge: "TSX",
    language: "TypeScript JSX",
    symbols: ["Home"],
    lines: [
      [
        { text: "import", tone: "keyword" },
        { text: " { " },
        { text: "DesktopHero", tone: "type" },
        { text: " } " },
        { text: "from", tone: "keyword" },
        { text: ' "@/components/desktop/DesktopHero"', tone: "string" },
        { text: ";", tone: "punct" },
      ],
      [
        { text: "import", tone: "keyword" },
        { text: " { " },
        { text: "Dock", tone: "type" },
        { text: " } " },
        { text: "from", tone: "keyword" },
        { text: ' "@/components/desktop/Dock"', tone: "string" },
        { text: ";", tone: "punct" },
      ],
      [
        { text: "import", tone: "keyword" },
        { text: " { " },
        { text: "WindowsLayer", tone: "type" },
        { text: " } " },
        { text: "from", tone: "keyword" },
        { text: ' "@/components/window/WindowsLayer"', tone: "string" },
        { text: ";", tone: "punct" },
      ],
      [],
      [
        { text: "export default function", tone: "keyword" },
        { text: " Home() {" },
      ],
      [{ text: "  return (", tone: "keyword" }],
      [
        { text: "    <main className=" },
        { text: '"relative isolate h-dvh w-full overflow-hidden"', tone: "string" },
        { text: ">" },
      ],
      [{ text: "      <DesktopHero />" }],
      [{ text: "      <Dock />" }],
      [{ text: "      <WindowsLayer />" }],
      [{ text: "    </main>" }],
      [{ text: "  );" }],
      [{ text: "}" }],
    ],
  },
];

export function VsCodeApp() {
  const [activePath, setActivePath] = useState(FILES[0].path);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [folderOpen, setFolderOpen] = useState(true);

  const activeFile =
    FILES.find((file) => file.path === activePath) ?? FILES[0];

  return (
    <div className="flex h-full flex-col bg-[#1e1e1e] text-neutral-200">
      <WindowTitlebarActions>
        <TitlebarIconButton
          label="Toggle Primary Side Bar"
          active={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <PanelLeft className="h-3.5 w-3.5" />
        </TitlebarIconButton>
        <TitlebarIconButton
          label="Toggle Panel"
          active={panelOpen}
          onClick={() => setPanelOpen((open) => !open)}
        >
          <PanelBottom className="h-3.5 w-3.5" />
        </TitlebarIconButton>
        <TitlebarIconButton
          label="Toggle Secondary Side Bar"
          active={outlineOpen}
          onClick={() => setOutlineOpen((open) => !open)}
        >
          <PanelRight className="h-3.5 w-3.5" />
        </TitlebarIconButton>
      </WindowTitlebarActions>

      <div className="flex min-h-0 flex-1">
        <div className="flex w-11 shrink-0 flex-col items-center gap-3 border-r border-white/[0.07] bg-[#181818] py-3 text-neutral-500">
          <button
            type="button"
            aria-label="Toggle Explorer"
            onClick={() => setSidebarOpen((open) => !open)}
            className={cn(
              "rounded p-1.5 transition",
              sidebarOpen
                ? "text-neutral-100"
                : "text-neutral-500 hover:text-neutral-300"
            )}
          >
            <Files className="h-4 w-4" strokeWidth={1.7} />
          </button>
          <span className="p-1.5 opacity-60">
            <Search className="h-4 w-4" strokeWidth={1.7} />
          </span>
          <span className="p-1.5 opacity-60">
            <GitBranch className="h-4 w-4" strokeWidth={1.7} />
          </span>
        </div>

        {sidebarOpen && (
          <aside className="hidden w-52 shrink-0 flex-col border-r border-white/[0.07] bg-[#252526] text-xs sm:flex">
            <div className="flex h-9 items-center px-3">
              <span className="text-[10.5px] font-semibold uppercase tracking-wider text-neutral-400">
                Explorer
              </span>
            </div>

            <div className="px-2">
              <button
                type="button"
                onClick={() => setFolderOpen((open) => !open)}
                className="flex w-full items-center gap-1 rounded px-1.5 py-1 text-left text-[11px] font-semibold uppercase tracking-wide text-neutral-300 hover:bg-white/[0.05]"
              >
                {folderOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                )}
                <span>karie-os</span>
              </button>

              {folderOpen && (
                <ul className="mt-0.5 space-y-0.5 pl-2">
                  {FILES.map((file) => {
                    const active = file.path === activeFile.path;
                    return (
                      <li key={file.path}>
                        <button
                          type="button"
                          onClick={() => setActivePath(file.path)}
                          className={cn(
                            "flex w-full items-center gap-2 rounded px-2 py-1 text-left transition",
                            active
                              ? "bg-[#37373d] text-neutral-100"
                              : "text-neutral-400 hover:bg-white/[0.05] hover:text-neutral-200"
                          )}
                        >
                          <span className="w-6 shrink-0 font-mono text-[9.5px] font-semibold text-sky-400">
                            {file.badge}
                          </span>
                          <span className="truncate">{file.path}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-9 shrink-0 items-center overflow-x-auto border-b border-white/[0.07] bg-[#252526] text-xs">
            {FILES.map((file) => {
              const active = file.path === activeFile.path;
              return (
                <button
                  key={file.path}
                  type="button"
                  onClick={() => setActivePath(file.path)}
                  className={cn(
                    "flex h-full shrink-0 items-center gap-2 border-r border-white/[0.06] px-3.5 transition",
                    active
                      ? "border-t-2 border-t-[#007acc] bg-[#1e1e1e] text-neutral-100"
                      : "text-neutral-400 hover:bg-white/[0.03] hover:text-neutral-200"
                  )}
                >
                  <span className="font-mono text-[9.5px] font-semibold text-sky-400">
                    {file.badge}
                  </span>
                  <span>{file.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex h-6 shrink-0 items-center gap-1 border-b border-white/[0.05] px-4 text-[11px] text-neutral-500">
            <span>karie-os</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-neutral-300">{activeFile.path}</span>
          </div>

          <div className="thin-scrollbar flex-1 overflow-auto px-2 py-3 font-mono text-xs leading-6">
            {activeFile.lines.map((tokens, index) => (
              <div
                key={index}
                className="flex gap-4 rounded px-2 hover:bg-white/[0.03]"
              >
                <span className="w-6 shrink-0 select-none text-right tabular-nums text-neutral-600">
                  {index + 1}
                </span>
                <span className="whitespace-pre text-neutral-200">
                  {tokens.map((token, idx) => (
                    <span
                      key={idx}
                      className={
                        token.tone ? TOKEN_CLASSES[token.tone] : undefined
                      }
                    >
                      {token.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>

          {panelOpen && (
            <div className="h-36 shrink-0 border-t border-white/[0.08] bg-[#181818] px-4 py-2.5 font-mono text-xs">
              <div className="mb-2 flex items-center gap-4 font-sans text-[10.5px] font-semibold uppercase tracking-wider">
                <span className="border-b border-[#007acc] pb-0.5 text-neutral-100">
                  Terminal
                </span>
                <span className="text-neutral-500">Problems (0)</span>
                <span className="text-neutral-500">Output</span>
              </div>
              <div className="space-y-1 text-[11.5px] text-neutral-400">
                <p>
                  <span className="text-emerald-400">karie@macbook</span>{" "}
                  karie-os % npx tsc --noEmit &amp;&amp; npm run lint
                </p>
                <p className="text-neutral-300">
                  ✓ TypeScript and ESLint passed with 0 errors
                </p>
              </div>
            </div>
          )}
        </div>

        {outlineOpen && (
          <aside className="hidden w-48 shrink-0 flex-col border-l border-white/[0.07] bg-[#252526] p-3 text-xs lg:flex">
            <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-neutral-400">
              Outline
            </p>
            <ul className="space-y-1 font-mono text-[11.5px]">
              {activeFile.symbols.map((symbol) => (
                <li
                  key={symbol}
                  className="truncate rounded px-2 py-1 text-neutral-300 hover:bg-white/[0.05]"
                >
                  {symbol}
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between bg-[#007acc] px-3 text-[11px] text-white">
        <span className="flex items-center gap-1.5">
          <GitBranch className="h-3 w-3" />
          <span>main</span>
        </span>
        <div className="flex items-center gap-3.5">
          <span className="hidden sm:inline">Spaces: 2</span>
          <span>UTF-8</span>
          <span>{activeFile.language}</span>
        </div>
      </div>
    </div>
  );
}
