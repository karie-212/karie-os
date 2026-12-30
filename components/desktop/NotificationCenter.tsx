"use client";

import { motion } from "framer-motion";
import { Bell, Calendar, Command, Mail, Moon, Music2, X } from "lucide-react";
import { useState } from "react";
import { getWallpaper } from "@/config/wallpapers";
import { useClock } from "@/hooks/use-clock";
import { useToday } from "@/hooks/use-today";
import { useSystemPreferences } from "@/providers/system-preferences";
import { useWindowManager } from "@/providers/window-manager";
import type { WindowId } from "@/types/app";

interface NotificationEntry {
  id: string;
  app: string;
  time: string;
  title: string;
  body: string;
  icon: "mail" | "music" | "command";
  action: { type: "window"; windowId: WindowId } | { type: "spotlight" };
}

const INITIAL_NOTIFICATIONS: NotificationEntry[] = [
  {
    id: "availability",
    app: "Contact",
    time: "now",
    title: "Available for backend projects",
    body: "Open Contact to reach Karie via email, GitHub, or social links.",
    icon: "mail",
    action: { type: "window", windowId: "contact" },
  },
  {
    id: "soundcloud-ready",
    app: "SoundCloud",
    time: "2m ago",
    title: "Playlist ready",
    body: "Dark player with waveform seek and background playback when minimized.",
    icon: "music",
    action: { type: "window", windowId: "soundcloud" },
  },
  {
    id: "spotlight-tip",
    app: "Spotlight",
    time: "5m ago",
    title: "Quick navigation",
    body: "Press ⌘K anytime to jump to any app, action, or external link.",
    icon: "command",
    action: { type: "spotlight" },
  },
];

export function NotificationCenter() {
  const today = useToday();
  const time = useClock();
  const { openWindow, openSpotlight, closeMenu, openWindows } =
    useWindowManager();
  const { focusMode, theme, wallpaper } = useSystemPreferences();
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const visibleNotifications = INITIAL_NOTIFICATIONS.filter(
    (item) => !dismissedIds.includes(item.id)
  );

  const fullDate = today
    ? new Date(today.year, today.month, today.today).toLocaleDateString(
        "en-US",
        { weekday: "long", month: "long", day: "numeric" }
      )
    : "";

  const handleActivate = (entry: NotificationEntry) => {
    closeMenu();
    if (entry.action.type === "window") {
      openWindow(entry.action.windowId);
    } else {
      openSpotlight();
    }
  };

  return (
    <motion.aside
      role="dialog"
      aria-label="Notification Center"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="thin-scrollbar fixed bottom-4 right-3 top-10 z-[195] flex w-[min(340px,calc(100vw-1.5rem))] flex-col gap-3 overflow-y-auto pr-0.5 text-white"
    >
      {focusMode && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#5e5ce6]/35 bg-[#5e5ce6]/20 px-3.5 py-2.5 text-xs text-white/90 shadow-lg backdrop-blur-2xl">
          <Moon className="h-3.5 w-3.5 shrink-0 text-[#a5a3ff]" />
          <span className="font-medium">Do Not Disturb is active</span>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold tracking-tight text-white/85 drop-shadow-sm">
            Notifications
          </span>
          {visibleNotifications.length > 0 ? (
            <button
              type="button"
              onClick={() =>
                setDismissedIds(INITIAL_NOTIFICATIONS.map((item) => item.id))
              }
              className="rounded-full bg-neutral-900/65 px-2 py-0.5 text-[11px] font-medium text-white/75 ring-1 ring-white/15 backdrop-blur-xl transition hover:bg-neutral-900/85 hover:text-white"
            >
              Clear All
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDismissedIds([])}
              className="rounded-full bg-neutral-900/65 px-2 py-0.5 text-[11px] font-medium text-white/75 ring-1 ring-white/15 backdrop-blur-xl transition hover:bg-neutral-900/85 hover:text-white"
            >
              Restore
            </button>
          )}
        </div>

        {visibleNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-neutral-900/75 px-4 py-7 text-center shadow-xl backdrop-blur-2xl">
            <Bell className="h-5 w-5 text-white/35" />
            <p className="mt-2 text-xs font-medium text-white/70">
              No Notifications
            </p>
          </div>
        ) : (
          visibleNotifications.map((entry) => (
            <div
              key={entry.id}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/80 shadow-xl backdrop-blur-2xl transition hover:bg-neutral-900/90"
            >
              <button
                type="button"
                onClick={() => handleActivate(entry)}
                className="flex w-full items-start gap-3 p-3 text-left"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white/90">
                  {entry.icon === "mail" ? (
                    <Mail className="h-4 w-4" />
                  ) : entry.icon === "music" ? (
                    <Music2 className="h-4 w-4 text-[#ff6a1f]" />
                  ) : (
                    <Command className="h-4 w-4" />
                  )}
                </span>
                <span className="min-w-0 flex-1 pr-4">
                  <span className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-white/65">
                      {entry.app}
                    </span>
                    <span className="text-white/40">{entry.time}</span>
                  </span>
                  <span className="mt-0.5 block text-[12.5px] font-semibold leading-snug text-white">
                    {entry.title}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] leading-relaxed text-white/65">
                    {entry.body}
                  </span>
                </span>
              </button>

              <button
                type="button"
                aria-label={`Dismiss ${entry.title}`}
                onClick={() =>
                  setDismissedIds((prev) => [...prev, entry.id])
                }
                className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white/60 opacity-0 transition hover:bg-white/20 hover:text-white group-hover:opacity-100 focus-visible:opacity-100"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          closeMenu();
          openWindow("calendar");
        }}
        className="flex items-center justify-between rounded-2xl border border-white/15 bg-neutral-900/78 p-3.5 text-left shadow-xl backdrop-blur-2xl transition hover:bg-neutral-900/90"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#ff453a]">
            Today
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">{fullDate}</p>
          <p className="mt-0.5 text-xs tabular-nums text-white/55">{time}</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/80">
          <Calendar className="h-4 w-4" />
        </span>
      </button>

      <div className="rounded-2xl border border-white/15 bg-neutral-900/78 p-3.5 shadow-xl backdrop-blur-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
          Session
        </p>
        <div className="mt-2 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-white/55">Open windows</span>
            <span className="font-medium tabular-nums text-white/90">
              {openWindows.length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/55">Appearance</span>
            <span className="font-medium capitalize text-white/90">
              {theme}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/55">Wallpaper</span>
            <span className="font-medium text-white/90">
              {getWallpaper(wallpaper).name}
            </span>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
