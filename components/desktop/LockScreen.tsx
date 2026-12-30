"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BatteryFull, Wifi, WifiOff } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { getWallpaper } from "@/config/wallpapers";
import { useClock } from "@/hooks/use-clock";
import { useToday } from "@/hooks/use-today";
import { useSystemPreferences } from "@/providers/system-preferences";
import { useWindowManager } from "@/providers/window-manager";

function LockScreenView() {
  const time = useClock();
  const today = useToday();
  const { wallpaper, wifi } = useSystemPreferences();
  const { unlockScreen } = useWindowManager();
  const [password, setPassword] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const activeWallpaper = getWallpaper(wallpaper);
  const fullDate = today
    ? new Date(today.year, today.month, today.today).toLocaleDateString(
        "en-US",
        { weekday: "long", month: "long", day: "numeric" }
      )
    : "";

  useEffect(() => {
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        unlockScreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [unlockScreen]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    unlockScreen();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Lock Screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      onClick={() => inputRef.current?.focus()}
      className="fixed inset-0 z-[950] flex select-none flex-col items-center justify-between overflow-hidden px-6 pb-11 pt-14 text-white sm:pb-12 sm:pt-16"
      style={{ background: activeWallpaper.background }}
    >
      {activeWallpaper.image && (
        <Image
          src={activeWallpaper.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover object-center"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/35"
      />

      <div className="fixed right-4 top-2.5 z-20 flex items-center gap-2.5 text-[11px] font-medium text-white/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
        <span className="tracking-wide">ABC</span>
        {wifi ? (
          <Wifi className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        ) : (
          <WifiOff
            className="h-3.5 w-3.5 text-white/50"
            strokeWidth={2}
            aria-hidden="true"
          />
        )}
        <span className="flex items-center gap-1 tabular-nums">
          <span>100%</span>
          <BatteryFull className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.04 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <p className="text-[20px] font-semibold tracking-tight text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)] sm:text-[22px]">
          {fullDate}
        </p>
        <p className="mt-0.5 text-[84px] font-bold leading-[0.95] tracking-[-0.03em] tabular-nums text-white/90 drop-shadow-[0_4px_24px_rgba(0,0,0,0.28)] sm:text-[104px]">
          {time}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.06 }}
        className="relative z-10 flex flex-col items-center"
      >
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            unlockScreen();
          }}
          aria-label="Unlock as Karie"
          className="relative h-12 w-12 overflow-hidden rounded-full shadow-xl ring-1 ring-white/25 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Image
            src="/tran-thai-kiet.jpg"
            alt="Karie"
            fill
            sizes="48px"
            className="object-cover"
          />
        </button>

        <p className="mt-2.5 text-[14px] font-semibold tracking-tight text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
          Karie
        </p>

        <form
          onSubmit={handleSubmit}
          onClick={(event) => event.stopPropagation()}
          className="mt-2.5 flex h-[30px] w-[178px] items-center rounded-full bg-white/20 pl-3 pr-1 shadow-lg ring-1 ring-white/25 backdrop-blur-xl transition focus-within:bg-white/25 focus-within:ring-white/40"
        >
          <input
            ref={inputRef}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter Password"
            aria-label="Enter Password"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-[12px] text-white placeholder:text-white/65 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Unlock"
            className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-white/40 text-white/90 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowRight className="h-3 w-3" strokeWidth={2.2} />
          </button>
        </form>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            unlockScreen();
          }}
          className="mt-2.5 text-[11px] font-medium text-white/75 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] transition hover:text-white"
        >
          Touch ID or Enter Password
        </button>
      </motion.div>
    </motion.div>
  );
}

export function LockScreen() {
  const { locked } = useWindowManager();

  return <AnimatePresence>{locked && <LockScreenView />}</AnimatePresence>;
}
