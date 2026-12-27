"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Fragment, useRef } from "react";
import { DESKTOP_DOCK_ITEMS } from "@/config/dock";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/cn";
import { useToast } from "@/providers/toast-provider";
import { useWindowManager } from "@/providers/window-manager";
import type { DockAction, DockItemConfig } from "@/types/app";

interface DockIconProps {
  mouseX: MotionValue<number>;
  item: DockItemConfig;
  running: boolean;
  baseSize: number;
  maxSize: number;
  reach: number;
  onActivate: () => void;
}

function DockIcon({
  mouseX,
  item,
  running,
  baseSize,
  maxSize,
  reach,
  onActivate,
}: DockIconProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return Infinity;
    return value - (bounds.x + bounds.width / 2);
  });

  const sizeSync = useTransform(
    distance,
    [-reach, 0, reach],
    [baseSize, maxSize, baseSize]
  );
  const size = useSpring(sizeSync, { mass: 0.15, stiffness: 260, damping: 16 });
  const Icon = item.Icon;

  return (
    <div className="flex flex-col items-center gap-1">
      <motion.button
        ref={ref}
        style={{ width: size, height: size }}
        onClick={onActivate}
        title={item.label}
        aria-label={item.label}
        whileTap={{ scale: 0.9 }}
        className="flex shrink-0 items-center justify-center drop-shadow-md"
      >
        <Icon />
      </motion.button>
      <span
        className={cn(
          "h-1 w-1 rounded-full transition-opacity",
          running ? "bg-white/70 opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}

export function Dock() {
  const mouseX = useMotionValue(Infinity);
  const isLargeScreen = useMediaQuery("(min-width: 1024px)");
  const isXlScreen = useMediaQuery("(min-width: 1280px)");
  const { showToast } = useToast();
  const { isOpen, openWindow, photosOpen, openPhotos } = useWindowManager();

  const baseSize = isXlScreen ? 46 : isLargeScreen ? 40 : 30;
  const maxSize = isXlScreen ? 68 : isLargeScreen ? 58 : 42;
  const reach = isXlScreen ? 140 : isLargeScreen ? 110 : 80;

  const isRunning = (action: DockAction): boolean => {
    if (action.type === "window") return isOpen(action.windowId);
    if (action.type === "photos") return photosOpen;
    return false;
  };

  const handleAction = (action: DockAction) => {
    switch (action.type) {
      case "window":
        openWindow(action.windowId);
        break;
      case "photos":
        openPhotos();
        break;
      case "external":
        window.open(action.href, "_blank", "noopener,noreferrer");
        break;
      case "toast":
        showToast(action.message);
        break;
    }
  };

  return (
    <motion.div
      onMouseMove={(event) => mouseX.set(event.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="fixed bottom-4 left-1/2 z-50 hidden max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-end gap-1 rounded-[22px] border border-white/15 bg-neutral-900/80 px-2 pb-2 pt-2.5 shadow-xl shadow-black/30 backdrop-blur-xl md:flex lg:gap-1.5 lg:px-2.5 xl:gap-2 xl:px-3"
      style={{
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 40px rgba(0,0,0,0.35)",
      }}
    >
      {DESKTOP_DOCK_ITEMS.map((item) => (
        <Fragment key={item.id}>
          {item.dividerBefore && (
            <div className="mx-0.5 mb-2 h-8 w-px shrink-0 bg-white/15" />
          )}
          <DockIcon
            mouseX={mouseX}
            item={item}
            running={isRunning(item.action)}
            baseSize={baseSize}
            maxSize={maxSize}
            reach={reach}
            onActivate={() => handleAction(item.action)}
          />
        </Fragment>
      ))}
    </motion.div>
  );
}
