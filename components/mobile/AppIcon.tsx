"use client";

import { cn } from "@/lib/cn";
import { useWindowManager } from "@/providers/window-manager";
import type { AppDefinition } from "@/types/app";

export function AppIcon({ app }: { app: AppDefinition }) {
  const Icon = app.mobileIcon;
  const { openWindow } = useWindowManager();

  return (
    <button
      onClick={() => openWindow(app.id)}
      className="flex flex-col items-center gap-1.5 transition active:scale-95"
    >
      <div
        className={cn(
          "relative flex h-14 w-14 items-center justify-center rounded-[16px] bg-gradient-to-br shadow-md ring-1 ring-black/5",
          app.mobileGradient
        )}
      >
        <Icon className="h-6 w-6 text-white" strokeWidth={2} />
        {app.badge ? (
          <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-semibold text-white ring-2 ring-white dark:ring-neutral-950">
            {app.badge}
          </span>
        ) : null}
      </div>
      <span className="text-[11px] font-medium text-neutral-700 dark:text-neutral-200">
        {app.shortLabel}
      </span>
    </button>
  );
}
