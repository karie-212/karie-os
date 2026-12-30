"use client";

import { animate, motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, type ComponentType, type RefObject } from "react";
import { cn } from "@/lib/cn";
import type { Position } from "@/types/app";

interface FolderIconProps {
  id: string;
  label: string;
  icon: ComponentType;
  badge?: number;
  defaultPosition: Position;
  selected: boolean;
  onSelect: () => void;
  onActivate: () => void;
  boundsRef: RefObject<HTMLDivElement | null>;
  position?: Position;
  onPositionChange: (id: string, pos: Position) => void;
}

const ARRANGE_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
};

export function FolderIcon({
  id,
  label,
  icon: Icon,
  badge,
  defaultPosition,
  selected,
  onSelect,
  onActivate,
  boundsRef,
  position,
  onPositionChange,
}: FolderIconProps) {
  const draggedRef = useRef(false);
  const draggingRef = useRef(false);
  const mountedRef = useRef(false);
  const resetTimerRef = useRef<number | null>(null);
  const targetX = position?.x ?? defaultPosition.x;
  const targetY = position?.y ?? defaultPosition.y;
  const x = useMotionValue(targetX);
  const y = useMotionValue(targetY);

  useEffect(() => {
    if (draggingRef.current) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      x.set(targetX);
      y.set(targetY);
      return;
    }

    const controlsX = animate(x, targetX, ARRANGE_SPRING);
    const controlsY = animate(y, targetY, ARRANGE_SPRING);
    return () => {
      controlsX.stop();
      controlsY.stop();
    };
  }, [targetX, targetY, x, y]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleDragStart = () => {
    draggingRef.current = true;
  };

  const handleDragEnd = () => {
    draggingRef.current = false;
    draggedRef.current = true;
    onPositionChange(id, { x: x.get(), y: y.get() });
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      draggedRef.current = false;
      resetTimerRef.current = null;
    }, 0);
  };

  return (
    <motion.button
      data-desktop-icon={id}
      drag
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={boundsRef}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={(event) => {
        event.stopPropagation();
        if (draggedRef.current) return;
        onSelect();
      }}
      onDoubleClick={(event) => {
        event.stopPropagation();
        onActivate();
      }}
      style={{ position: "absolute", left: 0, top: 0, x, y }}
      whileDrag={{ scale: 1.05, zIndex: 30 }}
      className="flex w-[88px] cursor-grab select-none flex-col items-center gap-1 rounded-lg px-1 py-1.5 outline-none active:cursor-grabbing"
    >
      <div
        className={cn(
          "relative flex h-16 w-16 items-center justify-center rounded-lg p-1 transition",
          selected && "bg-white/15 ring-1 ring-white/30"
        )}
      >
        <div className="relative h-14 w-14">
          <Icon />
          {badge ? (
            <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-pink-500 px-1 text-[10px] font-semibold text-white ring-2 ring-white dark:ring-[#2a2825]">
              {badge}
            </span>
          ) : null}
        </div>
      </div>
      <span
        className={cn(
          "rounded px-1.5 py-0.5 text-center text-[11px] font-medium leading-tight",
          selected
            ? "bg-blue-500 text-white"
            : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
        )}
      >
        {label}
      </span>
    </motion.button>
  );
}
