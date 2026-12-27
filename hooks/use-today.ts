"use client";

import { useSyncExternalStore } from "react";

export interface TodaySnapshot {
  dayName: string;
  monthName: string;
  monthDay: string;
  year: number;
  month: number;
  today: number;
}

let cachedKey = "";
let cachedSnapshot: TodaySnapshot | null = null;

function getSnapshot(): TodaySnapshot {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const key = `${year}-${month}-${today}`;

  if (cachedSnapshot && cachedKey === key) {
    return cachedSnapshot;
  }

  cachedKey = key;
  cachedSnapshot = {
    dayName: now.toLocaleDateString("en-US", { weekday: "short" }),
    monthName: now.toLocaleDateString("en-US", { month: "long" }),
    monthDay: now.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    year,
    month,
    today,
  };
  return cachedSnapshot;
}

function subscribe(callback: () => void) {
  const interval = window.setInterval(callback, 60000);
  return () => window.clearInterval(interval);
}

const getServerSnapshot = () => null;

export function useToday(): TodaySnapshot | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
