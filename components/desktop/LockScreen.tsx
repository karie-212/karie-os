"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lock } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { getWallpaper } from "@/config/wallpapers";
import { useClock } from "@/hooks/use-clock";
import { useToday } from "@/hooks/use-today";
import { useSystemPreferences } from "@/providers/system-preferences";
import { useWindowManager } from "@/providers/window-manager";

function LockScreenView() {
  const time = useClock();
  const today = useToday();
  const { wallpaper } = useSystemPreferences();
  const { unlockScreen } = useWindowManager();
  const armedRef = useRef(false);

  const activeWallpaper = getWallpaper(wallpaper);
  const fullDate = today
    ? new Date(today.year, today.month, today.today).toLocaleDateString(
        "en-US",
        { weekday: "long", month: "long", day: "numeric" }
      )
    : "";

  useEffect(() => {
    const timer = window.setTimeout(() => {
      armedRef.current = true;
    }, 250);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!armedRef.current) return;
      event.preventDefault();
      unlockScreen();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [unlockScreen]);

  const handleUnlock = () => {
    if (!armedRef.current) return;
    unlockScreen();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Lock Screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      onClick={handleUnlock}
      className="fixed inset-0 z-[950] flex cursor-pointer select-none flex-col items-center justify-between overflow-hidden px-6 py-16 text-white"
      style={{ background: activeWallpaper.background }}
    >
      {activeWallpaper.image && (
        <Image
          src={activeWallpaper.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none scale-105 object-cover object-center blur-md"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55"
      />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <p className="text-lg font-medium tracking-tight text-white/85 drop-shadow-sm sm:text-xl">
          {fullDate}
        </p>
        <p className="mt-1 text-[72px] font-semibold leading-none tracking-tight tabular-nums text-white/95 drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:text-[88px]">
          {time}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.08 }}
        className="relative z-10 flex flex-col items-center gap-3"
      >
        <div className="relative h-14 w-14 overflow-hidden rounded-full shadow-2xl ring-2 ring-white/30">
          <Image
            src="/tran-thai-kiet.jpg"
            alt="Karie"
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold tracking-tight text-white drop-shadow-sm">
            Karie
          </p>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              unlockScreen();
            }}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-xl transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>Click or press any key to unlock</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function LockScreen() {
  const { locked } = useWindowManager();

  return <AnimatePresence>{locked && <LockScreenView />}</AnimatePresence>;
}
