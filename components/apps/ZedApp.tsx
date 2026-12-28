"use client";

import { ChevronRight, GitBranch, PanelBottom, PanelLeft } from "lucide-react";
import { useState } from "react";
import {
  TitlebarIconButton,
  WindowTitlebarActions,
} from "@/components/window/DesktopWindow";
import { cn } from "@/lib/cn";

interface ZedFile {
  path: string;
  segments: string[];
  language: string;
  lines: string[];
}

const ZED_FILES: ZedFile[] = [
  {
    path: "app/page.tsx",
    segments: ["app", "page.tsx"],
    language: "TSX",
    lines: [
      'import { DesktopHero } from "@/components/desktop/DesktopHero";',
      'import { Dock } from "@/components/desktop/Dock";',
      'import { MenuBar } from "@/components/desktop/MenuBar";',
      'import { WindowsLayer } from "@/components/window/WindowsLayer";',
      "",
      "export default function Home() {",
      "  return (",
      '    <main className="relative isolate h-dvh w-full overflow-hidden">',
      "      <MenuBar />",
      "      <DesktopHero />",
      "      <Dock />",
      "      <WindowsLayer />",
      "    </main>",
      "  );",
      "}",
    ],
  },
  {
    path: "components/window/WindowFrame.tsx",
    segments: ["components", "window", "WindowFrame.tsx"],
    language: "TSX",
    lines: [
      '"use client";',
      "",
      'import { useMediaQuery } from "@/hooks/use-media-query";',
      'import { useWindowManager } from "@/providers/window-manager";',
      "",
      "export function WindowFrame({ app, children }: WindowFrameProps) {",
      '  const isDesktop = useMediaQuery("(min-width: 768px)");',
      "  const { isOpen, closeWindow, focusWindow, zIndexOf } = useWindowManager();",
      "  const open = isOpen(app.id);",
      "",
      "  return isDesktop",
      "    ? <DesktopWindow app={app} open={open} zIndex={zIndexOf(app.id)}>{children}</DesktopWindow>",
      "    : <MobileSheet app={app} open={open} zIndex={zIndexOf(app.id)}>{children}</MobileSheet>;",
      "}",
    ],
  },
  {
    path: "providers/window-manager.tsx",
    segments: ["providers", "window-manager.tsx"],
    language: "TSX",
    lines: [
      '"use client";',
      "",
      'import { createContext, useCallback, useState } from "react";',
      'import type { WindowId } from "@/types/app";',
      "",
      "export function WindowManagerProvider({ children }: { children: ReactNode }) {",
      "  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);",
      "",
      "  const openWindow = useCallback((id: WindowId) => {",
      "    setOpenWindows((prev) => [...prev.filter((w) => w !== id), id]);",
      "  }, []);",
      "",
      "  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;",
      "}",
    ],
  },
];

export function ZedApp() {
  const [activePath, setActivePath] = useState(ZED_FILES[0].path);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);

  const activeFile =
    ZED_FILES.find((file) => file.path === activePath) ?? ZED_FILES[0];

  return (
    <div className="flex h-full flex-col bg-[#1b1d23] text-neutral-200">
      <WindowTitlebarActions>
        <TitlebarIconButton
          label="Toggle Project Panel"
          active={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <PanelLeft className="h-3.5 w-3.5" />
        </TitlebarIconButton>
        <TitlebarIconButton
          label="Toggle Diagnostics Panel"
          active={panelOpen}
          onClick={() => setPanelOpen((open) => !open)}
        >
          <PanelBottom className="h-3.5 w-3.5" />
        </TitlebarIconButton>
      </WindowTitlebarActions>

      <div className="flex h-9 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#17191e] px-3.5 text-xs text-neutral-400">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="text-neutral-300">karie-os</span>
          {activeFile.segments.map((segment, index) => (
            <span key={segment} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 text-neutral-600" />
              <span
                className={
                  index === activeFile.segments.length - 1
                    ? "text-neutral-100"
                    : "text-neutral-400"
                }
              >
                {segment}
              </span>
            </span>
          ))}
        </div>

        <span className="hidden text-[11px] text-neutral-500 sm:inline">
          {activeFile.language}
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        {sidebarOpen && (
          <aside className="hidden w-52 shrink-0 flex-col border-r border-white/[0.08] bg-[#17191e] p-2.5 text-xs sm:flex">
            <p className="mb-1.5 px-2 text-[10.5px] font-medium uppercase tracking-wider text-neutral-500">
              Project
            </p>
            <ul className="space-y-0.5">
              {ZED_FILES.map((file) => {
                const active = file.path === activeFile.path;
                return (
                  <li key={file.path}>
                    <button
                      type="button"
                      onClick={() => setActivePath(file.path)}
                      className={cn(
                        "w-full truncate rounded-md px-2 py-1.5 text-left transition",
                        active
                          ? "bg-white/[0.09] text-neutral-100"
                          : "text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200"
                      )}
                    >
                      {file.path}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="thin-scrollbar flex-1 overflow-auto px-2 py-3 font-mono text-xs leading-6">
            {activeFile.lines.map((line, index) => (
              <div
                key={index}
                className="flex gap-4 rounded px-2 hover:bg-white/[0.03]"
              >
                <span className="w-6 shrink-0 select-none text-right tabular-nums text-neutral-600">
                  {index + 1}
                </span>
                <span className="whitespace-pre text-neutral-200">{line}</span>
              </div>
            ))}
          </div>

          {panelOpen && (
            <div className="h-32 shrink-0 border-t border-white/[0.08] bg-[#17191e] px-4 py-2.5 font-mono text-xs">
              <p className="mb-1.5 font-sans text-[10.5px] font-semibold uppercase tracking-wider text-neutral-500">
                Diagnostics
              </p>
              <p className="text-[11.5px] text-emerald-400">
                0 errors · 0 warnings across {activeFile.path}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-white/[0.08] bg-[#17191e] px-3 text-[11px] text-neutral-400">
        <span className="flex items-center gap-1.5">
          <GitBranch className="h-3 w-3" />
          <span>main</span>
        </span>
        <div className="flex items-center gap-3">
          <span>UTF-8</span>
          <span>{activeFile.language}</span>
        </div>
      </div>
    </div>
  );
}
