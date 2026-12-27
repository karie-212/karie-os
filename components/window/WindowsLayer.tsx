"use client";

import { PhotosLightbox } from "@/components/desktop/PhotosLightbox";
import { APP_LIST } from "@/config/apps";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useWindowManager } from "@/providers/window-manager";
import { WindowFrame } from "./WindowFrame";

export function WindowsLayer() {
  const {
    openWindows,
    photosOpen,
    activeMenu,
    contextMenu,
    closeTopmostWindow,
  } = useWindowManager();

  useEscapeKey(
    openWindows.length > 0 &&
      !photosOpen &&
      activeMenu === null &&
      contextMenu === null,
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
      <PhotosLightbox />
    </>
  );
}
