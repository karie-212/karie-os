"use client";

import { MOBILE_DOCK_ITEMS } from "@/config/dock";
import { useWindowManager } from "@/providers/window-manager";
import type { DockAction } from "@/types/app";

export function MobileDock() {
  const { openWindow } = useWindowManager();

  const handleAction = (action: DockAction) => {
    if (action.type === "window") {
      openWindow(action.windowId);
    } else if (action.type === "external") {
      window.open(action.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="px-6 pb-2">
      <div className="flex items-center justify-around rounded-[26px] border border-white/40 bg-white/60 px-4 py-2.5 shadow-lg backdrop-blur-2xl dark:border-white/10 dark:bg-neutral-800/60">
        {MOBILE_DOCK_ITEMS.map((item) => {
          const Icon = item.Icon;
          return (
            <button
              key={item.id}
              onClick={() => handleAction(item.action)}
              aria-label={item.label}
              className="h-12 w-12 shadow active:scale-95"
            >
              <Icon />
            </button>
          );
        })}
      </div>
    </div>
  );
}
