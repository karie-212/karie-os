"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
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
  const bounceTimerRef = useRef<number | null>(null);
  const [bouncing, setBouncing] = useState(false);

  useEffect(() => {
    return () => {
      if (bounceTimerRef.current !== null) {
        window.clearTimeout(bounceTimerRef.current);
      }
    };
  }, []);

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

  const handleClick = () => {
    if (!running && item.action.type === "window") {
      setBouncing(true);
      if (bounceTimerRef.current !== null) {
        window.clearTimeout(bounceTimerRef.current);
      }
      bounceTimerRef.current = window.setTimeout(() => {
        setBouncing(false);
        bounceTimerRef.current = null;
      }, 480);
    }
    onActivate();
  };

  return (
    <div className="group/dock relative flex flex-col items-center gap-1">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-neutral-900/90 px-2.5 py-1 text-[11.5px] font-medium text-white opacity-0 shadow-xl backdrop-blur-xl transition-opacity duration-100 group-hover/dock:opacity-100 group-focus-within/dock:opacity-100"
      >
        {item.label}
        <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-white/15 bg-neutral-900/90" />
      </span>
      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        animate={bouncing ? { y: [0, -14, 0, -6, 0] } : { y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        onClick={handleClick}
        aria-label={item.label}
        whileTap={{ scale: 0.9 }}
        className="flex shrink-0 items-center justify-center drop-shadow-md focus-visible:outline-none"
      >
        <Icon />
      </motion.button>
      <span
        className={cn(
          "h-1 w-1 rounded-full transition-opacity",
          running ? "bg-white/75 opacity-100" : "opacity-0"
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
  const { isOpen, openWindow } = useWindowManager();

  const baseSize = isXlScreen ? 44 : isLargeScreen ? 38 : 28;
  const maxSize = isXlScreen ? 66 : isLargeScreen ? 54 : 40;
  const reach = isXlScreen ? 136 : isLargeScreen ? 104 : 76;

  const isRunning = (action: DockAction): boolean => {
    if (action.type === "window") return isOpen(action.windowId);
    return false;
  };

  const handleAction = (action: DockAction) => {
    switch (action.type) {
      case "window":
        openWindow(action.windowId);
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
