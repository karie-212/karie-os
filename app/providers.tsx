"use client";

import type { ReactNode } from "react";
import { ToastProvider } from "@/providers/toast-provider";
import { WindowManagerProvider } from "@/providers/window-manager";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <WindowManagerProvider>
      <ToastProvider>{children}</ToastProvider>
    </WindowManagerProvider>
  );
}
