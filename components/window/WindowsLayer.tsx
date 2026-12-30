"use client";

import { APP_LIST } from "@/config/apps";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useWindowManager } from "@/providers/window-manager";
import { WindowFrame } from "./WindowFrame";

export function WindowsLayer() {
  const {
    visibleWindows,
    activeMenu,
    contextMenu,
    spotlightOpen,
    missionControlOpen,
    locked,
    restarting,
    closeTopmostWindow,
  } = useWindowManager();

  useEscapeKey(
    visibleWindows.length > 0 &&
      activeMenu === null &&
      contextMenu === null &&
      !spotlightOpen &&
      !missionControlOpen &&
      !locked &&
      !restarting,
    closeTopmostWindow
  );

  return (
    <>
      {APP_LIST.map((app) => {
        const AppContent = app.Component;
        return (
          <WindowFrame key={app.id} app={app}>
            <AppContent />
          </WindowFrame>
        );
      })}
    </>
  );
}
