"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, X } from "lucide-react";
import { useEffect } from "react";
import { APPS } from "@/config/apps";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { cn } from "@/lib/cn";
import { useWindowManager } from "@/providers/window-manager";
import type { WindowId } from "@/types/app";

const QUICK_LAUNCH: WindowId[] = ["about", "work", "vscode", "soundcloud"];

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function MissionControl() {
  const {
    openWindows,
    isMinimized,
    focusedWindow,
    openWindow,
    closeWindow,
    closeTopmostWindow,
    minimizeTopmostWindow,
    missionControlOpen,
    closeMissionControl,
    toggleMissionControl,
    lockScreen,
    locked,
    restarting,
  } = useWindowManager();

  useEscapeKey(missionControlOpen && !locked && !restarting, closeMissionControl);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (locked || restarting) return;

      if (event.ctrlKey && event.key === "ArrowUp") {
        event.preventDefault();
        toggleMissionControl();
        return;
      }

      if (
        (event.ctrlKey && event.metaKey && event.key.toLowerCase() === "q") ||
        (event.altKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === "l")
      ) {
        if (!isTypingTarget(event.target)) {
          event.preventDefault();
          lockScreen();
        }
        return;
      }

      if (isTypingTarget(event.target) || missionControlOpen) return;

      if (event.altKey && !event.ctrlKey && !event.metaKey) {
        const key = event.key.toLowerCase();
        if (key === "m") {
          event.preventDefault();
          minimizeTopmostWindow();
        } else if (key === "w") {
          event.preventDefault();
          closeTopmostWindow();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    locked,
    restarting,
    missionControlOpen,
    toggleMissionControl,
    lockScreen,
    minimizeTopmostWindow,
    closeTopmostWindow,
  ]);

  const handleCloseAll = () => {
    openWindows.forEach((id) => closeWindow(id));
    closeMissionControl();
  };

  return (
    <AnimatePresence>
      {missionControlOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mission Control"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeMissionControl}
          className="fixed inset-0 z-[220] flex flex-col bg-black/50 px-6 pb-10 pt-12 text-white backdrop-blur-2xl"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 border-b border-white/10 pb-4"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop 1</span>
              </span>
              <span className="text-xs text-white/55">
                {openWindows.length}{" "}
                {openWindows.length === 1 ? "window" : "windows"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {openWindows.length > 0 && (
                <button
                  type="button"
                  onClick={handleCloseAll}
                  className="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  Close All
                </button>
              )}
              <button
                type="button"
                onClick={closeMissionControl}
                className="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                Done
              </button>
            </div>
          </div>

          <div className="thin-scrollbar mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-center overflow-y-auto py-8">
            {openWindows.length === 0 ? (
              <div
                onClick={(event) => event.stopPropagation()}
                className="mx-auto max-w-md rounded-2xl border border-white/15 bg-neutral-900/75 p-6 text-center shadow-2xl"
              >
                <p className="text-sm font-semibold text-white">
                  No Open Windows
                </p>
                <p className="mt-1 text-xs text-white/55">
                  Launch an app below or click anywhere to return to the
                  desktop.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {QUICK_LAUNCH.map((id) => {
                    const app = APPS[id];
                    const Icon = app.Icon;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => openWindow(id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/15"
                      >
                        <span className="h-4 w-4">
                          <Icon />
                        </span>
                        <span>{app.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {openWindows.map((id) => {
                  const app = APPS[id];
                  const Icon = app.Icon;
                  const isDark = app.chrome === "dark";
                  const minimized = isMinimized(id);
                  const focused = focusedWindow === id;

                  return (
                    <motion.div
                      key={id}
                      layout
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.16 }}
                      onClick={(event) => event.stopPropagation()}
                      className="group relative flex flex-col gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => openWindow(id)}
                        className={cn(
                          "relative flex h-44 flex-col overflow-hidden rounded-xl border text-left shadow-2xl transition duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a84ff]",
                          focused
                            ? "border-[#0a84ff] ring-2 ring-[#0a84ff]/70"
                            : "border-white/15 hover:border-[#0a84ff]/80 hover:ring-2 hover:ring-[#0a84ff]/50",
                          isDark ? "bg-[#16161a]" : "bg-[#f5f3ee] text-neutral-900"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-7 shrink-0 items-center justify-between border-b px-3",
                            isDark
                              ? "border-white/10 bg-[#1f1f22]"
                              : "border-black/10 bg-[#e4e0d5]"
                          )}
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                          </div>
                          <span
                            className={cn(
                              "truncate text-[10px] font-semibold tracking-wider",
                              isDark ? "text-neutral-400" : "text-neutral-500"
                            )}
                          >
                            {app.title}
                          </span>
                          <span className="w-8" />
                        </div>

                        <div className="flex flex-1 flex-col items-center justify-center gap-2.5 p-4">
                          <div className="h-12 w-12 drop-shadow-md">
                            <Icon />
                          </div>
                          {minimized && (
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-medium",
                                isDark
                                  ? "bg-white/10 text-neutral-300"
                                  : "bg-black/10 text-neutral-600"
                              )}
                            >
                              Minimized
                            </span>
                          )}
                        </div>
                      </button>

                      <button
                        type="button"
                        aria-label={`Close ${app.shortLabel}`}
                        onClick={() => closeWindow(id)}
                        className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-neutral-900/90 text-white/80 opacity-0 shadow-lg transition hover:bg-[#ff5f57] hover:text-white group-hover:opacity-100 focus-visible:opacity-100"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>

                      <p className="text-center text-xs font-medium text-white/85">
                        {app.shortLabel}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          <p className="text-center text-[11px] text-white/45">
            ⌃↑ Mission Control · ⌘K Spotlight · ⌥M Minimize · ⌥W Close · Esc
            Exit
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
