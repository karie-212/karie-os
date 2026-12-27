"use client";

import { AnimatePresence, motion, useDragControls } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { WINDOW_SPRING } from "@/lib/constants";
import type { AppDefinition } from "@/types/app";

interface DesktopWindowProps {
  app: AppDefinition;
  open: boolean;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
  children: ReactNode;
}

export function DesktopWindow({
  app,
  open,
  zIndex,
  onClose,
  onFocus,
  children,
}: DesktopWindowProps) {
  const dragControls = useDragControls();
  const isDark = app.chrome === "dark";
  const { width, height, offsetX, offsetY } = app.geometry;
  const clampedWidth = `min(${width}px, calc(100vw - 2rem))`;
  const clampedHeight = `min(${height}px, 85vh)`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label={app.title}
          drag
          dragControls={dragControls}
          dragListener={false}
          dragMomentum={false}
          dragElastic={0}
          onPointerDown={onFocus}
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 10 }}
          transition={WINDOW_SPRING}
          style={{
            position: "fixed",
            width: clampedWidth,
            height: clampedHeight,
            left: `clamp(1rem, calc(50vw - ${width / 2}px + ${offsetX}px), calc(100vw - 1rem - ${clampedWidth}))`,
            top: `clamp(3rem, calc(50vh - ${height / 2}px + ${offsetY}px), calc(100vh - 1rem - ${clampedHeight}))`,
            zIndex,
          }}
          className={cn(
            "flex flex-col overflow-hidden rounded-xl border shadow-2xl shadow-black/30",
            isDark
              ? "border-white/15 bg-[#141417] text-neutral-100"
              : "border-black/10 bg-white dark:border-white/10 dark:bg-neutral-900"
          )}
        >
          <div
            onPointerDown={(event) => {
              onFocus();
              dragControls.start(event);
            }}
            className={cn(
              "relative flex h-10 shrink-0 cursor-default items-center border-b px-4",
              isDark
                ? "border-white/10 bg-[#1f1f22]"
                : "border-black/10 bg-[#e4e0d5] dark:border-white/10 dark:bg-[#33312c]"
            )}
          >
            <div className="flex items-center gap-2">
              <button
                aria-label="Close window"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={onClose}
                className="h-3 w-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10 transition hover:brightness-90"
              />
              <span className="h-3 w-3 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
              <span className="h-3 w-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
            </div>
            <span
              className={cn(
                "pointer-events-none absolute left-1/2 -translate-x-1/2 text-[11px] font-semibold tracking-wider",
                isDark
                  ? "text-neutral-400"
                  : "text-neutral-500 dark:text-neutral-400"
              )}
            >
              {app.title}
            </span>
          </div>
          <div className="min-h-0 flex-1">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
