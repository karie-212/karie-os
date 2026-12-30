import type { WallpaperId } from "@/types/app";

export interface WallpaperOption {
  id: WallpaperId;
  name: string;
  image?: string;
  background: string;
}

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: "default",
    name: "Karie Studio",
    image: "/bg.png",
    background:
      "radial-gradient(circle at 25% 25%, #2b3447 0%, #151821 55%, #0c0d12 100%)",
  },
  {
    id: "sequoia",
    name: "Sequoia Dusk",
    background:
      "radial-gradient(ellipse at 20% 15%, rgba(251, 146, 60, 0.55) 0%, transparent 52%), radial-gradient(ellipse at 82% 24%, rgba(56, 189, 248, 0.35) 0%, transparent 50%), radial-gradient(ellipse at 60% 85%, rgba(190, 24, 93, 0.45) 0%, transparent 58%), linear-gradient(155deg, #1b1730 0%, #261d3a 45%, #111827 100%)",
  },
  {
    id: "sonoma",
    name: "Sonoma Horizon",
    background:
      "radial-gradient(ellipse at 18% 78%, rgba(20, 184, 166, 0.5) 0%, transparent 55%), radial-gradient(ellipse at 78% 20%, rgba(59, 130, 246, 0.52) 0%, transparent 52%), radial-gradient(ellipse at 50% 48%, rgba(14, 165, 233, 0.3) 0%, transparent 60%), linear-gradient(160deg, #0b1e36 0%, #0f3554 48%, #091422 100%)",
  },
  {
    id: "midnight",
    name: "Midnight Graphite",
    background:
      "radial-gradient(ellipse at 30% 20%, rgba(148, 163, 184, 0.22) 0%, transparent 52%), radial-gradient(ellipse at 75% 75%, rgba(71, 85, 105, 0.25) 0%, transparent 55%), linear-gradient(165deg, #16181f 0%, #0e1015 55%, #07080b 100%)",
  },
];

export function getWallpaper(id: WallpaperId): WallpaperOption {
  return WALLPAPERS.find((item) => item.id === id) ?? WALLPAPERS[0];
}
