"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BASE_WINDOW_Z_INDEX } from "@/lib/constants";
import type {
  DesktopSortMode,
  MenuBarDropdown,
  Position,
  WindowId,
} from "@/types/app";

interface WindowManagerContextValue {
  openWindows: WindowId[];
  minimizedWindows: WindowId[];
  visibleWindows: WindowId[];
  focusedWindow: WindowId | null;
  isOpen: (id: WindowId) => boolean;
  isMinimized: (id: WindowId) => boolean;
  zIndexOf: (id: WindowId) => number;
  isFocused: (id: WindowId) => boolean;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  toggleWindow: (id: WindowId) => void;
  closeTopmostWindow: () => void;
  minimizeTopmostWindow: () => void;
  activeMenu: MenuBarDropdown;
  toggleMenu: (menu: Exclude<MenuBarDropdown, null>) => void;
  closeMenu: () => void;
  contextMenu: Position | null;
  openContextMenu: (pos: Position) => void;
  closeContextMenu: () => void;
  useStacks: boolean;
  toggleStacks: () => void;
  sortMode: DesktopSortMode;
  setSortMode: (mode: DesktopSortMode) => void;
  spotlightOpen: boolean;
  openSpotlight: () => void;
  closeSpotlight: () => void;
  toggleSpotlight: () => void;
  locked: boolean;
  lockScreen: () => void;
  unlockScreen: () => void;
  missionControlOpen: boolean;
  openMissionControl: () => void;
  closeMissionControl: () => void;
  toggleMissionControl: () => void;
  restarting: boolean;
  restartSystem: () => void;
  finishRestart: () => void;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(
  null
);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [minimizedWindows, setMinimizedWindows] = useState<WindowId[]>([]);
  const [activeMenu, setActiveMenu] = useState<MenuBarDropdown>(null);
  const [contextMenu, setContextMenu] = useState<Position | null>(null);
  const [useStacks, setUseStacks] = useState(false);
  const [sortMode, setSortMode] = useState<DesktopSortMode>("default");
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [locked, setLocked] = useState(false);
  const [missionControlOpen, setMissionControlOpen] = useState(false);
  const [restarting, setRestarting] = useState(false);

  const visibleWindows = useMemo(
    () => openWindows.filter((id) => !minimizedWindows.includes(id)),
    [openWindows, minimizedWindows]
  );

  const focusedWindow = visibleWindows[visibleWindows.length - 1] ?? null;

  const closeMenu = useCallback(() => {
    setActiveMenu(null);
  }, []);

  const toggleMenu = useCallback((menu: Exclude<MenuBarDropdown, null>) => {
    setContextMenu(null);
    setSpotlightOpen(false);
    setMissionControlOpen(false);
    setActiveMenu((current) => (current === menu ? null : menu));
  }, []);

  const openContextMenu = useCallback((pos: Position) => {
    setActiveMenu(null);
    setSpotlightOpen(false);
    setMissionControlOpen(false);
    setContextMenu(pos);
  }, []);

  const closeContextMenu = useCallback(() => {
    setContextMenu(null);
  }, []);

  const openSpotlight = useCallback(() => {
    setActiveMenu(null);
    setContextMenu(null);
    setMissionControlOpen(false);
    setSpotlightOpen(true);
  }, []);

  const closeSpotlight = useCallback(() => {
    setSpotlightOpen(false);
  }, []);

  const toggleSpotlight = useCallback(() => {
    setActiveMenu(null);
    setContextMenu(null);
    setMissionControlOpen(false);
    setSpotlightOpen((prev) => !prev);
  }, []);

  const openMissionControl = useCallback(() => {
    setActiveMenu(null);
    setContextMenu(null);
    setSpotlightOpen(false);
    setMissionControlOpen(true);
  }, []);

  const closeMissionControl = useCallback(() => {
    setMissionControlOpen(false);
  }, []);

  const toggleMissionControl = useCallback(() => {
    setActiveMenu(null);
    setContextMenu(null);
    setSpotlightOpen(false);
    setMissionControlOpen((prev) => !prev);
  }, []);

  const lockScreen = useCallback(() => {
    setActiveMenu(null);
    setContextMenu(null);
    setSpotlightOpen(false);
    setMissionControlOpen(false);
    setLocked(true);
  }, []);

  const unlockScreen = useCallback(() => {
    setLocked(false);
  }, []);

  const restartSystem = useCallback(() => {
    setActiveMenu(null);
    setContextMenu(null);
    setSpotlightOpen(false);
    setMissionControlOpen(false);
    setLocked(false);
    setOpenWindows([]);
    setMinimizedWindows([]);
    setRestarting(true);
  }, []);

  const finishRestart = useCallback(() => {
    setRestarting(false);
    setLocked(true);
  }, []);

  const toggleStacks = useCallback(() => {
    setUseStacks((prev) => !prev);
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    setActiveMenu(null);
    setContextMenu(null);
    setSpotlightOpen(false);
    setMissionControlOpen(false);
    setMinimizedWindows((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : prev
    );
    setOpenWindows((prev) =>
      prev.includes(id) ? [...prev.filter((w) => w !== id), id] : [...prev, id]
    );
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
    setMinimizedWindows((prev) => prev.filter((w) => w !== id));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    setActiveMenu(null);
    setContextMenu(null);
    setMinimizedWindows((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    setActiveMenu(null);
    setContextMenu(null);
    setMinimizedWindows((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : prev
    );
    setOpenWindows((prev) =>
      prev.length === 0 || !prev.includes(id) || prev[prev.length - 1] === id
        ? prev
        : [...prev.filter((w) => w !== id), id]
    );
  }, []);

  const toggleWindow = useCallback((id: WindowId) => {
    setActiveMenu(null);
    setContextMenu(null);
    setMinimizedWindows((prev) => prev.filter((w) => w !== id));
    setOpenWindows((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );
  }, []);

  const closeTopmostWindow = useCallback(() => {
    if (!focusedWindow) return;
    setOpenWindows((prev) => prev.filter((w) => w !== focusedWindow));
    setMinimizedWindows((prev) => prev.filter((w) => w !== focusedWindow));
  }, [focusedWindow]);

  const minimizeTopmostWindow = useCallback(() => {
    if (!focusedWindow) return;
    setMinimizedWindows((prev) =>
      prev.includes(focusedWindow) ? prev : [...prev, focusedWindow]
    );
  }, [focusedWindow]);

  const isOpen = useCallback(
    (id: WindowId) => openWindows.includes(id),
    [openWindows]
  );

  const isMinimized = useCallback(
    (id: WindowId) => minimizedWindows.includes(id),
    [minimizedWindows]
  );

  const zIndexOf = useCallback(
    (id: WindowId) => BASE_WINDOW_Z_INDEX + Math.max(0, openWindows.indexOf(id)),
    [openWindows]
  );

  const isFocused = useCallback(
    (id: WindowId) => focusedWindow === id,
    [focusedWindow]
  );

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      openWindows,
      minimizedWindows,
      visibleWindows,
      focusedWindow,
      isOpen,
      isMinimized,
      zIndexOf,
      isFocused,
      openWindow,
      closeWindow,
      minimizeWindow,
      focusWindow,
      toggleWindow,
      closeTopmostWindow,
      minimizeTopmostWindow,
      activeMenu,
      toggleMenu,
      closeMenu,
      contextMenu,
      openContextMenu,
      closeContextMenu,
      useStacks,
      toggleStacks,
      sortMode,
      setSortMode,
      spotlightOpen,
      openSpotlight,
      closeSpotlight,
      toggleSpotlight,
      locked,
      lockScreen,
      unlockScreen,
      missionControlOpen,
      openMissionControl,
      closeMissionControl,
      toggleMissionControl,
      restarting,
      restartSystem,
      finishRestart,
    }),
    [
      openWindows,
      minimizedWindows,
      visibleWindows,
      focusedWindow,
      isOpen,
      isMinimized,
      zIndexOf,
      isFocused,
      openWindow,
      closeWindow,
      minimizeWindow,
      focusWindow,
      toggleWindow,
      closeTopmostWindow,
      minimizeTopmostWindow,
      activeMenu,
      toggleMenu,
      closeMenu,
      contextMenu,
      openContextMenu,
      closeContextMenu,
      useStacks,
      toggleStacks,
      sortMode,
      spotlightOpen,
      openSpotlight,
      closeSpotlight,
      toggleSpotlight,
      locked,
      lockScreen,
      unlockScreen,
      missionControlOpen,
      openMissionControl,
      closeMissionControl,
      toggleMissionControl,
      restarting,
      restartSystem,
      finishRestart,
    ]
  );

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) {
    throw new Error("useWindowManager must be used within a WindowManagerProvider");
  }
  return ctx;
}
