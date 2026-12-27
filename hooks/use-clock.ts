"use client";

import { useSyncExternalStore } from "react";

export interface ClockHands {
  hourAngle: number;
  minuteAngle: number;
  secondAngle: number;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function subscribeMinutes(callback: () => void) {
  const interval = window.setInterval(callback, 15000);
  return () => window.clearInterval(interval);
}

const getServerTimeSnapshot = () => "--:--";

export function useClock(): string {
  return useSyncExternalStore(
    subscribeMinutes,
    () => formatTime(new Date()),
    getServerTimeSnapshot
  );
}

let cachedSecondKey = "";
let cachedHands: ClockHands | null = null;

function getHandsSnapshot(): ClockHands {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const key = `${hours}-${minutes}-${seconds}`;

  if (cachedHands && cachedSecondKey === key) {
    return cachedHands;
  }

  cachedSecondKey = key;
  cachedHands = {
    hourAngle: (hours % 12) * 30 + minutes * 0.5 + seconds * (0.5 / 60),
    minuteAngle: minutes * 6 + seconds * 0.1,
    secondAngle: seconds * 6,
  };
  return cachedHands;
}

function subscribeSeconds(callback: () => void) {
  const interval = window.setInterval(callback, 1000);
  return () => window.clearInterval(interval);
}

const getServerHandsSnapshot = () => null;

export function useClockHands(): ClockHands | null {
  return useSyncExternalStore(
    subscribeSeconds,
    getHandsSnapshot,
    getServerHandsSnapshot
  );
}
