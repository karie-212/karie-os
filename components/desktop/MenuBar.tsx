"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BatteryFull,
  Check,
  Moon,
  Search,
  SlidersHorizontal,
  Wifi,
  WifiOff,
} from "lucide-react";
import Link from "next/link";
import { ControlCenter } from "@/components/desktop/ControlCenter";
import { NotificationCenter } from "@/components/desktop/NotificationCenter";
import { IconImage } from "@/components/icons/IconImage";
import { APPS, MENUBAR_APPS } from "@/config/apps";
import { useClock } from "@/hooks/use-clock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { resetIconPositions } from "@/hooks/use-icon-positions";
import { useToday } from "@/hooks/use-today";
import { cn } from "@/lib/cn";
import { useSystemPreferences } from "@/providers/system-preferences";
import { useToast } from "@/providers/toast-provider";
import { useWindowManager } from "@/providers/window-manager";

export function MenuBar() {
  const time = useClock();
  const today = useToday();
  const {
    openWindow,
    focusedWindow,
    activeMenu,
    toggleMenu,
    closeMenu,
    useStacks,
    toggleStacks,
    sortMode,
    setSortMode,
    spotlightOpen,
    toggleSpotlight,
    lockScreen,
    openMissionControl,
  } = useWindowManager();
  const activeAppName = focusedWindow ? APPS[focusedWindow].shortLabel : "KARIE";
  const { showToast } = useToast();
  const { wifi, focusMode } = useSystemPreferences();

  useEscapeKey(activeMenu !== null, closeMenu);

  const handleCleanUp = () => {
    closeMenu();
    resetIconPositions();
    showToast("Desktop cleaned up");
  };

  const handleSort = (mode: "default" | "name") => {
    closeMenu();
    setSortMode(mode);
    resetIconPositions();
    showToast(mode === "name" ? "Sorted by name" : "Sorted by default order");
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[190] hidden h-8 items-center justify-between border-b border-white/10 bg-neutral-950/45 px-3 text-white backdrop-blur-2xl backdrop-saturate-150 md:flex">
        <div className="flex items-center gap-1">
          <div className="relative">
            <button
              onClick={() => toggleMenu("apple")}
              aria-label="System menu"
              aria-expanded={activeMenu === "apple"}
              className={cn(
                "flex h-6 items-center rounded px-2 opacity-90 transition hover:bg-white/15 hover:opacity-100",
                activeMenu === "apple" && "bg-white/15 opacity-100"
              )}
            >
              <div className="h-3.5 w-3.5 invert">
                <IconImage src="/apple-logo.png" alt="System menu" sizes="16px" />
              </div>
            </button>

            <AnimatePresence>
              {activeMenu === "apple" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.12 }}
                  className="absolute left-0 top-7 w-56 overflow-hidden rounded-xl border border-white/15 bg-neutral-900/90 p-1 shadow-2xl backdrop-blur-2xl"
                >
                  <button
                    onClick={() => openWindow("about")}
                    className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                  >
                    About Karie
                  </button>
                  <button
                    onClick={() => openWindow("contact")}
                    className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                  >
                    Contact Karie…
                  </button>
                  <div className="my-1 h-px bg-white/10" />
                  <Link
                    href="/privacy"
                    onClick={closeMenu}
                    className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    onClick={closeMenu}
                    className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                  >
                    Terms of Service
                  </Link>
                  <div className="my-1 h-px bg-white/10" />
                  <button
                    onClick={lockScreen}
                    className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                  >
                    <span>Lock Screen</span>
                    <span className="text-[11px] opacity-60">⌃⌘Q</span>
                  </button>
                  <button
                    onClick={lockScreen}
                    className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                  >
                    Sleep
                  </button>
                  <button
                    onClick={() => {
                      closeMenu();
                      showToast("Nice try - nothing to restart here");
                    }}
                    className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                  >
                    Restart…
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="px-2 text-[13px] font-semibold tracking-tight text-white">
            {activeAppName}
          </span>

          <nav className="flex items-center gap-0.5">
            {MENUBAR_APPS.map((app) => (
              <button
                key={app.id}
                onClick={() => openWindow(app.id)}
                className="rounded px-2 py-0.5 text-[13px] font-normal text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                {app.shortLabel}
              </button>
            ))}

            <div className="relative">
              <button
                onClick={() => toggleMenu("view")}
                aria-expanded={activeMenu === "view"}
                className={cn(
                  "rounded px-2 py-0.5 text-[13px] font-normal text-white/85 transition hover:bg-white/15 hover:text-white",
                  activeMenu === "view" && "bg-white/15 text-white"
                )}
              >
                View
              </button>

              <AnimatePresence>
                {activeMenu === "view" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -4 }}
                    transition={{ duration: 0.12 }}
                    className="absolute left-0 top-7 w-52 overflow-hidden rounded-xl border border-white/15 bg-neutral-900/90 p-1 shadow-2xl backdrop-blur-2xl"
                  >
                    <button
                      onClick={() => {
                        closeMenu();
                        toggleStacks();
                      }}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                    >
                      <span>Use Stacks</span>
                      {useStacks && (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      )}
                    </button>
                    <button
                      onClick={handleCleanUp}
                      className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                    >
                      Clean Up
                    </button>
                    <div className="my-1 h-px bg-white/10" />
                    <button
                      onClick={() => handleSort("name")}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                    >
                      <span>Sort By Name</span>
                      {sortMode === "name" && (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      )}
                    </button>
                    <button
                      onClick={() => handleSort("default")}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                    >
                      <span>Default Order</span>
                      {sortMode === "default" && (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      )}
                    </button>
                    <div className="my-1 h-px bg-white/10" />
                    <button
                      onClick={openMissionControl}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
                    >
                      <span>Mission Control</span>
                      <span className="text-[11px] opacity-60">⌃↑</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-3 text-[12.5px] text-white/85">
          <span className="flex items-center gap-1.5 text-[12px] text-white/75">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>Available for projects</span>
          </span>

          <div className="flex items-center gap-1.5 text-white/85">
            {focusMode && (
              <span
                title="Do Not Disturb active"
                aria-label="Do Not Disturb active"
                className="flex h-6 w-6 items-center justify-center rounded text-[#a5a3ff]"
              >
                <Moon className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            )}
            <BatteryFull className="mx-0.5 h-4 w-4" strokeWidth={1.8} />
            {wifi ? (
              <Wifi className="mx-0.5 h-3.5 w-3.5" strokeWidth={2} />
            ) : (
              <WifiOff
                className="mx-0.5 h-3.5 w-3.5 text-white/40"
                strokeWidth={2}
              />
            )}
            <button
              onClick={toggleSpotlight}
              aria-label="Spotlight Search"
              aria-expanded={spotlightOpen}
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded transition hover:bg-white/15",
                spotlightOpen && "bg-white/15"
              )}
            >
              <Search className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
            <button
              onClick={() => toggleMenu("control-center")}
              aria-label="Control Center"
              aria-expanded={activeMenu === "control-center"}
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded transition hover:bg-white/15",
                activeMenu === "control-center" && "bg-white/15"
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.9} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleMenu("notifications")}
            aria-label="Notification Center"
            aria-expanded={activeMenu === "notifications"}
            className={cn(
              "flex h-6 items-center gap-1.5 rounded px-2 font-medium tabular-nums text-white/95 transition hover:bg-white/15",
              activeMenu === "notifications" && "bg-white/15"
            )}
          >
            {today && <span>{`${today.dayName} ${today.monthDay}`}</span>}
            <span>{time}</span>
          </button>
        </div>
      </div>

      {activeMenu !== null && (
        <button
          aria-label="Close menu"
          onClick={closeMenu}
          className="fixed inset-0 z-[185] cursor-default"
        />
      )}

      <AnimatePresence>
        {activeMenu === "control-center" && <ControlCenter />}
        {activeMenu === "notifications" && <NotificationCenter />}
      </AnimatePresence>
    </>
  );
}
