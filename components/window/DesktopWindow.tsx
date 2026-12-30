"use client";

import {
  AnimatePresence,
  motion,
  useDragControls,
  useMotionValue,
} from "framer-motion";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { WINDOW_SPRING } from "@/lib/constants";
import type { AppDefinition } from "@/types/app";

const TitlebarSlotContext = createContext<HTMLDivElement | null>(null);

export function WindowTitlebarActions({ children }: { children: ReactNode }) {
  const slot = useContext(TitlebarSlotContext);
  if (!slot) return null;
  return createPortal(children, slot);
}

interface TitlebarIconButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function TitlebarIconButton({
  label,
  active,
  onClick,
  children,
}: TitlebarIconButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex h-6 w-6 items-center justify-center rounded-md transition",
        active
          ? "bg-white/[0.12] text-neutral-100"
          : "text-neutral-500 hover:bg-white/[0.07] hover:text-neutral-200"
      )}
    >
      {children}
    </button>
  );
}

type ResizeDir = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

const RESIZE_HANDLES: Array<{ dir: ResizeDir; className: string }> = [
  { dir: "n", className: "inset-x-3 top-0 h-1.5 cursor-ns-resize" },
  { dir: "s", className: "inset-x-3 bottom-0 h-1.5 cursor-ns-resize" },
  { dir: "e", className: "inset-y-3 right-0 w-1.5 cursor-ew-resize" },
  { dir: "w", className: "inset-y-3 left-0 w-1.5 cursor-ew-resize" },
  { dir: "nw", className: "left-0 top-0 h-3 w-3 cursor-nwse-resize" },
  { dir: "ne", className: "right-0 top-0 h-3 w-3 cursor-nesw-resize" },
  { dir: "sw", className: "bottom-0 left-0 h-3 w-3 cursor-nesw-resize" },
  { dir: "se", className: "bottom-0 right-0 h-3 w-3 cursor-nwse-resize" },
];

const MIN_WINDOW_WIDTH = 360;
const MIN_WINDOW_HEIGHT = 260;

interface DesktopWindowShellProps {
  app: AppDefinition;
  minimized: boolean;
  focused: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  children: ReactNode;
}

function DesktopWindowShell({
  app,
  minimized,
  focused,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  children,
}: DesktopWindowShellProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const savedOffsetRef = useRef({ x: 0, y: 0 });
  const resizeStateRef = useRef<{
    dir: ResizeDir;
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    startDragX: number;
    startDragY: number;
  } | null>(null);
  const [maximized, setMaximized] = useState(false);
  const [resizing, setResizing] = useState(false);
  const [customSize, setCustomSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [titlebarSlot, setTitlebarSlot] = useState<HTMLDivElement | null>(null);

  const isDark = app.chrome === "dark";
  const { width, height, offsetX, offsetY } = app.geometry;
  const clampedWidth = `min(${width}px, calc(100vw - 2rem))`;
  const clampedHeight = `min(${height}px, 85vh)`;

  const handleToggleMaximize = () => {
    onFocus();
    if (!maximized) {
      savedOffsetRef.current = { x: dragX.get(), y: dragY.get() };
      dragX.set(0);
      dragY.set(0);
      setMaximized(true);
    } else {
      dragX.set(savedOffsetRef.current.x);
      dragY.set(savedOffsetRef.current.y);
      setMaximized(false);
    }
  };

  const handleResizeStart = (
    dir: ResizeDir,
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (maximized || minimized) return;
    event.preventDefault();
    event.stopPropagation();
    onFocus();
    const rect = windowRef.current?.getBoundingClientRect();
    if (!rect) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeStateRef.current = {
      dir,
      startX: event.clientX,
      startY: event.clientY,
      startWidth: rect.width,
      startHeight: rect.height,
      startDragX: dragX.get(),
      startDragY: dragY.get(),
    };
    setResizing(true);
  };

  const handleResizeMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = resizeStateRef.current;
    if (!state) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    const maxW = Math.max(MIN_WINDOW_WIDTH, window.innerWidth - 24);
    const maxH = Math.max(MIN_WINDOW_HEIGHT, window.innerHeight - 104);

    let nextW = state.startWidth;
    let nextH = state.startHeight;

    if (state.dir.includes("e")) {
      nextW = Math.max(MIN_WINDOW_WIDTH, Math.min(maxW, state.startWidth + dx));
    } else if (state.dir.includes("w")) {
      nextW = Math.max(MIN_WINDOW_WIDTH, Math.min(maxW, state.startWidth - dx));
      dragX.set(state.startDragX + (state.startWidth - nextW));
    }

    if (state.dir.includes("s")) {
      nextH = Math.max(MIN_WINDOW_HEIGHT, Math.min(maxH, state.startHeight + dy));
    } else if (state.dir.includes("n")) {
      nextH = Math.max(MIN_WINDOW_HEIGHT, Math.min(maxH, state.startHeight - dy));
      dragY.set(state.startDragY + (state.startHeight - nextH));
    }

    setCustomSize({ width: Math.round(nextW), height: Math.round(nextH) });
  };

  const handleResizeEnd = () => {
    resizeStateRef.current = null;
    setResizing(false);
  };

  const inactiveLightClass = isDark
    ? "bg-white/20"
    : "bg-black/15 dark:bg-white/20";

  return (
    <motion.div
      ref={windowRef}
      role="dialog"
      aria-label={app.title}
      aria-hidden={minimized}
      drag={!maximized && !resizing}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      onPointerDown={() => {
        if (!minimized) onFocus();
      }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={
        minimized
          ? { opacity: 0, scale: 0.25 }
          : { opacity: 1, scale: 1 }
      }
      exit={{ opacity: 0, scale: 0.94 }}
      transition={WINDOW_SPRING}
      style={{
        position: "fixed",
        transformOrigin: "50% 110%",
        x: dragX,
        y: dragY,
        width: maximized
          ? "calc(100vw - 1.5rem)"
          : customSize
            ? `${customSize.width}px`
            : clampedWidth,
        height: maximized
          ? "calc(100vh - 8.5rem)"
          : customSize
            ? `${customSize.height}px`
            : clampedHeight,
        left: maximized
          ? "0.75rem"
          : `clamp(1rem, calc(50vw - ${width / 2}px + ${offsetX}px), calc(100vw - 1rem - ${clampedWidth}))`,
        top: maximized
          ? "2.5rem"
          : `clamp(3rem, calc(50vh - ${height / 2}px + ${offsetY}px), calc(100vh - 1rem - ${clampedHeight}))`,
        zIndex,
      }}
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border shadow-2xl shadow-black/30",
        !resizing && "transition-[width,height,left,top] duration-200 ease-out",
        minimized && "pointer-events-none",
        isDark
          ? "border-white/15 bg-[#141417] text-neutral-100"
          : "border-black/10 bg-white dark:border-white/10 dark:bg-neutral-900"
      )}
    >
      <div
        onPointerDown={(event) => {
          onFocus();
          if (!maximized) dragControls.start(event);
        }}
        onDoubleClick={handleToggleMaximize}
        className={cn(
          "relative flex h-10 shrink-0 cursor-default select-none items-center justify-between border-b px-4",
          isDark
            ? "border-white/10 bg-[#1f1f22]"
            : "border-black/10 bg-[#e4e0d5] dark:border-white/10 dark:bg-[#33312c]"
        )}
      >
        <div
          className="group/lights flex items-center gap-2"
          onPointerDown={(event) => event.stopPropagation()}
          onDoubleClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            aria-label="Close window"
            onClick={onClose}
            className={cn(
              "flex h-3 w-3 items-center justify-center rounded-full ring-1 ring-black/15 transition hover:brightness-95",
              focused
                ? "bg-[#ff5f57]"
                : `${inactiveLightClass} group-hover/lights:bg-[#ff5f57]`
            )}
          >
            <svg
              viewBox="0 0 8 8"
              aria-hidden="true"
              className="h-2 w-2 text-[#4d0000] opacity-0 transition-opacity group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"
            >
              <path
                d="M1.75 1.75L6.25 6.25M6.25 1.75L1.75 6.25"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Minimize window"
            onClick={onMinimize}
            className={cn(
              "flex h-3 w-3 items-center justify-center rounded-full ring-1 ring-black/15 transition hover:brightness-95",
              focused
                ? "bg-[#febc2e]"
                : `${inactiveLightClass} group-hover/lights:bg-[#febc2e]`
            )}
          >
            <svg
              viewBox="0 0 8 8"
              aria-hidden="true"
              className="h-2 w-2 text-[#995700] opacity-0 transition-opacity group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"
            >
              <path
                d="M1.5 4H6.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label={maximized ? "Restore window size" : "Zoom window"}
            aria-pressed={maximized}
            onClick={handleToggleMaximize}
            className={cn(
              "flex h-3 w-3 items-center justify-center rounded-full ring-1 ring-black/15 transition hover:brightness-95",
              focused
                ? "bg-[#28c840]"
                : `${inactiveLightClass} group-hover/lights:bg-[#28c840]`
            )}
          >
            <svg
              viewBox="0 0 8 8"
              aria-hidden="true"
              className="h-2 w-2 text-[#006500] opacity-0 transition-opacity group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"
            >
              {maximized ? (
                <path
                  d="M1.5 4H6.5M4 1.5V6.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M1.8 4.9V1.8H4.9M6.2 3.1V6.2H3.1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </button>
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
        <div
          ref={setTitlebarSlot}
          onPointerDown={(event) => event.stopPropagation()}
          onDoubleClick={(event) => event.stopPropagation()}
          className="flex items-center gap-1"
        />
      </div>
      <TitlebarSlotContext.Provider value={titlebarSlot}>
        <div className="min-h-0 flex-1">{children}</div>
      </TitlebarSlotContext.Provider>
      {!maximized &&
        !minimized &&
        RESIZE_HANDLES.map((handle) => (
          <div
            key={handle.dir}
            aria-hidden="true"
            onPointerDown={(event) => handleResizeStart(handle.dir, event)}
            onPointerMove={handleResizeMove}
            onPointerUp={handleResizeEnd}
            onPointerCancel={handleResizeEnd}
            className={cn("absolute z-20 touch-none", handle.className)}
          />
        ))}
    </motion.div>
  );
}

interface DesktopWindowProps extends DesktopWindowShellProps {
  open: boolean;
}

export function DesktopWindow({ open, ...props }: DesktopWindowProps) {
  return (
    <AnimatePresence>
      {open && <DesktopWindowShell {...props} />}
    </AnimatePresence>
  );
}
