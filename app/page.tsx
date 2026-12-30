import { BootScreen } from "@/components/desktop/BootScreen";
import { DesktopHero } from "@/components/desktop/DesktopHero";
import { Dock } from "@/components/desktop/Dock";
import { LockScreen } from "@/components/desktop/LockScreen";
import { MenuBar } from "@/components/desktop/MenuBar";
import { MissionControl } from "@/components/desktop/MissionControl";
import { Spotlight } from "@/components/desktop/Spotlight";
import { Wallpaper } from "@/components/desktop/Wallpaper";
import { MobileHome } from "@/components/mobile/MobileHome";
import { WindowsBackdrop } from "@/components/window/WindowsBackdrop";
import { WindowsLayer } from "@/components/window/WindowsLayer";

export default function Home() {
  return (
    <main className="relative isolate h-dvh w-full overflow-hidden">
      <Wallpaper />
      <MenuBar />

      <div className="relative z-10 h-full w-full md:pt-8">
        <DesktopHero />
        <MobileHome />
      </div>

      <Dock />
      <WindowsBackdrop />
      <WindowsLayer />
      <Spotlight />
      <MissionControl />
      <LockScreen />
      <BootScreen />
    </main>
  );
}
