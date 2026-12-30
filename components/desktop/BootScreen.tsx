"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";
import { IconImage } from "@/components/icons/IconImage";
import { STORAGE_KEYS } from "@/lib/constants";
import { useWindowManager } from "@/providers/window-manager";

const bootListeners = new Set<() => void>();
let sessionBootedCache: boolean | null = null;

function getSessionBootedSnapshot(): boolean {
  if (sessionBootedCache === null) {
    try {
      sessionBootedCache =
        window.sessionStorage.getItem(STORAGE_KEYS.BOOTED) === "1";
    } catch {
      sessionBootedCache = true;
    }
  }
  return sessionBootedCache;
}

function getSessionBootedServerSnapshot(): boolean {
  return true;
}

function subscribeBoot(callback: () => void) {
  bootListeners.add(callback);
  return () => bootListeners.delete(callback);
}

function markSessionBooted() {
  sessionBootedCache = true;
  try {
    window.sessionStorage.setItem(STORAGE_KEYS.BOOTED, "1");
  } catch {
    // Ignore storage write failures in restricted browsing modes.
  }
  bootListeners.forEach((listener) => listener());
}

interface BootOverlayProps {
  duration: number;
  fadeIn?: boolean;
  onComplete: () => void;
}

function BootOverlay({ duration, fadeIn = false, onComplete }: BootOverlayProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!reducedMotion) return;
    const timer = window.setTimeout(onComplete, 250);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Starting Karie OS"
      initial={{ opacity: fadeIn ? 0 : 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-0 z-[980] flex select-none flex-col items-center justify-center bg-black text-white"
    >
      <div className="h-16 w-16 invert">
        <IconImage src="/apple-logo.png" alt="Apple" sizes="64px" />
      </div>

      <div className="mt-12 h-[5px] w-48 overflow-hidden rounded-full bg-white/20">
        {reducedMotion ? (
          <div className="h-full w-full rounded-full bg-white" />
        ) : (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 0.28, 0.56, 0.84, 1] }}
            transition={{
              duration,
              times: [0, 0.22, 0.52, 0.8, 1],
              ease: "easeInOut",
            }}
            onAnimationComplete={onComplete}
            style={{ transformOrigin: "left center" }}
            className="h-full w-full rounded-full bg-white"
          />
        )}
      </div>
    </motion.div>
  );
}

export function BootScreen() {
  const sessionBooted = useSyncExternalStore(
    subscribeBoot,
    getSessionBootedSnapshot,
    getSessionBootedServerSnapshot
  );
  const { restarting, finishRestart } = useWindowManager();

  const isInitialBoot = !sessionBooted && !restarting;
  const visible = restarting || isInitialBoot;

  return (
    <AnimatePresence>
      {visible && (
        <BootOverlay
          key={restarting ? "restart" : "initial"}
          duration={restarting ? 2 : 1.6}
          fadeIn={restarting}
          onComplete={restarting ? finishRestart : markSessionBooted}
        />
      )}
    </AnimatePresence>
  );
}
