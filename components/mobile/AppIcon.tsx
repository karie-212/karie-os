"use client";

import { useWindowManager } from "@/providers/window-manager";
import type { AppDefinition } from "@/types/app";

export function AppIcon({ app }: { app: AppDefinition }) {
  const Icon = app.Icon;
  const { openWindow } = useWindowManager();

  return (
    <button
      onClick={() => openWindow(app.id)}
      className="flex flex-col items-center gap-1.5 transition active:scale-95"
    >
      <div className="relative h-14 w-14 drop-shadow-md">
        <Icon />
        {app.badge ? (
          <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-semibold text-white ring-2 ring-neutral-900">
            {app.badge}
          </span>
        ) : null}
      </div>
      <span className="max-w-[72px] truncate text-[11px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
        {app.shortLabel}
      </span>
    </button>
  );
}
