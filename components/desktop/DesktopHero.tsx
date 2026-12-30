"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import Image from "next/image";
import {
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { FolderGlyph } from "@/components/icons/AppIcons";
import { DESKTOP_ICONS } from "@/config/desktop-icons";
import { getWallpaper, WALLPAPERS } from "@/config/wallpapers";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useIconPositions } from "@/hooks/use-icon-positions";
import { cn } from "@/lib/cn";
import { DESKTOP_GRID } from "@/lib/constants";
import { useSystemPreferences } from "@/providers/system-preferences";
import { useToast } from "@/providers/toast-provider";
import { useWindowManager } from "@/providers/window-manager";
import type {
  DesktopIconConfig,
  DesktopIconGroup,
  Position,
  WallpaperId,
} from "@/types/app";
import { DesktopWidgets } from "./DesktopWidgets";
import { FolderIcon } from "./FolderIcon";

interface MarqueeRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

const STACK_GROUPS: DesktopIconGroup[] = ["Portfolio", "Workspace", "Misc"];

export function DesktopHero() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [expandedStack, setExpandedStack] = useState<DesktopIconGroup | null>(null);
  const [marquee, setMarquee] = useState<MarqueeRect | null>(null);
  const { positions, setPosition, resetPositions } = useIconPositions();
  const {
    openWindow,
    contextMenu,
    openContextMenu,
    closeContextMenu,
    useStacks,
    toggleStacks,
    sortMode,
    setSortMode,
  } = useWindowManager();
  const { showToast } = useToast();
  const { wallpaper, setWallpaper } = useSystemPreferences();
  const boundsRef = useRef<HTMLDivElement>(null);
  const marqueeOriginRef = useRef<Position | null>(null);
  const justDraggedMarqueeRef = useRef(false);

  useEscapeKey(contextMenu !== null, closeContextMenu);

  const orderedIcons = useMemo(() => {
    if (sortMode === "name") {
      return [...DESKTOP_ICONS].sort((a, b) => a.label.localeCompare(b.label));
    }
    return DESKTOP_ICONS;
  }, [sortMode]);

  const groupedIcons = useMemo(() => {
    return STACK_GROUPS.map((group) => ({
      group,
      items: orderedIcons.filter((item) => item.group === group),
    }));
  }, [orderedIcons]);

  const activateIcon = (config: DesktopIconConfig) => {
    if (config.action.type === "window") {
      openWindow(config.action.windowId);
    } else {
      showToast(config.action.message);
    }
  };

  const handleContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    const x = Math.min(event.clientX, window.innerWidth - 240);
    const y = Math.min(event.clientY, window.innerHeight - 280);
    openContextMenu({ x: Math.max(12, x), y: Math.max(40, y) });
  };

  const handleSelectWallpaper = (id: WallpaperId) => {
    setWallpaper(id);
    closeContextMenu();
    showToast(`Wallpaper: ${getWallpaper(id).name}`);
  };

  const handleCleanUp = () => {
    closeContextMenu();
    resetPositions();
    showToast("Desktop cleaned up");
  };

  const handleToggleStacks = () => {
    closeContextMenu();
    setExpandedStack(null);
    toggleStacks();
  };

  const handleSort = (mode: "default" | "name") => {
    closeContextMenu();
    setSortMode(mode);
    resetPositions();
    showToast(mode === "name" ? "Sorted by name" : "Sorted by default order");
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || useStacks) return;
    const target = event.target as HTMLElement | null;
    if (
      target?.closest(
        "[data-desktop-icon], [data-desktop-widget], [data-context-menu], button"
      )
    ) {
      return;
    }
    closeContextMenu();
    marqueeOriginRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const origin = marqueeOriginRef.current;
    if (!origin) return;

    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (!marquee && Math.hypot(dx, dy) < 4) return;

    const rect: MarqueeRect = {
      left: Math.min(origin.x, event.clientX),
      top: Math.min(origin.y, event.clientY),
      width: Math.abs(dx),
      height: Math.abs(dy),
    };
    setMarquee(rect);

    const container = boundsRef.current;
    if (!container) return;
    const right = rect.left + rect.width;
    const bottom = rect.top + rect.height;
    const hits: string[] = [];

    container
      .querySelectorAll<HTMLElement>("[data-desktop-icon]")
      .forEach((node) => {
        const iconRect = node.getBoundingClientRect();
        const intersects =
          iconRect.left < right &&
          iconRect.right > rect.left &&
          iconRect.top < bottom &&
          iconRect.bottom > rect.top;
        if (intersects && node.dataset.desktopIcon) {
          hits.push(node.dataset.desktopIcon);
        }
      });

    setSelectedIds(hits);
  };

  const handlePointerUp = () => {
    if (marquee) {
      justDraggedMarqueeRef.current = true;
      window.setTimeout(() => {
        justDraggedMarqueeRef.current = false;
      }, 0);
    }
    marqueeOriginRef.current = null;
    setMarquee(null);
  };

  return (
    <div
      className="relative hidden h-full w-full select-none md:block"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={() => {
        if (!justDraggedMarqueeRef.current) {
          setSelectedIds([]);
        }
        closeContextMenu();
      }}
      onContextMenu={handleContextMenu}
    >
      <div data-desktop-widget>
        <DesktopWidgets />
      </div>

      <div
        ref={boundsRef}
        className="absolute bottom-28 left-6 right-6 top-5 z-10"
      >
        {useStacks ? (
          <div className="flex items-start gap-4">
            <div className="flex flex-col gap-3">
              {groupedIcons.map(({ group, items }) => {
                const isExpanded = expandedStack === group;
                return (
                  <button
                    key={group}
                    onClick={(event) => {
                      event.stopPropagation();
                      closeContextMenu();
                      setExpandedStack(isExpanded ? null : group);
                    }}
                    className="group flex w-[88px] select-none flex-col items-center gap-1 rounded-lg px-1 py-1.5 outline-none"
                  >
                    <div className="relative h-14 w-14">
                      <div className="pointer-events-none absolute inset-0 translate-x-1.5 -translate-y-1.5 scale-95 opacity-55">
                        <FolderGlyph />
                      </div>
                      <div className="pointer-events-none absolute inset-0 translate-x-0.5 -translate-y-0.5 scale-[0.98] opacity-80">
                        <FolderGlyph />
                      </div>
                      <div className="relative h-full w-full transition group-hover:scale-105">
                        <FolderGlyph />
                      </div>
                      <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-neutral-900/90 px-1 text-[10px] font-semibold text-white ring-1 ring-white/25">
                        {items.length}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "flex items-center gap-0.5 rounded px-1.5 py-0.5 text-center text-[11px] font-medium leading-tight",
                        isExpanded
                          ? "bg-blue-500 text-white"
                          : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                      )}
                    >
                      <span>{group}</span>
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 transition-transform",
                          isExpanded ? "rotate-180" : "-rotate-90"
                        )}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {expandedStack && (
                <motion.div
                  key={expandedStack}
                  initial={{ opacity: 0, x: -10, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -8, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  onClick={(event) => event.stopPropagation()}
                  className="grid grid-cols-2 gap-1 rounded-2xl border border-white/15 bg-neutral-900/65 p-2.5 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:grid-cols-3"
                >
                  {groupedIcons
                    .find((entry) => entry.group === expandedStack)
                    ?.items.map((config) => {
                      const Icon = config.icon;
                      return (
                        <button
                          key={config.id}
                          onClick={() => setSelectedIds([config.id])}
                          onDoubleClick={() => activateIcon(config)}
                          className="flex w-[84px] select-none flex-col items-center gap-1 rounded-lg px-1 py-1.5 transition hover:bg-white/10"
                        >
                          <div className="relative h-12 w-12">
                            <Icon />
                            {config.badge ? (
                              <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-pink-500 px-1 text-[9.5px] font-semibold text-white ring-2 ring-neutral-900">
                                {config.badge}
                              </span>
                            ) : null}
                          </div>
                          <span
                            className={cn(
                              "rounded px-1.5 py-0.5 text-center text-[11px] font-medium leading-tight",
                              selectedIds.includes(config.id)
                                ? "bg-blue-500 text-white"
                                : "text-white/90"
                            )}
                          >
                            {config.label}
                          </span>
                        </button>
                      );
                    })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          orderedIcons.map((config, index) => {
            const column = Math.floor(index / DESKTOP_GRID.rowsPerColumn);
            const row = index % DESKTOP_GRID.rowsPerColumn;
            return (
              <FolderIcon
                key={config.id}
                id={config.id}
                label={config.label}
                icon={config.icon}
                badge={config.badge}
                defaultPosition={{
                  x: column * DESKTOP_GRID.columnWidth,
                  y: row * DESKTOP_GRID.rowHeight,
                }}
                selected={selectedIds.includes(config.id)}
                onSelect={() => setSelectedIds([config.id])}
                onActivate={() => activateIcon(config)}
                boundsRef={boundsRef}
                position={positions[config.id]}
                onPositionChange={setPosition}
              />
            );
          })
        )}
      </div>

      {marquee && (
        <div
          aria-hidden="true"
          style={{
            left: marquee.left,
            top: marquee.top,
            width: marquee.width,
            height: marquee.height,
          }}
          className="pointer-events-none fixed z-30 rounded-[3px] border border-white/45 bg-white/15 backdrop-blur-[1px]"
        />
      )}

      <AnimatePresence>
        {contextMenu && (
          <motion.div
            data-context-menu
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.1 }}
            onClick={(event) => event.stopPropagation()}
            style={{ left: contextMenu.x, top: contextMenu.y }}
            className="fixed z-[195] w-56 overflow-hidden rounded-xl border border-white/15 bg-neutral-900/90 p-1 text-white shadow-2xl backdrop-blur-2xl"
          >
            <button
              onClick={handleToggleStacks}
              className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
            >
              <span>Use Stacks</span>
              {useStacks && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
            </button>
            <button
              onClick={handleCleanUp}
              className="block w-full rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
            >
              Clean Up
            </button>
            <div className="my-1 h-px bg-white/10" />
            <button
              onClick={() => handleSort("name")}
              className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
            >
              <span>Sort By Name</span>
              {sortMode === "name" && (
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              )}
            </button>
            <button
              onClick={() => handleSort("default")}
              className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[13px] text-white/90 transition hover:bg-[#0a84ff] hover:text-white"
            >
              <span>Default Order</span>
              {sortMode === "default" && (
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              )}
            </button>
            <div className="my-1 h-px bg-white/10" />
            <div className="px-2 py-1.5">
              <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
                <span className="shrink-0 font-medium text-white/75">
                  Wallpaper
                </span>
                <span className="truncate text-white/45">
                  {getWallpaper(wallpaper).name}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {WALLPAPERS.map((option) => {
                  const active = option.id === wallpaper;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectWallpaper(option.id)}
                      aria-label={`Set wallpaper to ${option.name}`}
                      aria-pressed={active}
                      className={cn(
                        "relative h-8 overflow-hidden rounded-md transition",
                        active
                          ? "ring-2 ring-[#0a84ff]"
                          : "ring-1 ring-white/15 hover:ring-white/45"
                      )}
                      style={{ background: option.background }}
                    >
                      {option.image && (
                        <Image
                          src={option.image}
                          alt={option.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <h1 className="sr-only">KARIE - Backend Developer</h1>
    </div>
  );
}
