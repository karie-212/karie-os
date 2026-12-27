"use client";

import { useCallback, useSyncExternalStore } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import type { Position } from "@/types/app";

type PositionsMap = Record<string, Position>;

const listeners = new Set<() => void>();
const emptySnapshot: PositionsMap = {};
let cache: PositionsMap | null = null;

function readFromStorage(): PositionsMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.ICON_POSITIONS);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as PositionsMap;
    }
    return {};
  } catch {
    return {};
  }
}

function getSnapshot(): PositionsMap {
  if (cache === null) {
    cache = readFromStorage();
  }
  return cache;
}

function getServerSnapshot(): PositionsMap {
  return emptySnapshot;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function setPositionInStore(id: string, pos: Position) {
  cache = { ...getSnapshot(), [id]: pos };
  try {
    window.localStorage.setItem(STORAGE_KEYS.ICON_POSITIONS, JSON.stringify(cache));
  } catch {
  }
  listeners.forEach((listener) => listener());
}

export function resetIconPositions() {
  cache = {};
  try {
    window.localStorage.removeItem(STORAGE_KEYS.ICON_POSITIONS);
  } catch {
  }
  listeners.forEach((listener) => listener());
}

export function useIconPositions() {
  const positions = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPosition = useCallback((id: string, pos: Position) => {
    setPositionInStore(id, pos);
  }, []);

  const resetPositions = useCallback(() => {
    resetIconPositions();
  }, []);

  return { positions, setPosition, resetPositions };
}
