"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { WALLPAPERS } from "@/config/wallpapers";
import { STORAGE_KEYS } from "@/lib/constants";
import type { ThemeMode, WallpaperId } from "@/types/app";

interface SystemPrefsState {
  theme: ThemeMode;
  brightness: number;
  wallpaper: WallpaperId;
  wifi: boolean;
  bluetooth: boolean;
  focusMode: boolean;
}

interface SystemPreferencesContextValue extends SystemPrefsState {
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setBrightness: (value: number) => void;
  setWallpaper: (id: WallpaperId) => void;
  toggleWifi: () => void;
  toggleBluetooth: () => void;
  toggleFocusMode: () => void;
}

const VALID_WALLPAPERS = new Set<string>(WALLPAPERS.map((w) => w.id));

const DEFAULT_PREFS: SystemPrefsState = {
  theme: "dark",
  brightness: 100,
  wallpaper: "default",
  wifi: true,
  bluetooth: true,
  focusMode: false,
};

const listeners = new Set<() => void>();
let cache: SystemPrefsState | null = null;

function readPrefsFromStorage(): SystemPrefsState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.SYSTEM_PREFS);
    const parsed: Partial<SystemPrefsState> = raw ? JSON.parse(raw) : {};
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    return {
      theme:
        parsed.theme === "light" || parsed.theme === "dark"
          ? parsed.theme
          : prefersDark
            ? "dark"
            : "light",
      brightness:
        typeof parsed.brightness === "number"
          ? Math.max(40, Math.min(100, parsed.brightness))
          : 100,
      wallpaper:
        parsed.wallpaper && VALID_WALLPAPERS.has(parsed.wallpaper)
          ? parsed.wallpaper
          : "default",
      wifi: typeof parsed.wifi === "boolean" ? parsed.wifi : true,
      bluetooth:
        typeof parsed.bluetooth === "boolean" ? parsed.bluetooth : true,
      focusMode:
        typeof parsed.focusMode === "boolean" ? parsed.focusMode : false,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function getSnapshot(): SystemPrefsState {
  if (cache === null) {
    cache = readPrefsFromStorage();
  }
  return cache;
}

function getServerSnapshot(): SystemPrefsState {
  return DEFAULT_PREFS;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function updatePrefs(updater: (prev: SystemPrefsState) => SystemPrefsState) {
  cache = updater(getSnapshot());
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.SYSTEM_PREFS,
      JSON.stringify(cache)
    );
  } catch {
    // Ignore storage write errors in restricted browsing contexts.
  }
  listeners.forEach((listener) => listener());
}

const SystemPreferencesContext =
  createContext<SystemPreferencesContextValue | null>(null);

export function SystemPreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const prefs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", prefs.theme === "dark");
    document.documentElement.style.colorScheme = prefs.theme;
  }, [prefs.theme]);

  const setTheme = useCallback(
    (theme: ThemeMode) => updatePrefs((prev) => ({ ...prev, theme })),
    []
  );
  const toggleTheme = useCallback(
    () =>
      updatePrefs((prev) => ({
        ...prev,
        theme: prev.theme === "dark" ? "light" : "dark",
      })),
    []
  );
  const setBrightness = useCallback(
    (value: number) =>
      updatePrefs((prev) => ({
        ...prev,
        brightness: Math.max(40, Math.min(100, value)),
      })),
    []
  );
  const setWallpaper = useCallback((id: WallpaperId) => {
    if (!VALID_WALLPAPERS.has(id)) return;
    updatePrefs((prev) => ({ ...prev, wallpaper: id }));
  }, []);
  const toggleWifi = useCallback(
    () => updatePrefs((prev) => ({ ...prev, wifi: !prev.wifi })),
    []
  );
  const toggleBluetooth = useCallback(
    () => updatePrefs((prev) => ({ ...prev, bluetooth: !prev.bluetooth })),
    []
  );
  const toggleFocusMode = useCallback(
    () => updatePrefs((prev) => ({ ...prev, focusMode: !prev.focusMode })),
    []
  );

  const value = useMemo<SystemPreferencesContextValue>(
    () => ({
      ...prefs,
      setTheme,
      toggleTheme,
      setBrightness,
      setWallpaper,
      toggleWifi,
      toggleBluetooth,
      toggleFocusMode,
    }),
    [
      prefs,
      setTheme,
      toggleTheme,
      setBrightness,
      setWallpaper,
      toggleWifi,
      toggleBluetooth,
      toggleFocusMode,
    ]
  );

  return (
    <SystemPreferencesContext.Provider value={value}>
      {children}
      {prefs.brightness < 100 && (
        <div
          aria-hidden="true"
          style={{ opacity: ((100 - prefs.brightness) / 100) * 0.72 }}
          className="pointer-events-none fixed inset-0 z-[995] bg-black transition-opacity duration-75"
        />
      )}
    </SystemPreferencesContext.Provider>
  );
}

export function useSystemPreferences() {
  const ctx = useContext(SystemPreferencesContext);
  if (!ctx) {
    throw new Error(
      "useSystemPreferences must be used within a SystemPreferencesProvider"
    );
  }
  return ctx;
}
