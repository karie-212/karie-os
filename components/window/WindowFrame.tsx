"use client";

import type { ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useWindowManager } from "@/providers/window-manager";
import type { AppDefinition } from "@/types/app";
import { DesktopWindow } from "./DesktopWindow";
import { MobileSheet } from "./MobileSheet";

interface WindowFrameProps {
  app: AppDefinition;
  children: ReactNode;
}

export function WindowFrame({ app, children }: WindowFrameProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { isOpen, closeWindow, focusWindow, zIndexOf } = useWindowManager();
  const open = isOpen(app.id);
  const zIndex = zIndexOf(app.id);

  if (isDesktop) {
    return (
      <DesktopWindow
        app={app}
        open={open}
        zIndex={zIndex}
        onClose={() => closeWindow(app.id)}
        onFocus={() => focusWindow(app.id)}
      >
        {children}
      </DesktopWindow>
    );
  }

  return (
    <MobileSheet
      app={app}
      open={open}
      zIndex={zIndex}
      onClose={() => closeWindow(app.id)}
    >
      {children}
    </MobileSheet>
  );
}
