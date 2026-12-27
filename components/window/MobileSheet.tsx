"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SHEET_SPRING } from "@/lib/constants";
import type { AppDefinition } from "@/types/app";

interface MobileSheetProps {
  app: AppDefinition;
  open: boolean;
  zIndex: number;
  onClose: () => void;
  children: ReactNode;
}

export function MobileSheet({
  app,
  open,
  zIndex,
  onClose,
  children,
}: MobileSheetProps) {
  const isDark = app.chrome === "dark";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label={app.title}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.4 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 120 || info.velocity.y > 600) {
              onClose();
            }
          }}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={SHEET_SPRING}
          style={{ zIndex }}
          className={cn(
            "fixed inset-0 flex flex-col overflow-hidden rounded-t-[28px] shadow-2xl",
            isDark
              ? "bg-[#141417] text-neutral-100"
              : "bg-white dark:bg-neutral-900"
          )}
        >
          <div className="flex justify-center pb-1 pt-2.5">
            <div
              className={cn(
                "h-1.5 w-10 rounded-full",
                isDark
                  ? "bg-neutral-700"
                  : "bg-neutral-300 dark:bg-neutral-700"
              )}
            />
          </div>
          <div className="relative flex h-12 shrink-0 items-center justify-center px-4">
            <button
              onClick={onClose}
              className="absolute left-3 text-[16px] font-medium text-blue-500 active:opacity-60"
            >
              Done
            </button>
            <h2
              className={cn(
                "text-[15px] font-semibold",
                isDark
                  ? "text-neutral-50"
                  : "text-neutral-900 dark:text-neutral-50"
              )}
            >
              {app.shortLabel}
            </h2>
          </div>
          <div className="min-h-0 flex-1 pb-[env(safe-area-inset-bottom)]">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
