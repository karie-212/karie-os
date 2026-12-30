"use client";

import { motion } from "framer-motion";
import {
  Bluetooth,
  Moon,
  Radio,
  Sun,
  Wifi,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { SoundCloudImageIcon } from "@/components/icons/AppIcons";
import { getWallpaper, WALLPAPERS } from "@/config/wallpapers";
import { cn } from "@/lib/cn";
import { useSystemPreferences } from "@/providers/system-preferences";
import { useWindowManager } from "@/providers/window-manager";

export function ControlCenter() {
  const {
    theme,
    toggleTheme,
    brightness,
    setBrightness,
    wallpaper,
    setWallpaper,
    wifi,
    toggleWifi,
    bluetooth,
    toggleBluetooth,
    focusMode,
    toggleFocusMode,
  } = useSystemPreferences();
  const { openWindow, closeMenu } = useWindowManager();
  const [airdropOn, setAirdropOn] = useState(true);

  const activeWallpaper = getWallpaper(wallpaper);

  return (
    <motion.div
      role="dialog"
      aria-label="Control Center"
      initial={{ opacity: 0, scale: 0.96, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -6 }}
      transition={{ duration: 0.14, ease: "easeOut" }}
      className="fixed right-3 top-9 z-[195] w-[320px] space-y-2.5 rounded-2xl border border-white/15 bg-neutral-900/82 p-3 text-white shadow-2xl shadow-black/50 backdrop-blur-2xl backdrop-saturate-150"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-2.5">
          <button
            type="button"
            onClick={toggleWifi}
            aria-pressed={wifi}
            className="flex items-center gap-2.5 text-left transition hover:opacity-90"
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                wifi ? "bg-[#0a84ff] text-white" : "bg-white/15 text-white/60"
              )}
            >
              <Wifi className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold leading-tight">
                Wi-Fi
              </span>
              <span className="block truncate text-[10.5px] text-white/55">
                {wifi ? "Karie-5G" : "Off"}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={toggleBluetooth}
            aria-pressed={bluetooth}
            className="flex items-center gap-2.5 text-left transition hover:opacity-90"
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                bluetooth
                  ? "bg-[#0a84ff] text-white"
                  : "bg-white/15 text-white/60"
              )}
            >
              <Bluetooth className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold leading-tight">
                Bluetooth
              </span>
              <span className="block truncate text-[10.5px] text-white/55">
                {bluetooth ? "On" : "Off"}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAirdropOn((prev) => !prev)}
            aria-pressed={airdropOn}
            className="flex items-center gap-2.5 text-left transition hover:opacity-90"
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                airdropOn
                  ? "bg-[#0a84ff] text-white"
                  : "bg-white/15 text-white/60"
              )}
            >
              <Radio className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold leading-tight">
                AirDrop
              </span>
              <span className="block truncate text-[10.5px] text-white/55">
                {airdropOn ? "Contacts Only" : "Receiving Off"}
              </span>
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={toggleFocusMode}
            aria-pressed={focusMode}
            className={cn(
              "flex flex-1 items-center gap-2.5 rounded-xl border p-2.5 text-left transition",
              focusMode
                ? "border-[#5e5ce6]/50 bg-[#5e5ce6]/25"
                : "border-white/10 bg-white/[0.06] hover:bg-white/[0.1]"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                focusMode
                  ? "bg-[#5e5ce6] text-white"
                  : "bg-white/15 text-white/75"
              )}
            >
              <Moon className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold leading-tight">
                Focus
              </span>
              <span className="block truncate text-[10.5px] text-white/55">
                {focusMode ? "Do Not Disturb" : "Off"}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            className="flex flex-1 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-2.5 text-left transition hover:bg-white/[0.1]"
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                theme === "dark"
                  ? "bg-white text-neutral-950"
                  : "bg-amber-400 text-neutral-950"
              )}
            >
              {theme === "dark" ? (
                <Moon className="h-3.5 w-3.5" strokeWidth={2.2} />
              ) : (
                <Sun className="h-3.5 w-3.5" strokeWidth={2.2} />
              )}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold leading-tight">
                Appearance
              </span>
              <span className="block truncate text-[10.5px] text-white/55">
                {theme === "dark" ? "Dark Mode" : "Light Mode"}
              </span>
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-white/85">Display</span>
          <span className="tabular-nums text-white/50">{brightness}%</span>
        </div>
        <div className="relative flex h-6 items-center overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-white"
            style={{ width: `${((brightness - 40) / 60) * 100}%` }}
          />
          <Sun
            className={cn(
              "pointer-events-none absolute left-2 h-3.5 w-3.5 transition-colors",
              brightness > 48 ? "text-neutral-700" : "text-white/75"
            )}
            strokeWidth={2.2}
          />
          <input
            type="range"
            min={40}
            max={100}
            value={brightness}
            aria-label="Display brightness"
            onChange={(event) => setBrightness(Number(event.target.value))}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-white/85">Wallpaper</span>
          <span className="text-white/50">{activeWallpaper.name}</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {WALLPAPERS.map((option) => {
            const active = option.id === wallpaper;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setWallpaper(option.id)}
                aria-label={`Set wallpaper to ${option.name}`}
                aria-pressed={active}
                className={cn(
                  "relative h-10 overflow-hidden rounded-lg transition",
                  active
                    ? "ring-2 ring-[#0a84ff] ring-offset-1 ring-offset-neutral-900"
                    : "ring-1 ring-white/15 hover:ring-white/40"
                )}
                style={{ background: option.background }}
              >
                {option.image && (
                  <Image
                    src={option.image}
                    alt={option.name}
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          closeMenu();
          openWindow("soundcloud");
        }}
        className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-2.5 text-left transition hover:bg-white/[0.1]"
      >
        <div className="h-8 w-8 shrink-0">
          <SoundCloudImageIcon />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-semibold leading-tight text-white">
            SoundCloud Playlist
          </p>
          <p className="truncate text-[10.5px] text-white/55">
            Open dark player
          </p>
        </div>
      </button>
    </motion.div>
  );
}
