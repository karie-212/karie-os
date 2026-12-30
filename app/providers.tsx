"use client";

import type { ReactNode } from "react";
import { SystemPreferencesProvider } from "@/providers/system-preferences";
import { ToastProvider } from "@/providers/toast-provider";
import { WindowManagerProvider } from "@/providers/window-manager";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SystemPreferencesProvider>
      <WindowManagerProvider>
        <ToastProvider>{children}</ToastProvider>
      </WindowManagerProvider>
    </SystemPreferencesProvider>
  );
}
