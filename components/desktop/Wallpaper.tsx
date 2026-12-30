"use client";

import Image from "next/image";
import { getWallpaper } from "@/config/wallpapers";
import { useSystemPreferences } from "@/providers/system-preferences";

export function Wallpaper() {
  const { wallpaper } = useSystemPreferences();
  const active = getWallpaper(wallpaper);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#111113] transition-[background] duration-500"
      style={{ background: active.background }}
    >
      {active.image && (
        <Image
          src={active.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      )}
    </div>
  );
}
