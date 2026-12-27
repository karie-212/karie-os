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
  isOpen: (id: WindowId) => boolean;
  zIndexOf: (id: WindowId) => number;
  isFocused: (id: WindowId) => boolean;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  toggleWindow: (id: WindowId) => void;
  closeTopmostWindow: () => void;
  photosOpen: boolean;
  openPhotos: () => void;
  closePhotos: () => void;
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
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(
  null
);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [photosOpen, setPhotosOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuBarDropdown>(null);
  const [contextMenu, setContextMenu] = useState<Position | null>(null);
  const [useStacks, setUseStacks] = useState(false);
  const [sortMode, setSortMode] = useState<DesktopSortMode>("default");

  const closeMenu = useCallback(() => {
    setActiveMenu(null);
  }, []);

  const toggleMenu = useCallback((menu: Exclude<MenuBarDropdown, null>) => {
    setContextMenu(null);
    setActiveMenu((current) => (current === menu ? null : menu));
  }, []);

  const openContextMenu = useCallback((pos: Position) => {
    setActiveMenu(null);
    setContextMenu(pos);
  }, []);

  const closeContextMenu = useCallback(() => {
    setContextMenu(null);
  }, []);

  const toggleStacks = useCallback(() => {
    setUseStacks((prev) => !prev);
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    setActiveMenu(null);
    setContextMenu(null);
    setOpenWindows((prev) =>
      prev.includes(id) ? [...prev.filter((w) => w !== id), id] : [...prev, id]
    );
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    setActiveMenu(null);
    setContextMenu(null);
    setOpenWindows((prev) =>
      prev.length === 0 || !prev.includes(id) || prev[prev.length - 1] === id
        ? prev
        : [...prev.filter((w) => w !== id), id]
    );
  }, []);

  const toggleWindow = useCallback((id: WindowId) => {
    setActiveMenu(null);
    setContextMenu(null);
    setOpenWindows((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );
  }, []);

  const closeTopmostWindow = useCallback(() => {
    setOpenWindows((prev) => (prev.length === 0 ? prev : prev.slice(0, -1)));
  }, []);

  const openPhotos = useCallback(() => {
    setActiveMenu(null);
    setContextMenu(null);
    setPhotosOpen(true);
  }, []);

  const closePhotos = useCallback(() => {
    setPhotosOpen(false);
  }, []);

  const isOpen = useCallback(
    (id: WindowId) => openWindows.includes(id),
    [openWindows]
  );

  const zIndexOf = useCallback(
    (id: WindowId) => BASE_WINDOW_Z_INDEX + Math.max(0, openWindows.indexOf(id)),
    [openWindows]
  );

  const isFocused = useCallback(
    (id: WindowId) => openWindows[openWindows.length - 1] === id,
    [openWindows]
  );

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      openWindows,
      isOpen,
      zIndexOf,
      isFocused,
      openWindow,
      closeWindow,
      focusWindow,
      toggleWindow,
      closeTopmostWindow,
      photosOpen,
      openPhotos,
      closePhotos,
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
    }),
    [
      openWindows,
      isOpen,
      zIndexOf,
      isFocused,
      openWindow,
      closeWindow,
      focusWindow,
      toggleWindow,
      closeTopmostWindow,
      photosOpen,
      openPhotos,
      closePhotos,
      activeMenu,
      toggleMenu,
      closeMenu,
      contextMenu,
      openContextMenu,
      closeContextMenu,
      useStacks,
      toggleStacks,
      sortMode,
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
